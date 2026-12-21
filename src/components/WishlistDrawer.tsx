import { STUDIO_WHATSAPP_PHONE, buildWhatsAppUrl, type Saree } from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { WhatsAppIcon } from "./Icons";
import { SareeVisual } from "./SareeVisual";

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  sarees: Saree[];
  onClose: () => void;
  onRemoveWishlist: (sareeId: string) => void;
  onMoveToCart: (sareeId: string) => void;
  onQuickView: (saree: Saree) => void;
}

export function WishlistDrawer({
  isOpen,
  wishlistIds,
  sarees,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onQuickView,
}: WishlistDrawerProps) {
  const dialogRef = useDialogModal(isOpen, onClose);
  const savedSarees = sarees.filter((s) => wishlistIds.includes(s.id));

  const buildWishlistWhatsappUrl = () => {
    if (savedSarees.length === 0) {
      return buildWhatsAppUrl(
        STUDIO_WHATSAPP_PHONE,
        "Namaste Gomsa Sarees! I'd love styling recommendations from your latest collection."
      );
    }
    const lines = [
      "Namaste Gomsa Sarees! I've saved these sarees in my wishlist and would love live photos/drape videos:",
    ];
    savedSarees.forEach((s, i) => {
      lines.push(`${i + 1}. ${s.name} (${s.code} · ${s.sareeColor}) - ${s.price}`);
    });
    return buildWhatsAppUrl(STUDIO_WHATSAPP_PHONE, lines.join("\n"));
  };

  return (
    <dialog
      ref={dialogRef}
      id="wishlist-drawer"
      data-component-id="modal-drawer"
      data-component-type="modal"
      data-component-variant="drawer"
      aria-labelledby="wishlist-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-0 ml-auto h-full max-h-none w-full max-w-sm md:max-w-md border-l border-light-outline-variant bg-light-surface-container-low text-light-on-surface p-0 backdrop:bg-espresso/50"
    >
      <div className="flex flex-col min-h-full justify-between">
        <header className="flex items-center justify-between gap-gutter-md px-gutter-md md:px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface">
          <div>
            <h2
              id="wishlist-drawer-title"
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Saved Drapes
            </h2>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              {savedSarees.length === 1 ? "1 saree saved" : `${savedSarees.length} sarees saved`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved wishlist"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          {savedSarees.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-gutter-sm border border-dashed border-light-outline-variant rounded p-gutter-md">
              <span
                className="material-symbols-outlined text-headline-lg text-light-primary"
                aria-hidden="true"
              >
                favorite
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                No saved sarees yet.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Tap the heart icon on any saree to keep track of your favorites.
              </p>
            </div>
          ) : (
            savedSarees.map((saree) => (
              <div
                key={saree.id}
                className="flex gap-gutter-sm md:gap-gutter-md p-gutter-sm rounded border border-light-outline-variant bg-light-surface"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuickView(saree);
                  }}
                  className="shrink-0 w-16 h-20 md:w-20 md:h-24 rounded-sm overflow-hidden"
                  aria-label={`View ${saree.name}`}
                >
                  <SareeVisual
                    saree={saree}
                    compact
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 flex flex-col justify-between gap-1">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <span className="font-mono text-mono-sm text-light-primary">
                        {saree.code} · {saree.sareeColor}
                      </span>
                      <h3 className="font-headline text-headline-sm text-light-on-surface leading-tight">
                        {saree.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {saree.price} · {saree.blouseMaterial}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(saree.id)}
                      aria-label={`Remove ${saree.name} from wishlist`}
                      className="text-light-on-surface-variant hover:text-light-error p-1"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(saree.id)}
                      className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-sm py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        shopping_bag
                      </span>
                      <span className="font-label text-label-sm md:text-label-md">Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="p-gutter-md md:p-gutter-lg border-t border-light-outline-variant bg-light-surface flex flex-col gap-gutter-sm">
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            Want to see these sarees side by side in natural light? Ask our stylists on WhatsApp.
          </p>
          <a
            href={buildWishlistWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-state-change ease-state-change"
          >
            <WhatsAppIcon />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Request Videos on WhatsApp
            </span>
          </a>
        </footer>
      </div>
    </dialog>
  );
}
