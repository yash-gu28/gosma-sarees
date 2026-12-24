import { useEffect, useMemo, useState } from "react";
import {
  NAV_CATEGORIES,
  SAREE_MATERIAL,
  buildSareeWhatsAppUrl,
  searchSarees,
  type CategoryPageMeta,
  type CollectionSlug,
  type Saree,
} from "../data/sarees";
import { WhatsAppIcon } from "./Icons";
import { SareeVisual } from "./SareeVisual";

interface CategoryListingPageProps {
  categoryMeta: CategoryPageMeta;
  allSarees: Saree[];
  wishlistIds: string[];
  searchQuery: string;
  onBackHome: (sectionId?: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onToggleWishlist: (sareeId: string) => void;
}

type SortOption = "order" | "name-asc";

export function CategoryListingPage({
  categoryMeta,
  allSarees,
  wishlistIds,
  searchQuery,
  onBackHome,
  onSelectSaree,
  onToggleWishlist,
}: CategoryListingPageProps) {
  const [selectedCollections, setSelectedCollections] = useState<CollectionSlug[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("order");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCollections([]);
    setSortBy("order");
    setMobileFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categoryMeta.slug]);

  const baseCategorySarees = useMemo(() => {
    if (categoryMeta.slug === "all") return allSarees;
    return allSarees.filter((s) => s.collectionSlug === categoryMeta.slug);
  }, [allSarees, categoryMeta.slug]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredAndSortedSarees = useMemo(() => {
    const preFiltered = baseCategorySarees.filter((saree) => {
      if (
        selectedCollections.length > 0 &&
        !selectedCollections.includes(saree.collectionSlug)
      ) {
        return false;
      }
      return true;
    });

    const searched = trimmedQuery ? searchSarees(preFiltered, searchQuery) : preFiltered;

    if (trimmedQuery && sortBy === "order") {
      return searched;
    }

    const sorted = [...searched];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => a.displayOrder - b.displayOrder);
    }

    return sorted;
  }, [
    baseCategorySarees,
    selectedCollections,
    trimmedQuery,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters = selectedCollections.length > 0;
  const showSidebar = categoryMeta.slug === "all";

  const clearAllFilters = () => {
    setSelectedCollections([]);
  };

  const toggleCollection = (slug: CollectionSlug) => {
    setSelectedCollections((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const collectionChoices = NAV_CATEGORIES.filter(
    (c): c is typeof c & { slug: CollectionSlug } => c.slug !== "all"
  );

  const renderFilterPanel = () => (
    <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Saree Fabric Info */}
      <div className="flex flex-col gap-1 pb-gutter-sm border-b border-light-outline-variant">
        <span className="font-mono text-mono-sm text-light-primary uppercase">
          Saree Material
        </span>
        <span className="font-body text-body-sm text-light-on-surface">
          {SAREE_MATERIAL} (All Sarees)
        </span>
      </div>

      {/* Collection filter */}
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">
          Collection
        </h3>
        {collectionChoices.map((col) => {
          const count = baseCategorySarees.filter(
            (s) => s.collectionSlug === col.slug
          ).length;
          const checked = selectedCollections.includes(col.slug);
          return (
            <label
              key={col.slug}
              className="flex items-center justify-between gap-gutter-sm font-body text-body-sm text-light-on-surface-variant cursor-pointer py-0.5"
            >
              <span className="inline-flex items-center gap-gutter-xs">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCollection(col.slug)}
                  className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span className={checked ? "text-light-on-surface" : ""}>
                  {col.navLabel}
                </span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant/80">
                ({count})
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-light-surface text-light-on-surface">
      {/* Breadcrumb + Heading */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-lg pb-gutter-md border-b border-light-outline-variant">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant mb-gutter-sm"
        >
          <button
            type="button"
            onClick={() => onBackHome()}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Home
          </button>
          <span aria-hidden="true">›</span>
          <span className="text-light-on-surface">{categoryMeta.breadcrumb}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
            >
              {categoryMeta.title}
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Showing {filteredAndSortedSarees.length} of {baseCategorySarees.length} sarees ·{" "}
              {categoryMeta.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm self-start md:self-auto">
            {showSidebar && (
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                aria-expanded={mobileFiltersOpen}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  tune
                </span>
                <span>Filters</span>
              </button>
            )}

            <label className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort sarees"
                className="rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm py-1.5 pl-3 pr-8 focus:border-light-primary focus:ring-light-primary"
              >
                <option value="order">Collection Order</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-lg md:py-gutter-xl">
        <div
          className={
            showSidebar
              ? "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
              : "w-full"
          }
        >
          {showSidebar && mobileFiltersOpen && (
            <div className="lg:hidden">{renderFilterPanel()}</div>
          )}

          {showSidebar && (
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              {renderFilterPanel()}
            </aside>
          )}

          {/* Product Grid */}
          <div className={showSidebar ? "lg:col-span-9" : "w-full"}>
            {filteredAndSortedSarees.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded bg-light-surface-container-low p-gutter-lg">
                <span
                  className="material-symbols-outlined text-headline-lg text-light-primary"
                  aria-hidden="true"
                >
                  filter_alt_off
                </span>
                <p className="font-headline text-headline-sm text-light-on-surface">
                  No sarees match these filters
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                  Try clearing your collection or search filter.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-1 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-terracotta transition-colors duration-state-change"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  showSidebar
                    ? "grid grid-cols-2 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md items-stretch"
                    : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch"
                }
              >
                {filteredAndSortedSarees.map((saree) => {
                  const isWishlisted = wishlistIds.includes(saree.id);
                  return (
                    <article
                      key={saree.id}
                      data-component-id="card-action"
                      data-component-type="card"
                      data-component-variant="action"
                      className="h-full flex flex-col justify-between rounded border border-light-outline-variant bg-light-surface-container-low overflow-hidden group"
                    >
                      <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm p-gutter-sm">
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-light-surface-container">
                          <button
                            type="button"
                            onClick={() => onSelectSaree(saree)}
                            className="w-full h-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                            aria-label={`View details for ${saree.name}`}
                          >
                            <SareeVisual
                              saree={saree}
                              className="w-full h-full object-cover object-top transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                            />
                          </button>

                          <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm">
                            {saree.collectionLabel}
                          </span>

                          <button
                            type="button"
                            onClick={() => onToggleWishlist(saree.id)}
                            aria-pressed={isWishlisted}
                            aria-label={
                              isWishlisted
                                ? `Remove ${saree.name} from wishlist`
                                : `Save ${saree.name} to wishlist`
                            }
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-light-surface-container-low/95 border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors duration-state-change"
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

                        <header className="flex flex-col gap-1">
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
                              className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary"
                            >
                              {saree.name}
                            </h3>
                          </button>
                          {saree.workDescription && (
                            <p className="font-body text-body-sm text-light-on-surface-variant/90 line-clamp-2">
                              Work: {saree.workDescription}
                            </p>
                          )}
                        </header>
                      </div>

                      <footer className="p-gutter-sm pt-0 flex flex-col gap-gutter-sm">
                        <a
                          href={buildSareeWhatsAppUrl(saree)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
                        >
                          <WhatsAppIcon />
                          <span
                            data-design-text-token="label-lg"
                            className="font-label text-label-md md:text-label-lg"
                          >
                            Buy on WhatsApp
                          </span>
                        </a>
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
