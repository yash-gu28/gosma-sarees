import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  PATRON_REVIEWS,
  STUDIO_WHATSAPP_PHONE,
  buildWhatsAppUrl,
  type Saree,
} from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { WhatsAppIcon } from "./Icons";

interface SareeDetailPageProps {
  saree: Saree;
  relatedSarees: Saree[];
  wishlistIds: string[];
  onBackHome: (sectionId?: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onAddToCart: (sareeId: string, qty: number, tailoring: boolean) => void;
  onToggleWishlist: (sareeId: string) => void;
}

type DetailTabId = "description" | "care" | "shipping" | "reviews";

export function SareeDetailPage({
  saree,
  relatedSarees,
  wishlistIds,
  onBackHome,
  onSelectSaree,
  onAddToCart,
  onToggleWishlist,
}: SareeDetailPageProps) {
  const [selectedAngleIdx, setSelectedAngleIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [tailoring, setTailoring] = useState(false);
  const [pincode, setPincode] = useState("411001");
  const [deliveryStatus, setDeliveryStatus] = useState<{
    valid: boolean;
    message: string;
  }>({
    valid: true,
    message: "Estimated delivery in 3–5 business days. Cash on Delivery & insured shipping available.",
  });
  const [activeTab, setActiveTab] = useState<DetailTabId>("description");
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const zoomDialogRef = useDialogModal(isZoomOpen, () => setIsZoomOpen(false));

  useEffect(() => {
    setSelectedAngleIdx(0);
    setSelectedColorIdx(0);
    setQty(1);
    setTailoring(false);
    setActiveTab("description");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [saree.id]);

  const currentAngle = saree.angles[selectedAngleIdx] ?? saree.angles[0];
  const activeColor = saree.colorOptions[selectedColorIdx] ?? saree.colorOptions[0];
  const isWishlisted = wishlistIds.includes(saree.id);

  const tabs: { id: DetailTabId; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "care", label: "Fabric & Care" },
    { id: "shipping", label: "Shipping & Returns" },
    { id: "reviews", label: `Reviews (${saree.reviewCount})` },
  ];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handleCheckPincode = (e: FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setDeliveryStatus({
        valid: false,
        message: "Please enter a valid 6-digit Indian pincode (e.g., 400001 or 411001).",
      });
      return;
    }
    const metro = /^[1456]/.test(clean);
    setDeliveryStatus({
      valid: true,
      message: metro
        ? `Estimated delivery to ${clean} in 2–4 business days. Complimentary insured shipping & COD available.`
        : `Estimated delivery to ${clean} in 4–6 business days. Complimentary insured shipping & COD available.`,
    });
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    [
      `Namaste Gomsa Sarees! I'd like to order:`,
      `${saree.name} (${saree.code})`,
      `Shade: ${activeColor.name}`,
      `Quantity: ${qty}`,
      `Tailoring: ${tailoring ? "Include complimentary Fall-Pico & Custom Blouse inquiry" : "Standard unstitched blouse"}`,
      pincode.trim() ? `Delivery Pincode: ${pincode.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="bg-light-surface text-light-on-surface">
      {/* Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-md md:pt-gutter-lg">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onBackHome()}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Home
          </button>
          <span aria-hidden="true">›</span>
          <button
            type="button"
            onClick={() => onBackHome("collections")}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Collections
          </button>
          <span aria-hidden="true">›</span>
          <span className="text-light-on-surface font-medium">{saree.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-lg md:py-gutter-xl border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-6 flex flex-col md:flex-row gap-gutter-sm md:gap-gutter-md">
            {/* Desktop Vertical Thumbnails */}
            <div className="hidden md:flex flex-col gap-gutter-sm w-20 shrink-0">
              {saree.angles.map((angle, idx) => {
                const isSelected = idx === selectedAngleIdx;
                return (
                  <button
                    key={angle.label}
                    type="button"
                    onClick={() => setSelectedAngleIdx(idx)}
                    aria-label={`View ${angle.label}`}
                    className={`rounded border p-0.5 bg-light-surface-container-low overflow-hidden transition-colors duration-state-change ${
                      isSelected ? "border-light-primary ring-1 ring-light-primary" : "border-light-outline-variant opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img src={angle.src} alt={angle.label} className="w-full aspect-[3/4] object-cover rounded-sm" />
                  </button>
                );
              })}
            </div>

