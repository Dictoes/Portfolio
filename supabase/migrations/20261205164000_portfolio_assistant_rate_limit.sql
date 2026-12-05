create table if not exists public.portfolio_assistant_rate_limits (
  identifier_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

alter table public.portfolio_assistant_rate_limits enable row level security;
revoke all on table public.portfolio_assistant_rate_limits from public, anon, authenticated;

create or replace function public.consume_portfolio_assistant_rate_limit(
  p_identifier_hash text,
  p_window_start timestamptz,
  p_max_requests integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  current_request_count integer;
begin
  if p_max_requests < 1 then
    raise exception 'p_max_requests must be greater than zero';
  end if;

  insert into public.portfolio_assistant_rate_limits as current_limit (
    identifier_hash,
    window_started_at,
    request_count
  )
  values (
    p_identifier_hash,
    p_window_start,
    1
  )
  on conflict (identifier_hash) do update
  set
    window_started_at = case
      when current_limit.window_started_at < excluded.window_started_at then excluded.window_started_at
      else current_limit.window_started_at
    end,
    request_count = case
      when current_limit.window_started_at < excluded.window_started_at then 1
      else current_limit.request_count + 1
    end
  returning request_count into current_request_count;

  delete from public.portfolio_assistant_rate_limits
  where window_started_at < p_window_start - interval '1 day';

  return current_request_count <= p_max_requests;
end;
$function$;

revoke all on function public.consume_portfolio_assistant_rate_limit(text, timestamptz, integer)
  from public, anon, authenticated;
grant execute on function public.consume_portfolio_assistant_rate_limit(text, timestamptz, integer)
  to service_role;
