import { FABRIC_OPTIONS, type FabricId } from "../data/sarees";

interface ShopByFabricSectionProps {
  selectedFabric: FabricId | null;
  onSelectFabric: (fabricId: FabricId | null) => void;
}

export function ShopByFabricSection({
  selectedFabric,
  onSelectFabric,
}: ShopByFabricSectionProps) {
  return (
    <section id="fabrics" className="py-gutter-xl md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-primary uppercase tracking-wider"
            >
              Handloom Weaves
            </span>
            <h2
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
            >
              Shop by Fabric
            </h2>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
              Handpicked weaves from India&apos;s celebrated textile clusters.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectFabric(null)}
            className="self-start sm:self-auto inline-flex items-center gap-1 font-label text-label-md md:text-label-lg text-light-primary hover:text-terracotta transition-colors duration-state-change ease-state-change"
          >
            <span>View All Fabrics</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm md:gap-gutter-md">
          {FABRIC_OPTIONS.map((fabric) => {
            const isSelected = selectedFabric === fabric.id;
            return (
              <button
                key={fabric.id}
                type="button"
                onClick={() => onSelectFabric(isSelected ? null : fabric.id)}
                aria-pressed={isSelected}
                className={`group text-left rounded border p-gutter-sm bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? "border-light-primary ring-1 ring-light-primary"
                    : "border-light-outline-variant hover:border-light-primary"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-light-surface-container mb-gutter-sm">
                  <img
                    src={fabric.image}
                    alt={`${fabric.name} — ${fabric.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col items-center text-center gap-0.5">
                  <span
                    data-design-text-token="headline-sm"
                    className="font-headline text-headline-sm text-light-on-surface"
                  >
                    {fabric.name}
                  </span>
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-light-on-surface-variant"
                  >
                    {fabric.subtitle}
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
