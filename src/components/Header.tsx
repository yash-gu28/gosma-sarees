import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  BRAND_IMAGES,
  NAV_CATEGORIES,
  SAREES,
  searchSarees,
  type NavCategorySlug,
  type Saree,
} from "../data/sarees";
import { SareeVisual } from "./SareeVisual";

interface HeaderProps {
  totalItems: number;
  wishlistCount: number;
  searchQuery: string;
  activeCategory: NavCategorySlug | null;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onSelectCategory: (slug: NavCategorySlug) => void;
  onSelectSaree: (saree: Saree) => void;
  onNavigateSection: (sectionId?: string) => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  totalItems,
  wishlistCount,
  searchQuery,
  activeCategory,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onSelectSaree,
  onNavigateSection,
  onOpenWishlist,
  onOpenCart,
  onOpenMobileMenu,
}: HeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  const trimmed = searchQuery.trim();
  const quickMatches = useMemo(
    () => (trimmed ? searchSarees(SAREES, trimmed) : []),
    [trimmed]
  );

  const showDropdown = isSearchFocused && trimmed.length > 0;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopSearchRef.current?.contains(target) ||
        mobileSearchRef.current?.contains(target)
      ) {
        return;
      }
      setIsSearchFocused(false);
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchFocused(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    onSearchSubmit();
  };

  const renderSearchResults = () => {
    if (!showDropdown) return null;
    const topResults = quickMatches.slice(0, 6);
    return (
      <div
        role="listbox"
        aria-label="Search suggestions"
        className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-md border border-light-outline-variant bg-light-surface-container-low shadow-lg overflow-hidden"
      >
        {topResults.length === 0 ? (
          <div className="p-gutter-md text-center font-body text-body-sm text-light-on-surface-variant">
            No sarees found for &ldquo;{trimmed}&rdquo;. Try searching a color, name, work (zardozi, moti, sequin), or blouse fabric.
          </div>
        ) : (
          <>
            <ul className="divide-y divide-light-outline-variant max-h-80 overflow-y-auto">
              {topResults.map((saree) => (
                <li key={saree.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchFocused(false);
                      onSelectSaree(saree);
                    }}
                    className="w-full flex items-center gap-gutter-sm p-2.5 text-left hover:bg-light-surface-container transition-colors duration-state-change"
                  >
                    <div className="w-10 h-12 rounded-sm overflow-hidden shrink-0">
                      <SareeVisual saree={saree} compact className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-headline text-body-md font-medium text-light-on-surface truncate">
                          {saree.name}
                        </span>
                        <span className="font-body text-body-sm font-medium text-light-primary tabular-nums shrink-0">
                          {saree.price}
                        </span>
                      </div>
                      <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                        {saree.collectionLabel} · {saree.sareeColor} · {saree.blouseMaterial}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setIsSearchFocused(false);
                onSearchSubmit();
              }}
              className="w-full px-3 py-2 bg-light-surface border-t border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-surface-container text-center"
            >
              View all {quickMatches.length} matching {quickMatches.length === 1 ? "saree" : "sarees"}
            </button>
          </>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {/* Top Announcement Strip */}
      <div className="bg-terracotta-deep text-light-on-primary py-1.5 px-gutter-md text-center">
        <p data-design-text-token="body-sm" className="font-body text-body-sm">
          Shipping Included Pan India · Diamond Chiffon Sarees · Personal WhatsApp Concierge
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-3 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection();
          }}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
          aria-label="Gomsa Sarees Home"
        >
          <img
            src={BRAND_IMAGES.wordmark}
            alt="गोमसा Gomsa Sarees Wordmark"
            className="h-10 md:h-11 w-auto object-contain"
          />
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-xl">
          {NAV_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <a
                key={cat.slug}
                href={`?category=${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(cat.slug);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`font-body text-body-md transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  isActive
                    ? "text-light-primary underline underline-offset-4"
                    : "text-light-on-surface hover:text-light-primary"
                }`}
              >
                <span data-design-text-token="body-md">{cat.navLabel}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm md:gap-gutter-md">
          {/* Desktop Search Input */}
          <div ref={desktopSearchRef} className="hidden lg:block relative w-60 xl:w-72">
            <form onSubmit={handleSubmit} className="flex items-center relative">
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setIsSearchFocused(true);
                }}
                placeholder="Search name, color, work, blouse..."
                aria-label="Search sarees by name, color, work, blouse material, or price"
                className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant/75 font-body text-body-sm pl-9 pr-8 py-1.5 focus:border-light-primary focus:ring-light-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </form>
            {renderSearchResults()}
          </div>

          {/* Circular Wishlist Button */}
          <button
            id="wishlist-open-btn"
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open saved wishlist (${wishlistCount} saved)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md text-light-on-surface" aria-hidden="true">
              favorite
            </span>
            {wishlistCount > 0 && (
              <span
                id="wishlist-badge-count"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-sm tabular-nums"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Circular Bag Button */}
          <button
            id="cart-open-btn"
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${totalItems} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span
              id="cart-badge-count"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-sm tabular-nums"
            >
              {totalItems}
            </span>
          </button>

          <button
            id="mobile-menu-open"
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Search Bar */}
      <div ref={mobileSearchRef} className="lg:hidden max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pb-2.5 relative">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <span
            className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setIsSearchFocused(true);
            }}
            placeholder="Search name, color, work, blouse..."
            aria-label="Search sarees by name, color, work, blouse material, or price"
            className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant/75 font-body text-body-sm pl-9 pr-9 py-1.5 focus:border-light-primary focus:ring-light-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </form>
        {renderSearchResults()}
      </div>
    </header>
  );
}
