import { useEffect, useMemo, useState } from "react";
import {
  COLOR_SWATCH_FILTERS,
  FABRIC_OPTIONS,
  OCCASION_OPTIONS,
  WEAVE_TYPE_FILTERS,
  formatINR,
  type CategoryPageMeta,
  type ColorFamily,
  type FabricId,
  type OccasionId,
  type Saree,
  type WeaveType,
} from "../data/sarees";

interface CategoryListingPageProps {
  categoryMeta: CategoryPageMeta;
  allSarees: Saree[];
  wishlistIds: string[];
  searchQuery: string;
  onBackHome: (sectionId?: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onAddToCart: (sareeId: string) => void;
  onToggleWishlist: (sareeId: string) => void;
}

type SortOption = "popularity" | "price-asc" | "price-desc" | "newest";

const FABRIC_FILTER_ITEMS: { id: FabricId; label: string }[] = [
  { id: "banarasi", label: "Banarasi Katan" },
  { id: "kanjeevaram", label: "Kanjeevaram Silk" },
  { id: "chanderi", label: "Chanderi Silk-Cotton" },
  { id: "tussar", label: "Raw Tussar Silk" },
  { id: "organza", label: "Silk Organza" },
  { id: "paithani", label: "Yeola Paithani" },
  { id: "cotton", label: "Handloom Cotton" },
];

const DISCOUNT_OPTIONS = [10, 15, 20];

export function CategoryListingPage({
  categoryMeta,
  allSarees,
  wishlistIds,
  searchQuery,
  onBackHome,
  onSelectSaree,
  onAddToCart,
  onToggleWishlist,
}: CategoryListingPageProps) {
  const [selectedFabrics, setSelectedFabrics] = useState<FabricId[]>([]);
  const [selectedColor, setSelectedColor] = useState<ColorFamily | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(45000);
  const [selectedOccasions, setSelectedOccasions] = useState<OccasionId[]>([]);
  const [selectedWeaves, setSelectedWeaves] = useState<WeaveType[]>([]);
  const [minDiscount, setMinDiscount] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset sidebar filters when switching top-level category (New Arrivals / Silk / Cotton / Bridal / Festive / Sale)
  useEffect(() => {
    setSelectedFabrics([]);
    setSelectedColor(null);
    setMaxPrice(45000);
    setSelectedOccasions([]);
    setSelectedWeaves([]);
    setMinDiscount(null);
    setSortBy("popularity");
    setMobileFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categoryMeta.slug]);

  const baseCategorySarees = useMemo(() => {
    if (categoryMeta.slug === "all") return allSarees;
    return allSarees.filter((s) => s.navCollections.includes(categoryMeta.slug));
  }, [allSarees, categoryMeta.slug]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredAndSortedSarees = useMemo(() => {
    const filtered = baseCategorySarees.filter((saree) => {
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(saree.fabricId)) return false;
      if (selectedColor && saree.colorFamily !== selectedColor) return false;
      if (saree.priceNum > maxPrice) return false;
      if (
        selectedOccasions.length > 0 &&
        !saree.occasions.some((occ) => selectedOccasions.includes(occ))
      ) {
        return false;
      }
      if (selectedWeaves.length > 0 && !selectedWeaves.includes(saree.weaveType)) return false;
      if (minDiscount !== null && (saree.discountPercent ?? 0) < minDiscount) return false;
      if (trimmedQuery) {
        const searchable = `${saree.name} ${saree.code} ${saree.fabric} ${saree.description}`.toLowerCase();
        if (!searchable.includes(trimmedQuery)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.priceNum - b.priceNum);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.priceNum - a.priceNum);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      sorted.sort((a, b) => a.popularityRank - b.popularityRank);
    }

    return sorted;
  }, [
    baseCategorySarees,
    selectedFabrics,
    selectedColor,
    maxPrice,
    selectedOccasions,
    selectedWeaves,
    minDiscount,
    trimmedQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedFabrics.length > 0 ||
    selectedColor !== null ||
    maxPrice < 45000 ||
    selectedOccasions.length > 0 ||
    selectedWeaves.length > 0 ||
    minDiscount !== null;

  const clearAllFilters = () => {
    setSelectedFabrics([]);
    setSelectedColor(null);
    setMaxPrice(45000);
    setSelectedOccasions([]);
    setSelectedWeaves([]);
    setMinDiscount(null);
  };

  const toggleFabric = (id: FabricId) => {
    setSelectedFabrics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleOccasion = (id: OccasionId) => {
    setSelectedOccasions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleWeave = (weave: WeaveType) => {
    setSelectedWeaves((prev) =>
      prev.includes(weave) ? prev.filter((item) => item !== weave) : [...prev, weave]
    );
  };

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

      {/* Fabric */}
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">Fabric</h3>
        {FABRIC_FILTER_ITEMS.map((item) => {
          const count = baseCategorySarees.filter((s) => s.fabricId === item.id).length;
          const fabricMeta = FABRIC_OPTIONS.find((f) => f.id === item.id);
          const label = fabricMeta ? `${item.label}` : item.label;
          const checked = selectedFabrics.includes(item.id);
          return (
            <label
              key={item.id}
              className="flex items-center justify-between gap-gutter-sm font-body text-body-sm text-light-on-surface-variant cursor-pointer py-0.5"
            >
              <span className="inline-flex items-center gap-gutter-xs">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleFabric(item.id)}
                  className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span className={checked ? "text-light-on-surface" : ""}>{label}</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant/80">({count})</span>
            </label>
          );
        })}
      </div>

      {/* Color */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">Color</h3>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {COLOR_SWATCH_FILTERS.map((color) => {
            const isSelected = selectedColor === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setSelectedColor(isSelected ? null : color.id)}
                title={color.label}
                aria-label={`Filter by ${color.label}`}
                aria-pressed={isSelected}
                className={`w-6 h-6 rounded-full border-2 transition-transform duration-state-change ${
                  isSelected
                    ? "border-light-primary scale-110 ring-2 ring-light-primary/30"
                    : "border-light-outline-variant"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
        <div className="flex items-center justify-between gap-gutter-xs">
          <h3 className="font-label text-label-md text-light-on-surface">Price Range</h3>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={8000}
          max={45000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum saree price"
          className="w-full accent-light-primary cursor-pointer"
        />
        <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant">
          <span>₹8,000</span>
          <span>₹45,000</span>
        </div>
      </div>

      {/* Occasion */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">Occasion</h3>
        {OCCASION_OPTIONS.map((occ) => {
          const checked = selectedOccasions.includes(occ.id);
          return (
            <label
              key={occ.id}
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleOccasion(occ.id)}
                className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className={checked ? "text-light-on-surface" : ""}>{occ.name}</span>
            </label>
          );
        })}
      </div>

      {/* Weave Type */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">Weave Type</h3>
        {WEAVE_TYPE_FILTERS.map((weave) => {
          const checked = selectedWeaves.includes(weave);
          return (
            <label
              key={weave}
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleWeave(weave)}
                className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className={checked ? "text-light-on-surface" : ""}>{weave}</span>
            </label>
          );
        })}
      </div>

      {/* Discount */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
        <h3 className="font-label text-label-md text-light-on-surface mb-1">Archive Offers</h3>
        {DISCOUNT_OPTIONS.map((pct) => {
          const checked = minDiscount === pct;
          return (
            <label
              key={pct}
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => setMinDiscount(checked ? null : pct)}
                className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className={checked ? "text-light-on-surface" : ""}>{pct}% and above</span>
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
              Showing {filteredAndSortedSarees.length} of {baseCategorySarees.length} curated weaves ·{" "}
              {categoryMeta.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm self-start md:self-auto">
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

            <label className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort sarees"
                className="rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm py-1.5 pl-3 pr-8 focus:border-light-primary focus:ring-light-primary"
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Main Content: Left Filter Sidebar + Right Product Grid */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-lg md:py-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Mobile Collapsible Filters */}
          {mobileFiltersOpen && <div className="lg:hidden">{renderFilterPanel()}</div>}

          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">{renderFilterPanel()}</aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredAndSortedSarees.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded bg-light-surface-container-low p-gutter-lg">
                <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
                  filter_alt_off
                </span>
                <p className="font-headline text-headline-sm text-light-on-surface">
                  No sarees match these filters
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                  Try widening your price range or clearing a fabric/occasion selection.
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
              <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md items-stretch">
                {filteredAndSortedSarees.map((saree) => {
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
                            <img
                              src={saree.image}
                              alt={`${saree.name} — ${saree.fabric}`}
                              className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                            />
                          </button>

                          <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm">
                            {badgeLabel}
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

                        <header className="flex flex-col gap-gutter-xs">
                          <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-light-primary">
                            {saree.code} · {saree.fabric}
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
                          <div className="flex flex-wrap items-baseline gap-gutter-xs">
                            <span
                              data-design-text-token="body-md"
                              className="font-body text-body-md text-light-on-surface-variant tabular-nums"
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

                      <footer className="p-gutter-sm pt-0 flex flex-col gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => onAddToCart(saree.id)}
                          className="w-full inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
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
        </div>
      </section>
    </div>
  );
}
