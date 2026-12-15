import { OCCASION_OPTIONS, type OccasionId } from "../data/sarees";

interface ShopByOccasionSectionProps {
  selectedOccasion: OccasionId | null;
  onSelectOccasion: (occasionId: OccasionId | null) => void;
}

export function ShopByOccasionSection({
  selectedOccasion,
  onSelectOccasion,
}: ShopByOccasionSectionProps) {
  return (
    <section id="occasions" className="py-gutter-xl md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs md:items-center md:text-center">
          <span
            data-design-text-token="label-md"
            className="font-label text-label-md text-light-primary uppercase tracking-wider"
          >
            Curated by Moment
          </span>
          <h2
            data-design-text-token="display-md"
            className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
          >
            Shop by Occasion
          </h2>
          <p data-design-text-token="body-sm" className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
            From sacred wedding rituals to effortless daytime poise.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
          {OCCASION_OPTIONS.map((occasion) => {
            const isSelected = selectedOccasion === occasion.id;
            return (
              <button
                key={occasion.id}
                type="button"
                onClick={() => onSelectOccasion(isSelected ? null : occasion.id)}
                aria-pressed={isSelected}
                className={`group text-left rounded border bg-light-surface-container-low overflow-hidden transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? "border-light-primary ring-1 ring-light-primary"
                    : "border-light-outline-variant hover:border-light-primary"
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <img
                    src={occasion.image}
                    alt={`${occasion.name} — ${occasion.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-gutter-sm md:p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col">
                    <span
                      data-design-text-token="headline-sm"
                      className="font-headline text-headline-sm text-light-on-surface"
                    >
                      {occasion.name}
                    </span>
                    <span
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-light-on-surface-variant"
                    >
                      {occasion.subtitle}
                    </span>
                  </div>
                  <span
                    className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary transition-colors duration-state-change ease-state-change shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-md">arrow_forward</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
