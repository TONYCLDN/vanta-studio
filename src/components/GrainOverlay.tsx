'use client';

export default function GrainOverlay() {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      <svg className="absolute inset-0 w-full h-full opacity-[0.018]">
        <filter id="vanta-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#vanta-grain)" />
      </svg>
    </div>
  );
}
