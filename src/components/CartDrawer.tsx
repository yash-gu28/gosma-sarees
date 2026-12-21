import { useState } from "react";
import {
  STUDIO_WHATSAPP_PHONE,
  buildWhatsAppUrl,
  formatINR,
  type CartItem,
  type Saree,
} from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { WhatsAppIcon } from "./Icons";
import { SareeVisual } from "./SareeVisual";

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  sarees: Saree[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
}

export function CartDrawer({
  isOpen,
  cart,
  sarees,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerState, setCustomerState] = useState("");
  const [customerPincode, setCustomerPincode] = useState("");
  const [tailoringNotes, setTailoringNotes] = useState("");

  const dialogRef = useDialogModal(isOpen, onClose);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  let subtotal = 0;
  const lineItems = cart
    .map((item, idx) => {
      const saree = sarees.find((s) => s.id === item.id);
      if (!saree) return null;
      const lineTotal = saree.priceNum * item.qty;
      subtotal += lineTotal;
      return { item, idx, saree, lineTotal };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const buildCheckoutUrl = () => {
    if (lineItems.length === 0) {
      return buildWhatsAppUrl(
        STUDIO_WHATSAPP_PHONE,
        "Hello Gomsa Sarees, I'd like to inquire about your current saree collection."
      );
    }

    const lines = ["Hello Gomsa Sarees, I'd like to order:"];
    lineItems.forEach(({ item, saree, lineTotal }, position) => {
      const tailoringLabel = item.tailoring
        ? " [With stitching / fall-pico inquiry — additional charges]"
        : " [Saree & blouse material only]";
      lines.push(
        `${position + 1}. ${saree.name} (${saree.code} · ${saree.sareeColor}, Blouse: ${saree.blouseMaterial}, x${item.qty}) - ${formatINR(lineTotal)}${tailoringLabel}`
      );
    });

    lines.push(`\nEstimated Subtotal: ${formatINR(subtotal)}`);

    if (customerName.trim()) lines.push(`Customer Name: ${customerName.trim()}`);
    if (customerAddress.trim()) lines.push(`Address: ${customerAddress.trim()}`);
    if (customerCity.trim()) lines.push(`City: ${customerCity.trim()}`);
    if (customerState.trim()) lines.push(`State: ${customerState.trim()}`);
    if (customerPincode.trim()) lines.push(`Pincode: ${customerPincode.trim()}`);
    if (tailoringNotes.trim()) lines.push(`Stitching / Fall-Pico Notes: ${tailoringNotes.trim()}`);

    return buildWhatsAppUrl(STUDIO_WHATSAPP_PHONE, lines.join("\n"));
  };

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer"
      data-component-id="modal-drawer"
      data-component-type="modal"
      data-component-variant="drawer"
      aria-labelledby="cart-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-0 ml-auto h-full max-h-none w-full max-w-sm md:max-w-md border-l border-light-outline-variant bg-light-surface-container-low text-light-on-surface p-0 backdrop:bg-espresso/50"
    >
      <div className="flex flex-col min-h-full justify-between">
        <header className="flex items-center justify-between gap-gutter-md px-gutter-md md:px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface">
          <div>
            <h2
              id="cart-drawer-title"
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Your Curated Bag
            </h2>
            <p
              id="cart-drawer-count"
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              {totalItems === 1 ? "1 saree selected" : `${totalItems} sarees selected`}
            </p>
          </div>
          <button
            id="cart-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {/* Cart Items List */}
        <div
          id="cart-items-container"
          className="flex-1 p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
        >
          {lineItems.length === 0 ? (
            <div className="py-8 md:py-10 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded p-gutter-md md:p-gutter-lg">
              <span
                className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your bag is currently empty.
              </p>
              <p className="hidden md:block font-body text-body-sm text-light-on-surface-variant">
                Add a saree from our curated collections to begin your WhatsApp order.
              </p>
            </div>
          ) : (
            lineItems.map(({ item, idx, saree, lineTotal }) => (
              <div
                key={`${item.id}-${item.tailoring ? "tailored" : "standard"}`}
                className="flex gap-gutter-sm md:gap-gutter-md p-gutter-sm rounded border border-light-outline-variant bg-light-surface"
              >
                <div className="w-16 h-20 md:w-20 md:h-24 rounded-sm overflow-hidden shrink-0">
                  <SareeVisual
                    saree={saree}
                    compact
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between gap-1 md:gap-gutter-xs">
                  <div className="flex items-start justify-between gap-1 md:gap-gutter-xs">
                    <div>
                      <span className="font-mono text-mono-sm text-light-primary">
                        {saree.code} · {saree.sareeColor}
                      </span>
                      <h3 className="font-headline text-headline-sm text-light-on-surface leading-tight">
                        {saree.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.tailoring
                          ? "Stitching / Fall-Pico inquiry (additional charges)"
                          : `${saree.sareeMaterial} · ${saree.blouseMaterial} blouse`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`Remove ${saree.name}`}
                      className="text-light-on-surface-variant hover:text-light-error p-1"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm pt-1">
                    <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-low">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label="Decrease quantity"
                        className="px-2 py-0.5 text-light-on-surface hover:bg-light-surface-container-high"
                      >
                        -
                      </button>
                      <span className="px-2 md:px-2.5 font-mono text-mono-sm tabular-nums text-light-on-surface">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label="Increase quantity"
                        className="px-2 py-0.5 text-light-on-surface hover:bg-light-surface-container-high"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      {formatINR(lineTotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        <footer className="p-gutter-md md:p-gutter-lg border-t border-light-outline-variant bg-light-surface flex flex-col gap-gutter-sm md:gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cart-customer-name"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Customer Name
              </label>
              <input
                id="cart-customer-name"
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm px-gutter-sm py-2 focus:border-light-primary focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cart-customer-pincode"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Pincode
              </label>
              <input
                id="cart-customer-pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                value={customerPincode}
                onChange={(e) => setCustomerPincode(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="6-digit Pincode"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm px-gutter-sm py-2 focus:border-light-primary focus:ring-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="cart-customer-address"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              Address
            </label>
            <textarea
              id="cart-customer-address"
              rows={2}
              autoComplete="street-address"
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="House / Flat No., Building, Street, Area, Landmark"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm p-gutter-sm focus:border-light-primary focus:ring-light-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cart-customer-city"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                City
              </label>
              <input
                id="cart-customer-city"
                type="text"
                autoComplete="address-level2"
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                placeholder="City"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm px-gutter-sm py-2 focus:border-light-primary focus:ring-light-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cart-customer-state"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                State
              </label>
              <input
                id="cart-customer-state"
                type="text"
                autoComplete="address-level1"
                value={customerState}
                onChange={(e) => setCustomerState(e.target.value)}
                placeholder="State"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm px-gutter-sm py-2 focus:border-light-primary focus:ring-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
              <label
                htmlFor="cart-tailoring-notes"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Stitching / Fall-Pico Notes (Additional Charges)
              </label>
              <textarea
                id="cart-tailoring-notes"
                rows={2}
                value={tailoringNotes}
                onChange={(e) => setTailoringNotes(e.target.value)}
                placeholder="Optional: Note blouse stitching or fall-pico request (additional charges apply)"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-sm p-gutter-sm focus:border-light-primary focus:ring-light-primary"
              />
          </div>

          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              Estimated Subtotal
            </span>
            <span
              id="cart-subtotal"
              data-design-text-token="headline-sm"
              className="font-headline text-headline-sm text-light-on-surface tabular-nums"
            >
              {formatINR(subtotal)}
            </span>
          </div>

          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            Prices cover saree &amp; unstitched blouse material with shipping included Pan India (no stitching or fall-pico included; for stitching, get in touch on WhatsApp — additional charges apply).
          </p>

          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm font-medium text-light-on-surface"
          >
            No Cash on Delivery — prepaid orders are confirmed directly on WhatsApp.
          </p>

          <a
            id="cart-whatsapp-checkout"
            href={buildCheckoutUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
          >
            <WhatsAppIcon />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Place Order on WhatsApp
            </span>
          </a>
        </footer>
      </div>
    </dialog>
  );
}
