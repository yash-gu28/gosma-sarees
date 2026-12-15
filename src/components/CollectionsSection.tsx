import {
  FABRIC_OPTIONS,
  OCCASION_OPTIONS,
  type FabricId,
  type OccasionId,
  type Saree,
} from "../data/sarees";

interface CollectionsSectionProps {
  sarees: Saree[];
  selectedFabric: FabricId | null;
  selectedOccasion: OccasionId | null;
  searchQuery: string;
  wishlistIds: string[];
  onClearExtraFilters: () => void;
  onClearFabric: () => void;
  onClearOccasion: () => void;
  onClearSearch: () => void;
  onShopAll: () => void;
  onToggleWishlist: (sareeId: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onAddToCart: (sareeId: string) => void;
}

export function CollectionsSection({
  sarees,
  selectedFabric,
  selectedOccasion,
  searchQuery,
  wishlistIds,
  onClearExtraFilters,
  onClearFabric,
  onClearOccasion,
  onClearSearch,
  onShopAll,
  onToggleWishlist,
  onSelectSaree,
  onAddToCart,
}: CollectionsSectionProps) {
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredSarees = sarees.filter((saree) => {
    if (selectedFabric && saree.fabricId !== selectedFabric) return false;
    if (selectedOccasion && !saree.occasions.includes(selectedOccasion)) return false;
    if (trimmedQuery) {
      const searchable = `${saree.name} ${saree.code} ${saree.fabric} ${saree.description}`.toLowerCase();
      if (!searchable.includes(trimmedQuery)) return false;
    }
    return true;
  });

  const activeFabricObj = FABRIC_OPTIONS.find((f) => f.id === selectedFabric);
  const activeOccasionObj = OCCASION_OPTIONS.find((o) => o.id === selectedOccasion);
  const hasExtraFilters = Boolean(selectedFabric || selectedOccasion || trimmedQuery);

  return (
    <section id="collections" className="py-gutter-xl md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
            >
              Trending Sarees
            </h2>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
              Most-loved heirloom drapes chosen by our patrons this season.
            </p>
          </div>

          <button
            type="button"
            onClick={onShopAll}
            className="self-start sm:self-auto inline-flex items-center gap-1 font-label text-label-md md:text-label-lg text-light-primary hover:text-terracotta transition-colors duration-state-change ease-state-change"
          >
            <span>Shop All Sarees</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Active Search / Fabric / Occasion Filter Chips */}
        {hasExtraFilters && (
          <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm -mt-gutter-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Showing {filteredSarees.length} {filteredSarees.length === 1 ? "saree" : "sarees"}:
            </span>
            {activeFabricObj && (
              <button
                type="button"
                onClick={onClearFabric}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-light-primary bg-light-surface-container-low font-label text-label-sm text-light-primary"
              >
                <span>Fabric: {activeFabricObj.name}</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  close
                </span>
              </button>
            )}
            {activeOccasionObj && (
              <button
                type="button"
                onClick={onClearOccasion}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-light-primary bg-light-surface-container-low font-label text-label-sm text-light-primary"
              >
                <span>Occasion: {activeOccasionObj.name}</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  close
                </span>
              </button>
            )}
            {trimmedQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-light-primary bg-light-surface-container-low font-label text-label-sm text-light-primary"
              >
                <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  close
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onClearExtraFilters}
              className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary underline ml-1"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Trending Sarees 4x2 Grid (2-col mobile, 4-col desktop) */}
        {filteredSarees.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded bg-light-surface-container-low p-gutter-lg">
            <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
              search_off
            </span>
            <p className="font-headline text-headline-sm text-light-on-surface">
              No matching sarees found
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
              Try clearing a fabric, occasion, or search filter to explore all curated Gomsa drapes.
            </p>
            <button
              type="button"
              onClick={onClearExtraFilters}
              className="mt-1 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-terracotta transition-colors duration-state-change"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            id="saree-grid"
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch"
          >
            {filteredSarees.map((saree) => {
              const isWishlisted = wishlistIds.includes(saree.id);
              const badgeLabel = saree.discountPercent
                ? `${saree.discountPercent}% OFF`
                : saree.tag;
              return (
                <article
                  key={saree.id}
                  data-component-id="card-action"
                  data-component-type="card"
                  data-component-variant="action"
                  className="h-full flex flex-col justify-between rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden group"
                >
                  <div className="flex flex-col gap-gutter-sm p-gutter-sm md:p-3">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded bg-light-surface-container">
                      <button
                        type="button"
                        data-open-saree={saree.id}
                        onClick={() => onSelectSaree(saree)}
                        className="w-full h-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                        aria-label={`View details for ${saree.name}`}
                      >
                        <img
                          src={saree.image}
                          alt={`${saree.name} — ${saree.fabric}`}
                          className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                        />
                      </button>

                      {/* Top-left badge */}
                      <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm">
                        {badgeLabel}
                      </span>

                      {/* Top-right wishlist heart toggle */}
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(saree.id)}
                        aria-pressed={isWishlisted}
                        aria-label={isWishlisted ? `Remove ${saree.name} from wishlist` : `Save ${saree.name} to wishlist`}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-light-surface-container-low/95 border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors duration-state-change"
                      >
                        <span
                          className={`material-symbols-outlined text-body-lg ${
                            isWishlisted ? "text-light-primary" : "text-light-on-surface"
                          }`}
                          style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </div>

                    <header className="flex flex-col gap-1 px-0.5">
                      <button
                        type="button"
                        onClick={() => onSelectSaree(saree)}
                        className="text-left hover:text-light-primary transition-colors duration-state-change"
                      >
                        <h3
                          data-design-text-token="headline-sm"
                          className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary leading-snug"
                        >
                          {saree.name}
                        </h3>
                      </button>
                      <div className="flex flex-wrap items-baseline gap-gutter-xs">
                        <span
                          data-design-text-token="body-md"
                          className="font-body text-body-md text-light-primary tabular-nums"
                        >
                          {saree.price}
                        </span>
                        {saree.originalPrice && (
                          <span className="font-body text-body-sm text-light-on-surface-variant/70 line-through tabular-nums">
                            {saree.originalPrice}
                          </span>
                        )}
                      </div>
                    </header>
                  </div>

                  <footer className="p-gutter-sm md:p-3 pt-0 flex flex-col">
                    <button
                      type="button"
                      data-add-saree={saree.id}
                      onClick={() => onAddToCart(saree.id)}
                      className="w-full inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        shopping_bag
                      </span>
                      <span data-design-text-token="label-lg" className="font-label text-label-md md:text-label-lg">
                        Add to Cart
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
