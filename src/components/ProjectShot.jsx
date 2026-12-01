import { useState } from "react";
import "./ProjectShot.css";

// Shows a project screenshot, or a plain labelled frame if the image is missing.
export default function ProjectShot({ src, title }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="shot shot-empty" role="img" aria-label={`${title} screenshot coming soon`}>
        <span>{title}</span>
      </div>
    );
  }

  return (
    <div className="shot">
      <img src={src} alt={`Screenshot of ${title}`} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}
