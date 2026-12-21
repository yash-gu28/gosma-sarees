import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  STUDIO_WHATSAPP_PHONE,
  buildWhatsAppUrl,
  type Saree,
} from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { WhatsAppIcon } from "./Icons";
import { SareeVisual } from "./SareeVisual";

interface SareeDetailPageProps {
  saree: Saree;
  relatedSarees: Saree[];
  wishlistIds: string[];
  onBackHome: (sectionId?: string) => void;
  onSelectSaree: (saree: Saree) => void;
  onAddToCart: (sareeId: string, qty: number, tailoring: boolean) => void;
  onToggleWishlist: (sareeId: string) => void;
}

type DetailTabId = "description" | "care" | "shipping";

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
  const [qty, setQty] = useState(1);
  const [tailoring, setTailoring] = useState(false);
  const [pincode, setPincode] = useState("411001");
  const [deliveryStatus, setDeliveryStatus] = useState<{
    valid: boolean;
    message: string;
  }>({
    valid: true,
    message:
      "Shipping included Pan India · Estimated delivery in 3–5 business days.",
  });
  const [activeTab, setActiveTab] = useState<DetailTabId>("description");
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const zoomDialogRef = useDialogModal(isZoomOpen, () => setIsZoomOpen(false));

  useEffect(() => {
    setSelectedAngleIdx(0);
    setQty(1);
    setTailoring(false);
    setActiveTab("description");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [saree.id]);

  const currentAngle = saree.angles[selectedAngleIdx] ?? saree.angles[0];
  const isWishlisted = wishlistIds.includes(saree.id);

  const tabs: { id: DetailTabId; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "care", label: "Fabric & Care" },
    { id: "shipping", label: "Shipping & Returns" },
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
        ? `Shipping included Pan India — estimated delivery to ${clean} in 2–4 business days.`
        : `Shipping included Pan India — estimated delivery to ${clean} in 4–6 business days.`,
    });
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    [
      `Namaste Gomsa Sarees! I'd like to order:`,
      `${saree.name} (${saree.code}) — ${saree.collectionLabel}`,
      `Saree Color: ${saree.sareeColor}`,
      `Saree Material: ${saree.sareeMaterial}`,
      `Blouse Material: ${saree.blouseMaterial}`,
      saree.workDescription ? `Work: ${saree.workDescription}` : "",
      `Price: ${saree.price}`,
      `Quantity: ${qty}`,
      `Stitching / Fall-Pico: ${
        tailoring
          ? "With stitching / fall-pico — get in touch for additional charges"
          : "None (saree & unstitched blouse material only)"
      }`,
      pincode.trim() ? `Delivery Pincode: ${pincode.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const hasMultipleAngles = saree.angles.length > 1 && Boolean(saree.image);

  return (
    <div className="bg-light-surface text-light-on-surface">
      {/* Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl pt-gutter-md md:pt-gutter-lg">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
        >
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
            {saree.collectionLabel}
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
            {hasMultipleAngles && (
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
                        isSelected
                          ? "border-light-primary ring-1 ring-light-primary"
                          : "border-light-outline-variant opacity-80 hover:opacity-100"
                      }`}
                    >
                      <SareeVisual
                        saree={saree}
                        src={angle.src}
                        alt={angle.label}
                        className="w-full aspect-[3/4] object-cover rounded-sm"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Photo / Placeholder */}
            <div className="relative flex-1 aspect-[3/4] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <SareeVisual
                saree={saree}
                src={currentAngle?.src}
                alt={`${saree.name} — ${saree.sareeColor}`}
                className="w-full h-full object-cover object-top"
              />
              {saree.image && (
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
              )}
            </div>

            {hasMultipleAngles && (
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
                      <SareeVisual
                        saree={saree}
                        src={angle.src}
                        alt={angle.label}
                        className="w-full h-16 object-cover rounded-sm"
                      />
                      <span className="font-label text-label-sm text-light-on-surface">
                        {angle.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Purchase & Specification Panel */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span
                data-design-text-token="mono-sm"
                className="font-mono text-mono-sm text-light-primary tracking-wider uppercase"
              >
                {saree.collectionLabel} · {saree.code}
              </span>
            </div>

            <div>
              <h1
                data-design-text-token="display-md"
                className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"
              >
                {saree.name}
              </h1>
              <div className="mt-gutter-sm flex flex-wrap items-baseline gap-gutter-sm">
                <span className="font-title text-headline-sm text-light-primary tabular-nums">
                  {saree.price}
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-high font-label text-label-sm text-light-on-surface">
                  {saree.sareeMaterial}
                </span>
              </div>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface mt-gutter-sm text-pretty"
              >
                {saree.description}
              </p>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant mt-1"
              >
                Saree &amp; unstitched blouse material price · Shipping included Pan India (no stitching or fall-pico included).
              </p>
            </div>

            {/* 2x2 Specs Box */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low">
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Saree Material
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {saree.sareeMaterial}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Saree Color
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    {saree.swatchHexes.map((hex, idx) => (
                      <span
                        key={`${hex}-${idx}`}
                        className="w-3.5 h-3.5 rounded-full border border-espresso/25 inline-block"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span>{saree.sareeColor}</span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Blouse Material
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {saree.blouseMaterial}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  Work Description
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {saree.workDescription || "Signature plain / dyed finish"}
                </dd>
              </div>
            </dl>

            {/* Tailoring Option */}
            <div className="flex flex-col gap-1 p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low">
              <div className="flex items-start gap-gutter-sm">
                <input
                  id="pdp-tailoring-toggle"
                  type="checkbox"
                  checked={tailoring}
                  onChange={(e) => setTailoring(e.target.checked)}
                  className="mt-0.5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                />
                <label
                  htmlFor="pdp-tailoring-toggle"
                  className="font-body text-body-sm font-medium text-light-on-surface cursor-pointer select-none"
                >
                  With Blouse Stitching**
                </label>
              </div>
              <p className="font-body text-label-sm text-light-on-surface-variant pl-6">
                **Blouse stitching &amp; fall-pico available on request — get in touch on WhatsApp (additional charges apply).
              </p>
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
                <span className="px-3 font-mono text-mono-sm tabular-nums text-light-on-surface">
                  {qty}
                </span>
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
                aria-label={
                  isWishlisted
                    ? `Remove ${saree.name} from wishlist`
                    : `Save ${saree.name} to wishlist`
                }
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
              Confirm availability, blouse stitching, and payment directly with our studio on WhatsApp.
            </p>

            {/* Delivery Availability Check */}
            <form
              onSubmit={handleCheckPincode}
              className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  aria-hidden="true"
                >
                  local_shipping
                </span>
                <span>Check Delivery Availability</span>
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
                <span
                  className="material-symbols-outlined text-body-md shrink-0 mt-0.5"
                  aria-hidden="true"
                >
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
              <p>
                Part of Gomsa&apos;s {saree.collectionLabel} collection. Listed price includes saree
                and unstitched blouse material only (no stitching or fall-pico included). With
                stitching or fall-pico finishing, please get in touch on WhatsApp — additional
                charges apply.
              </p>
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
        </div>
      </section>

      {/* Related Sarees */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl md:py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-md md:text-headline-lg text-light-on-surface"
          >
            More from {saree.collectionLabel}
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
                <SareeVisual
                  saree={item}
                  className="w-full h-full object-cover object-top transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                />
              </div>
              <span className="font-mono text-mono-sm text-light-primary">
                {item.code} · {item.sareeColor}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">{item.name}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Blouse: {item.blouseMaterial}
              </p>
              <p className="font-body text-body-md text-light-primary tabular-nums pt-0.5">
                {item.price}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Zoom Lightbox Dialog */}
      {saree.image && (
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
              src={currentAngle?.src ?? saree.image}
              alt={`${saree.name} — ${currentAngle?.label ?? saree.sareeColor}`}
              className="w-full max-h-[82vh] object-contain rounded-sm"
            />
          </div>
        </dialog>
      )}
    </div>
  );
}
