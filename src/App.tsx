import { useCallback, useEffect, useState } from "react";
import {
  ALL_SAREES_META,
  INITIAL_WISHLIST,
  NAV_CATEGORIES,
  SAREES,
  type NavCategorySlug,
  type Saree,
} from "./data/sarees";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CollectionsSection } from "./components/CollectionsSection";
import { HeritageSection } from "./components/HeritageSection";
import { NanaStorySection } from "./components/NanaStorySection";
import { ConciergeSection } from "./components/ConciergeSection";
import { Footer } from "./components/Footer";
import { CategoryListingPage } from "./components/CategoryListingPage";
import { SareeDetailPage } from "./components/SareeDetailPage";
import { SareeQuickViewModal } from "./components/SareeQuickViewModal";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { MobileDrawer } from "./components/MobileDrawer";

const WISHLIST_STORAGE_KEY = "gomsa_wishlist_v1";

function loadInitialWishlist(): string[] {
  if (typeof window === "undefined") return INITIAL_WISHLIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return INITIAL_WISHLIST;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_WISHLIST;
    return parsed.filter(
      (id): id is string => typeof id === "string" && SAREES.some((s) => s.id === id)
    );
  } catch {
    return INITIAL_WISHLIST;
  }
}

function getSareeIdFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const param = new URLSearchParams(window.location.search).get("saree");
  return param && SAREES.some((s) => s.id === param) ? param : null;
}

function getCategoryFromUrl(): NavCategorySlug | null {
  if (typeof window === "undefined") return null;
  const param = new URLSearchParams(window.location.search).get("category");
  if (param === "all") return "all";
  return param && NAV_CATEGORIES.some((c) => c.slug === param)
    ? (param as NavCategorySlug)
    : null;
}

