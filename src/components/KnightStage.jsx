import { useEffect } from "react";
import { assetUrl } from "../utils/assetUrl.js";

/**
 * Displays the transparent dark-fantasy warden knight or mask cutout
 * with preloaded hover/click face reveal and optional ground mist.
 */
export default function KnightStage({
  baseSrc = "assets/rpg/knight-cutout.png",
  faceSrc = "assets/rpg/knight-unmasked-cutout.png",
  unmasked = false,
  interactiveUnmask = true,
  showMist = true,
  showFootSparkles = false,
  className = "",
  baseAlt = "Dark-fantasy developer knight warden",
  unmaskedAlt = "John Benedict B. Nacua revealed in knight armor",
}) {
  useEffect(() => {
    const preload = [baseSrc, faceSrc].filter(Boolean);
    preload.forEach((path) => {
      const img = new Image();
      img.src = assetUrl(path);
    });
  }, [baseSrc, faceSrc]);

  const stageClass = [
    "knight-stage",
    "is-idle",
    interactiveUnmask ? "can-unmask" : "",
    unmasked ? "is-unmasked" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={stageClass}>
      {showMist ? <span className="knight-ground-mist" aria-hidden="true"></span> : null}
      <div className="knight-stage__frames">
        <img src={assetUrl(baseSrc)} alt={baseAlt} className="knight-stage__frame knight-stage__frame--idle is-active" />
        {interactiveUnmask ? (
          <img
            src={assetUrl(faceSrc)}
            alt={unmaskedAlt}
            className={`knight-stage__frame knight-stage__frame--face${unmasked ? " is-active" : ""}`}
          />
        ) : null}
      </div>
      {showFootSparkles ? (
        <span className="knight-foot-sparkles" aria-hidden="true">
          <span className="knight-foot-sparkle"></span>
          <span className="knight-foot-sparkle"></span>
          <span className="knight-foot-sparkle"></span>
          <span className="knight-foot-sparkle"></span>
          <span className="knight-foot-sparkle"></span>
          <span className="knight-foot-sparkle"></span>
        </span>
      ) : null}
    </div>
  );
}