            {/* Main Photo */}
            <div className="relative flex-1 aspect-[3/4] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <img
                src={currentAngle.src}
                alt={`${saree.name} — ${currentAngle.label}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label={`Zoom ${saree.name}`}
                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low/95 text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  zoom_in
                </span>
              </button>
            </div>

            {/* Mobile Horizontal Thumbnails */}
            <div className="grid grid-cols-3 gap-gutter-xs md:hidden">
              {saree.angles.map((angle, idx) => {
                const isSelected = idx === selectedAngleIdx;
                return (
                  <button
                    key={angle.label}
                    type="button"
                    onClick={() => setSelectedAngleIdx(idx)}
                    className={`flex flex-col items-center gap-1 p-1 rounded border bg-light-surface-container-low ${
                      isSelected ? "border-light-primary" : "border-light-outline-variant opacity-80"
                    }`}
                  >
                    <img src={angle.src} alt={angle.label} className="w-full h-16 object-cover rounded-sm" />
                    <span className="font-label text-label-sm text-light-on-surface">{angle.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Purchase & Specification Panel */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-light-primary tracking-wider uppercase">
                {saree.certification} · {saree.code}
              </span>
              <div className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="text-light-on-surface font-medium">{saree.rating.toFixed(1)}</span>
                <span>({saree.reviewCount} reviews)</span>
              </div>
            </div>

            <div>
              <h1
                data-design-text-token="display-md"
                className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"
              >
                {saree.name}
              </h1>
              <div className="mt-gutter-sm flex flex-wrap items-baseline gap-gutter-sm">
                <span className="font-title text-headline-sm text-light-primary tabular-nums">{saree.price}</span>
                <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-high font-label text-label-sm text-light-on-surface">
                  {saree.tag}
                </span>
              </div>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Inclusive of all taxes. Complimentary insured shipping across India.
              </p>
            </div>

            {/* 2x2 Specs Box */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low">
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Fabric</dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">{saree.fabric}</dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Care</dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">{saree.care}</dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Saree Length</dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">{saree.length}</dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Blouse Piece</dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">{saree.blouse}</dd>
              </div>
            </dl>

            {/* Color Swatches */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-body-sm text-light-on-surface">
                <span className="text-light-on-surface-variant">Shade: </span>
                {activeColor.name}
              </span>
              <div className="flex items-center gap-gutter-sm">
                {saree.colorOptions.map((color, idx) => {
                  const isSelected = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      aria-label={`Select shade ${color.name}`}
                      aria-pressed={isSelected}
                      className={`w-7 h-7 rounded-full border-2 transition-transform duration-state-change ${
                        isSelected ? "border-light-primary scale-110 ring-2 ring-light-primary/30" : "border-light-outline-variant"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Tailoring Option */}
            <div className="flex items-start gap-gutter-sm p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low">
              <input
                id="pdp-tailoring-toggle"
                type="checkbox"
                checked={tailoring}
                onChange={(e) => setTailoring(e.target.checked)}
                className="mt-0.5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
              />
              <label
                htmlFor="pdp-tailoring-toggle"
                className="font-body text-body-sm text-light-on-surface cursor-pointer select-none"
              >
                Include complimentary Fall-Pico &amp; Custom Blouse Tailoring request
              </label>
            </div>

            {/* Qty + Add to Cart + Order on WhatsApp + Wishlist */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-low h-11">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 h-full text-light-on-surface hover:bg-light-surface-container-high"
                >
                  -
                </button>
                <span className="px-3 font-mono text-mono-sm tabular-nums text-light-on-surface">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 h-full text-light-on-surface hover:bg-light-surface-container-high"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(saree.id, qty, tailoring)}
                className="flex-1 min-w-[140px] h-11 inline-flex items-center justify-center gap-gutter-xs px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  Add to Cart
                </span>
              </button>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[165px] h-11 inline-flex items-center justify-center gap-gutter-xs px-gutter-md rounded border border-light-primary bg-light-surface-container-low text-light-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                <WhatsAppIcon />
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  Order on WhatsApp
                </span>
              </a>

              <button
                type="button"
                onClick={() => onToggleWishlist(saree.id)}
                aria-pressed={isWishlisted}
                aria-label={isWishlisted ? `Remove ${saree.name} from wishlist` : `Save ${saree.name} to wishlist`}
                className="w-11 h-11 inline-flex items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors duration-state-change"
              >
                <span
                  className={`material-symbols-outlined text-title-lg ${
                    isWishlisted ? "text-light-primary" : "text-light-on-surface"
                  }`}
                  style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  favorite
                </span>
              </button>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              No online payment gateway required — confirm availability, blouse stitching, and UPI or COD directly on WhatsApp.
            </p>

            {/* Delivery & COD Availability Check */}
            <form
              onSubmit={handleCheckPincode}
              className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface">
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  local_shipping
                </span>
                <span>Check Delivery &amp; COD Availability</span>
              </div>
              <div className="flex gap-gutter-sm">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode"
                  aria-label="Delivery pincode"
                  className="flex-1 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-mono text-mono-sm px-gutter-sm py-2 focus:border-light-primary focus:ring-light-primary"
                />
                <button
                  type="submit"
                  className="px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-md transition-colors duration-state-change"
                >
                  Check
                </button>
              </div>
              <p
                className={`font-body text-body-sm flex items-start gap-1.5 ${
                  deliveryStatus.valid ? "text-light-on-surface-variant" : "text-light-error"
                }`}
              >
                <span className="material-symbols-outlined text-body-md shrink-0 mt-0.5" aria-hidden="true">
                  {deliveryStatus.valid ? "check_circle" : "error"}
                </span>
                <span>{deliveryStatus.message}</span>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Tabbed Details Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl border-b border-light-outline-variant">
        <div
          role="tablist"
          aria-label="Saree specifications"
          className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl border-b border-light-outline-variant"
        >
          {tabs.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`pdp-tab-${tab.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative pb-3 font-label text-label-md md:text-label-lg transition-colors duration-state-change ${
                  isSelected
                    ? "text-light-primary after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-light-primary"
                    : "text-light-on-surface-variant hover:text-light-on-surface"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`pdp-tab-${activeTab}`}
          tabIndex={0}
          className="pt-gutter-lg max-w-3xl"
        >
          {activeTab === "description" && (
            <div className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty">
              <p className="text-light-on-surface">{saree.description}</p>
              <p>{saree.storyDetails}</p>
            </div>
          )}

          {activeTab === "care" && (
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {saree.fabricCareDetails.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          {activeTab === "shipping" && (
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {saree.shippingDetails.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {PATRON_REVIEWS.slice(0, 4).map((rev) => (
                <article
                  key={rev.id}
                  className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm"
                >
                  <div className="inline-flex items-center text-light-primary">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-body-md"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface">&ldquo;{rev.quote}&rdquo;</p>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant">
                    {rev.patronName} · {rev.city}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* You May Also Like */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl md:py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-md md:text-headline-lg text-light-on-surface"
          >
            You May Also Like
          </h2>
          <button
            type="button"
            onClick={() => onBackHome("collections")}
            className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-terracotta"
          >
            <span>Explore All</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
          {relatedSarees.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSaree(item)}
              className="group text-left flex flex-col rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-sm hover:border-light-primary transition-colors duration-state-change"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-light-surface-container mb-gutter-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                />
              </div>
              <span className="font-mono text-mono-sm text-light-primary">{item.code}</span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">{item.name}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">{item.price}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Zoom Lightbox Dialog */}
      <dialog
        ref={zoomDialogRef}
        aria-label={`${saree.name} full preview`}
        {...({ closedby: "any" } as Record<string, string>)}
        className="w-[95vw] max-w-2xl rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-sm backdrop:bg-espresso/60"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-2 right-2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
          <img
            src={currentAngle.src}
            alt={`${saree.name} — ${currentAngle.label}`}
            className="w-full max-h-[82vh] object-contain rounded-sm"
          />
        </div>
      </dialog>
    </div>
  );
}
