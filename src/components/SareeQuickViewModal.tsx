import { useEffect, useState } from "react";
import type { Saree } from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { SareeVisual } from "./SareeVisual";

interface SareeQuickViewModalProps {
  saree: Saree | null;
  onClose: () => void;
  onAddToCart: (sareeId: string, tailoring: boolean) => void;
  onViewFullDetails: (saree: Saree) => void;
}

export function SareeQuickViewModal({
  saree,
  onClose,
  onAddToCart,
  onViewFullDetails,
}: SareeQuickViewModalProps) {
  const [selectedAngleIdx, setSelectedAngleIdx] = useState(0);
  const [tailoring, setTailoring] = useState(false);

  const dialogRef = useDialogModal(saree !== null, onClose);

  useEffect(() => {
    setSelectedAngleIdx(0);
    setTailoring(false);
  }, [saree?.id]);

  const currentAngle = saree ? saree.angles[selectedAngleIdx] ?? saree.angles[0] : null;
  const hasMultipleAngles = Boolean(saree && saree.image && saree.angles.length > 1);

  return (
    <dialog
      ref={dialogRef}
      id="saree-modal"
      data-component-id="modal-standard"
      data-component-type="modal"
      data-component-variant="standard"
      aria-labelledby="modal-saree-title"
      aria-describedby="modal-saree-desc"
      {...({ closedby: "any" } as Record<string, string>)}
      className="w-[95vw] max-w-md md:max-w-4xl rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface p-0 backdrop:bg-espresso/50"
    >
      {saree && (
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Gallery Column */}
          <div className="md:col-span-6 p-gutter-md md:p-gutter-lg bg-light-surface-container flex flex-col gap-gutter-sm md:gap-gutter-md border-b md:border-b-0 md:border-r border-light-outline-variant">
            <div className="flex md:hidden items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-primary">
                {saree.code} · {saree.collectionLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container-low">
              <SareeVisual
                saree={saree}
                src={currentAngle?.src}
                alt={`${saree.name} — ${saree.sareeColor}`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {hasMultipleAngles && (
              <div id="modal-angles" className="grid grid-cols-3 gap-gutter-xs md:gap-gutter-sm">
                {saree.angles.map((angle, idx) => {
                  const isSelected = idx === selectedAngleIdx;
                  return (
                    <button
                      key={angle.label}
                      type="button"
                      onClick={() => setSelectedAngleIdx(idx)}
                      className={`angle-btn flex flex-col items-center gap-1 p-1 rounded border bg-light-surface-container-low hover:opacity-100 ${
                        isSelected
                          ? "border-light-primary"
                          : "border-light-outline-variant opacity-80"
                      }`}
                    >
                      <SareeVisual
                        saree={saree}
                        src={angle.src}
                        alt={angle.label}
                        className="w-full h-14 md:h-16 object-cover rounded-sm"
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

          {/* Right Details Column */}
          <div className="md:col-span-6 p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span
                    id="modal-saree-code"
                    data-design-text-token="mono-sm"
                    className="hidden md:inline font-mono text-mono-sm text-light-primary"
                  >
                    {saree.code} · {saree.collectionLabel}
                  </span>
                  <h2
                    id="modal-saree-title"
                    data-design-text-token="headline-lg"
                    className="font-headline text-headline-md md:text-headline-lg text-light-on-surface md:mt-1"
                  >
                    {saree.name}
                  </h2>
                  <p
                    data-design-text-token="title-md"
                    className="md:hidden font-title text-title-md text-light-primary tabular-nums mt-1"
                  >
                    {saree.price}
                  </p>
                </div>
                <button
                  id="modal-close-btn"
                  type="button"
                  onClick={onClose}
                  aria-label="Close quick view"
                  className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high shrink-0"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <p
                id="modal-saree-price"
                data-design-text-token="title-lg"
                className="hidden md:block font-title text-title-lg text-light-primary tabular-nums"
              >
                {saree.price}
              </p>
              <p
                id="modal-saree-desc"
                data-design-text-token="body-md"
                className="font-body text-body-sm md:text-body-md text-light-on-surface text-pretty"
              >
                {saree.description}
              </p>

              <p className="font-body text-body-sm text-light-on-surface-variant">
                Saree &amp; blouse material price · Shipping included Pan India (no stitching or fall-pico included).
              </p>

              <dl className="grid grid-cols-1 gap-gutter-xs md:gap-gutter-sm py-gutter-sm md:py-gutter-md border-y border-light-outline-variant">
                <div className="flex justify-between gap-gutter-sm md:gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Saree Material
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-surface text-right">
                    {saree.sareeMaterial}
                  </dd>
                </div>
                <div className="flex justify-between gap-gutter-sm md:gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Saree Color
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-surface text-right">
                    {saree.sareeColor}
                  </dd>
                </div>
                <div className="flex justify-between gap-gutter-sm md:gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Blouse Material
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-surface text-right">
                    {saree.blouseMaterial}
                  </dd>
                </div>
                {saree.workDescription && (
                  <div className="flex justify-between gap-gutter-sm md:gap-gutter-md">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">
                      Work
                    </dt>
                    <dd className="font-body text-body-sm text-light-on-surface text-right">
                      {saree.workDescription}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-col gap-1 p-gutter-sm rounded border border-light-outline-variant bg-light-surface">
                <div className="flex items-start gap-gutter-sm">
                  <input
                    id="modal-tailoring-toggle"
                    type="checkbox"
                    checked={tailoring}
                    onChange={(e) => setTailoring(e.target.checked)}
                    className="mt-0.5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <label
                    htmlFor="modal-tailoring-toggle"
                    className="font-body text-body-sm font-medium text-light-on-surface cursor-pointer select-none"
                  >
                    With Blouse Stitching**
                  </label>
                </div>
                <p className="font-body text-label-sm text-light-on-surface-variant pl-6">
                  **Blouse stitching &amp; fall-pico available on request — get in touch (additional charges apply).
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm md:pt-gutter-sm">
              <button
                id="modal-add-to-cart"
                type="button"
                onClick={() => onAddToCart(saree.id, tailoring)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  Add to Cart
                </span>
              </button>
              <button
                type="button"
                onClick={() => onViewFullDetails(saree)}
                className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-md">View Full Product Details</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