function getSearchFromUrl(): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export function App() {
  const [activeSareeId, setActiveSareeId] = useState<string | null>(() => getSareeIdFromUrl());
  const [activeCategory, setActiveCategory] = useState<NavCategorySlug | null>(() =>
    getCategoryFromUrl()
  );
  const [selectedCollection, setSelectedCollection] = useState<NavCategorySlug>("all");
  const [searchQuery, setSearchQuery] = useState(() => getSearchFromUrl());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => loadInitialWishlist());
  const [quickViewSaree, setQuickViewSaree] = useState<Saree | null>(null);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeSaree = activeSareeId ? SAREES.find((s) => s.id === activeSareeId) ?? null : null;
  const activeCategoryMeta =
    activeCategory === "all"
      ? ALL_SAREES_META
      : activeCategory
      ? NAV_CATEGORIES.find((c) => c.slug === activeCategory) ?? null
      : null;

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const ogImage = document.querySelector('meta[property="og:image"]');

    if (activeSaree) {
      const title = `${activeSaree.name} (${activeSaree.code}) — ${activeSaree.sareeColor} ${activeSaree.sareeMaterial} Saree | Gomsa Sarees`;
      const desc = `${activeSaree.name} (${activeSaree.code}) — ${activeSaree.description} ${activeSaree.sareeColor} ${activeSaree.sareeMaterial} with ${activeSaree.workDescription}. Shipping included Pan India.`;
      const pageUrl = `https://gomsasarees.com/?saree=${activeSaree.id}`;
      const imageUrl = activeSaree.image
        ? `https://gomsasarees.com${activeSaree.image}`
        : "https://gomsasarees.com/hero-saree-editorial.jpg";
      document.title = title;
      metaDesc?.setAttribute("content", desc);
      canonical?.setAttribute("href", pageUrl);
      ogTitle?.setAttribute("content", title);
      ogDesc?.setAttribute("content", desc);
      ogUrl?.setAttribute("content", pageUrl);
      ogImage?.setAttribute("content", imageUrl);
    } else if (activeCategoryMeta) {
      const title = `${activeCategoryMeta.title} — Gomsa Sarees (गोमसा)`;
      const pageUrl = `https://gomsasarees.com/?category=${activeCategoryMeta.slug}`;
      document.title = title;
      metaDesc?.setAttribute("content", activeCategoryMeta.subtitle);
      canonical?.setAttribute("href", pageUrl);
      ogTitle?.setAttribute("content", title);
      ogDesc?.setAttribute("content", activeCategoryMeta.subtitle);
      ogUrl?.setAttribute("content", pageUrl);
      ogImage?.setAttribute("content", "https://gomsasarees.com/hero-saree-editorial.jpg");
    } else {
      const title =
        "Gomsa Sarees (गोमसा) — Handcrafted Diamond Chiffon, Lehariya & Party Wear Sarees | Jaipur & Jodhpur";
      const desc =
        "Shop handcrafted Diamond Chiffon sarees by Gomsa Sarees (गोमसा) — Jaipur & Jodhpur. Explore The OG Collection, Rangreza, Party Edit & Lehariya Season with Zardozi, Kerdana, Moti, Sequin & Mirror Work, Shipping Included Pan India.";
      document.title = title;
      metaDesc?.setAttribute("content", desc);
      canonical?.setAttribute("href", "https://gomsasarees.com/");
      ogTitle?.setAttribute("content", title);
      ogDesc?.setAttribute("content", desc);
      ogUrl?.setAttribute("content", "https://gomsasarees.com/");
      ogImage?.setAttribute("content", "https://gomsasarees.com/hero-saree-editorial.jpg");
    }
  }, [activeSaree, activeCategoryMeta]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveSareeId(getSareeIdFromUrl());
      setActiveCategory(getCategoryFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openSareeDetail = useCallback((saree: Saree) => {
    setQuickViewSaree(null);
    setIsWishlistOpen(false);
    setActiveSareeId(saree.id);
    const url = new URL(window.location.href);
    url.searchParams.delete("category");
    url.searchParams.set("saree", saree.id);
    window.history.pushState({ sareeId: saree.id }, "", url.toString());
  }, []);

  const openCategoryPage = useCallback((slug: NavCategorySlug) => {
    setQuickViewSaree(null);
    setIsWishlistOpen(false);
    setActiveSareeId(null);
    setActiveCategory(slug);
    const url = new URL(window.location.href);
    url.searchParams.delete("saree");
    url.searchParams.set("category", slug);
    window.history.pushState({ category: slug }, "", url.toString());
  }, []);

  const navigateHomeSection = useCallback((sectionId?: string) => {
    setActiveSareeId(null);
    setActiveCategory(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has("saree") || url.searchParams.has("category")) {
      url.searchParams.delete("saree");
      url.searchParams.delete("category");
      window.history.pushState({}, "", url.pathname + url.search);
    }

    requestAnimationFrame(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    if (activeSaree) {
      navigateHomeSection("collections");
    } else if (!activeCategory) {
      navigateHomeSection("collections");
    }
  }, [activeSaree, activeCategory, navigateHomeSection]);

  const handleClearExtraFilters = useCallback(() => {
    setSelectedCollection("all");
    setSearchQuery("");
  }, []);

  const toggleWishlist = useCallback((sareeId: string) => {
    setWishlistIds((prev) =>
      prev.includes(sareeId) ? prev.filter((id) => id !== sareeId) : [...prev, sareeId]
    );
  }, []);

  const closeQuickView = useCallback(() => setQuickViewSaree(null), []);
  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const relatedSarees = activeSaree
    ? SAREES.filter(
        (s) => s.id !== activeSaree.id && s.collectionSlug === activeSaree.collectionSlug
      ).slice(0, 4)
    : [];

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header
          wishlistCount={wishlistIds.length}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
          onSelectCategory={openCategoryPage}
          onSelectSaree={openSareeDetail}
          onNavigateSection={navigateHomeSection}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main id="top" className="flex-1">
          {activeSaree ? (
            <SareeDetailPage
              saree={activeSaree}
              relatedSarees={relatedSarees}
              wishlistIds={wishlistIds}
              onBackHome={navigateHomeSection}
              onSelectSaree={openSareeDetail}
              onToggleWishlist={toggleWishlist}
            />
          ) : activeCategoryMeta ? (
            <CategoryListingPage
              categoryMeta={activeCategoryMeta}
              allSarees={SAREES}
              wishlistIds={wishlistIds}
              searchQuery={searchQuery}
              onBackHome={navigateHomeSection}
              onSelectSaree={openSareeDetail}
              onToggleWishlist={toggleWishlist}
            />
          ) : (
            <>
              <HeroSection />
              <CollectionsSection
                sarees={SAREES}
                selectedCollection={selectedCollection}
                searchQuery={searchQuery}
                wishlistIds={wishlistIds}
                onSelectCollection={setSelectedCollection}
                onClearExtraFilters={handleClearExtraFilters}
                onShopAll={() => openCategoryPage("all")}
                onToggleWishlist={toggleWishlist}
                onSelectSaree={openSareeDetail}
              />
              <NanaStorySection />
              <HeritageSection />
              <ConciergeSection />
            </>
          )}
        </main>

        <Footer onNavigateSection={navigateHomeSection} />
      </div>

      <SareeQuickViewModal
        saree={quickViewSaree}
        onClose={closeQuickView}
        onViewFullDetails={openSareeDetail}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistIds={wishlistIds}
        sarees={SAREES}
        onClose={closeWishlist}
        onRemoveWishlist={toggleWishlist}
        onQuickView={openSareeDetail}
      />

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        onSelectCategory={openCategoryPage}
        onNavigateSection={navigateHomeSection}
      />
    </>
  );
}
