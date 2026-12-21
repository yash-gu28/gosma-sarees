import {
  BLOUSE_MATERIALS,
  NAV_CATEGORIES,
  SAREE_MATERIAL,
  type BlouseMaterial,
  type NavCategorySlug,
  type Saree,
} from "../data/sarees";
import { SareeVisual } from "./SareeVisual";

interface CollectionsSectionProps {
  sarees: Saree[];
  selectedCollection: NavCategorySlug;
  selectedBlouse: BlouseMaterial | null;
  searchQuery: string;
  wishlistIds: string[];
  onSelectCollection: (slug: NavCategorySlug) => void;
  onSelectBlouse: (material: BlouseMaterial | null) => void;
  onClearExtraFilters: () => void;
  onShopAll: () => void;
  onToggleWishlist: (sareeId: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onAddToCart: (sareeId: string) => void;
}

export function CollectionsSection({
  sarees,
  selectedCollection,
  selectedBlouse,
  searchQuery,
  wishlistIds,
  onSelectCollection,
  onSelectBlouse,
  onClearExtraFilters,
  onShopAll,
  onToggleWishlist,
  onSelectSaree,
  onAddToCart,
}: CollectionsSectionProps) {
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredSarees = sarees.filter((saree) => {
    if (selectedCollection !== "all" && saree.collectionSlug !== selectedCollection) {
      return false;
    }
    if (selectedBlouse && saree.blouseMaterial !== selectedBlouse) {
      return false;
    }
    if (trimmedQuery) {
      const searchable = `${saree.name} ${saree.code} ${saree.collectionLabel} ${saree.sareeColor} ${saree.blouseMaterial} ${saree.workDescription} ${saree.sareeMaterial}`.toLowerCase();
      if (!searchable.includes(trimmedQuery)) return false;
    }
    return true;
  });

  const hasExtraFilters = Boolean(
    selectedCollection !== "all" || selectedBlouse || trimmedQuery
  );

  return (
    <section
      id="collections"
      className="py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-primary uppercase tracking-wider"
            >
              {SAREE_MATERIAL} · 4 Collections
            </span>
            <h2
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
            >
              Curated Collections
            </h2>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              All sarees in {SAREE_MATERIAL} with distinct blouse materials. Prices cover saree &amp; blouse material only (no stitching or fall-pico included; with stitching, get in touch for additional charges).
            </p>
          </div>

          <button
            type="button"
            onClick={onShopAll}
            className="self-start sm:self-auto inline-flex items-center gap-1 font-label text-label-md md:text-label-lg text-light-primary hover:text-terracotta transition-colors duration-state-change ease-state-change"
          >
            <span>View Full Catalog ({sarees.length})</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Collection Tabs */}
        <div className="flex flex-col gap-gutter-sm">
          <div
            role="tablist"
            aria-label="Saree collections"
            className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm"
          >
            {NAV_CATEGORIES.map((cat) => {
              const count =
                cat.slug === "all"
                  ? sarees.length
                  : sarees.filter((s) => s.collectionSlug === cat.slug).length;
              const isSelected = selectedCollection === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCollection(cat.slug)}
                  className={`px-3.5 py-2 rounded-full font-label text-label-md transition-colors duration-state-change border ${
                    isSelected
                      ? "bg-light-primary text-light-on-primary border-light-primary"
                      : "bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary hover:text-light-primary"
                  }`}
                >
                  {cat.navLabel}{" "}
                  <span className="font-mono text-mono-sm opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Blouse Material Filter Pills */}
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase mr-1">
              Blouse:
            </span>
            <button
              type="button"
              onClick={() => onSelectBlouse(null)}
              className={`px-2.5 py-1 rounded border font-label text-label-sm transition-colors duration-state-change ${
                selectedBlouse === null
                  ? "border-light-primary bg-light-primary-container text-light-primary"
                  : "border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary"
              }`}
            >
              All
            </button>
            {BLOUSE_MATERIALS.map((material) => {
              const isSelected = selectedBlouse === material;
              return (
                <button
                  key={material}
                  type="button"
                  onClick={() => onSelectBlouse(isSelected ? null : material)}
                  className={`px-2.5 py-1 rounded border font-label text-label-sm transition-colors duration-state-change ${
                    isSelected
                      ? "border-light-primary bg-light-primary-container text-light-primary"
                      : "border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary"
                  }`}
                >
                  {material}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search / Filter Summary */}
        {hasExtraFilters && (
          <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm -mt-gutter-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Showing {filteredSarees.length} {filteredSarees.length === 1 ? "saree" : "sarees"}
              {trimmedQuery ? ` for “${searchQuery.trim()}”` : ""}
            </span>
            <button
              type="button"
              onClick={onClearExtraFilters}
              className="font-label text-label-sm text-light-primary hover:underline ml-1"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Saree Grid */}
        {filteredSarees.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded bg-light-surface-container-low p-gutter-lg">
            <span
              className="material-symbols-outlined text-headline-lg text-light-primary"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-headline text-headline-sm text-light-on-surface">
              No matching sarees found
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
              Try clearing your collection, blouse material, or search filter to explore all 41 sarees.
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
                        <SareeVisual
                          saree={saree}
                          className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                        />
                      </button>

                      {/* Top-left collection badge */}
                      <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm">
                        {saree.collectionLabel}
                      </span>

                      {/* Top-right wishlist heart toggle */}
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(saree.id)}
                        aria-pressed={isWishlisted}
                        aria-label={
                          isWishlisted
                            ? `Remove ${saree.name} from wishlist`
                            : `Save ${saree.name} to wishlist`
                        }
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
                      <span
                        data-design-text-token="mono-sm"
                        className="font-mono text-mono-sm text-light-primary truncate"
                      >
                        {saree.code} · {saree.sareeColor}
                      </span>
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
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Blouse: {saree.blouseMaterial}
                      </p>
                      {saree.workDescription && (
                        <p className="font-body text-body-sm text-light-on-surface-variant/90 line-clamp-2">
                          Work: {saree.workDescription}
                        </p>
                      )}
                      <div className="pt-0.5">
                        <span
                          data-design-text-token="body-md"
                          className="font-body text-body-md font-medium text-light-primary tabular-nums"
                        >
                          {saree.price}
                        </span>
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
                      <span
                        data-design-text-token="label-lg"
                        className="font-label text-label-md md:text-label-lg"
                      >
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
