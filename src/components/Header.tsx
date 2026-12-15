import type { FormEvent } from "react";
import {
  BRAND_IMAGES,
  NAV_CATEGORIES,
  type NavCategorySlug,
} from "../data/sarees";

interface HeaderProps {
  totalItems: number;
  wishlistCount: number;
  searchQuery: string;
  activeCategory: NavCategorySlug | null;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onSelectCategory: (slug: NavCategorySlug) => void;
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
  onNavigateSection,
  onOpenWishlist,
  onOpenCart,
  onOpenMobileMenu,
}: HeaderProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {/* Top Announcement Strip */}
      <div className="bg-terracotta-deep text-light-on-primary py-1.5 px-gutter-md text-center">
        <p data-design-text-token="body-sm" className="font-body text-body-sm">
          Free shipping above ₹1999 | COD available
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
            const isSale = cat.slug === "sale";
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
                    : isSale
                    ? "text-light-primary hover:text-terracotta"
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
          <form onSubmit={handleSubmit} className="hidden lg:flex items-center relative w-56 xl:w-64">
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Banarasi, Kanjeevaram..."
              aria-label="Search sarees by weave, name, or code"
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
      <div className="lg:hidden max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pb-2.5">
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
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Banarasi, Kanjeevaram, Cotton..."
            aria-label="Search sarees by weave, name, or code"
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
      </div>
    </header>
  );
}
