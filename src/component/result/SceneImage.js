import { useState } from "react";

/* The section artwork in the designs is painted imagery. Each section ships a
   CSS/SVG stand-in; dropping the real export into public/results/ under the
   filename below layers it on top, which is what makes those panels match the
   designs exactly. If the file is absent the <img> removes itself and the CSS
   scene shows through, so the page is never broken by a missing asset. */
export default function SceneImage({ src, alt = "", className = "", style }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : "true"}
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={style}
    />
  );
}
