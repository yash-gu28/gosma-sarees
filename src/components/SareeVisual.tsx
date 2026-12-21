import { BRAND_IMAGES, type Saree } from "../data/sarees";

interface SareeVisualProps {
  saree: Saree;
  src?: string;
  alt?: string;
  className?: string;
  compact?: boolean;
}

function buildSwatchBackground(hexes: string[], isLehariya: boolean): string {
  if (hexes.length === 1) {
    return `linear-gradient(155deg, ${hexes[0]}26 0%, ${hexes[0]}55 55%, ${hexes[0]}33 100%)`;
  }
  if (isLehariya) {
    const stops = hexes
      .map((hex, idx) => {
        const start = Math.round((idx / hexes.length) * 100);
        const end = Math.round(((idx + 1) / hexes.length) * 100);
        return `${hex}44 ${start}%, ${hex}44 ${end}%`;
      })
      .join(", ");
    return `repeating-linear-gradient(135deg, ${stops})`;
  }
  const stops = hexes
    .map((hex, idx) => {
      const pct = hexes.length === 2 ? idx * 100 : Math.round((idx / (hexes.length - 1)) * 100);
      return `${hex}55 ${pct}%`;
    })
    .join(", ");
  return `linear-gradient(145deg, ${stops})`;
}

export function SareeVisual({
  saree,
  src,
  alt,
  className = "w-full h-full object-cover",
  compact = false,
}: SareeVisualProps) {
  const imageSrc = src ?? saree.image;

  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt ?? `${saree.name} — ${saree.sareeColor}`}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  const isLehariya = saree.collectionSlug === "lehariya-season";
  const background = buildSwatchBackground(saree.swatchHexes, isLehariya);

  if (compact) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-1 p-1.5 bg-light-surface-container border border-light-outline-variant/60"
        style={{ backgroundImage: background }}
        aria-label={`${saree.name} (${saree.sareeColor})`}
      >
        <div className="flex items-center gap-1">
          {saree.swatchHexes.map((hex, i) => (
            <span
              key={`${hex}-${i}`}
              className="w-3 h-3 rounded-full border border-espresso/25 shadow-sm"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        <span className="font-mono text-[9px] text-light-on-surface/80 uppercase tracking-wider">
          {saree.code}
        </span>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full relative flex flex-col items-center justify-center p-gutter-md text-center bg-light-surface-container select-none"
      style={{ backgroundImage: background }}
      role="img"
      aria-label={`${saree.name} in ${saree.sareeColor} — studio photo coming soon`}
    >
      {/* Subtle inner frame */}
      <div className="absolute inset-2.5 border border-espresso/15 rounded-sm pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-gutter-sm max-w-[85%]">
        <div className="w-11 h-11 rounded-full bg-terracotta-deep/90 p-2 flex items-center justify-center shadow-sm">
          <img
            src={BRAND_IMAGES.badgeIcon}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Color Swatch Dots */}
        <div className="flex items-center justify-center gap-1.5 bg-light-surface-container-low/90 px-2.5 py-1 rounded-full border border-light-outline-variant shadow-sm">
          {saree.swatchHexes.map((hex, i) => (
            <span
              key={`${hex}-${i}`}
              className="w-3.5 h-3.5 rounded-full border border-espresso/25"
              style={{ backgroundColor: hex }}
            />
          ))}
          <span className="font-body text-label-sm text-light-on-surface truncate max-w-[140px]">
            {saree.sareeColor}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-mono-sm text-light-on-surface/80 uppercase tracking-wider">
            {saree.sareeMaterial}
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Photo Coming Soon
          </span>
        </div>
      </div>
    </div>
  );
}
