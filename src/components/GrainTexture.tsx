import type { ComponentPropsWithoutRef } from "react";

interface GrainTextureProps extends ComponentPropsWithoutRef<"svg"> {
  opacity?: number;
  baseFrequency?: number;
}

export function GrainTexture({
  opacity = 0.17,
  baseFrequency = 0.8,
  className = "",
  style,
  ...props
}: GrainTextureProps) {
  return (
    <svg
      id="texture"
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] h-screen w-screen ${className}`}
      style={{
        opacity,
        filter: "contrast(60%) brightness(100%)",
        transform: "translateY(0)",
        ...style,
      }}
      {...props}
    >
      <filter id="noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency={baseFrequency}
          numOctaves={4}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

export default GrainTexture;
