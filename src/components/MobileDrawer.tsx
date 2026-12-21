import {
  NAV_CATEGORIES,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_INSTAGRAM_URL,
  type NavCategorySlug,
} from "../data/sarees";
import { useDialogModal } from "../hooks/useDialogModal";
import { InstagramIcon } from "./Icons";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (slug: NavCategorySlug) => void;
  onNavigateSection: (sectionId?: string) => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  onSelectCategory,
  onNavigateSection,
}: MobileDrawerProps) {
  const dialogRef = useDialogModal(isOpen, onClose);

  const sectionLinks = [
    { id: "collections", label: "Curated Collections" },
    { id: "our-story", label: "Nana's Story" },
    { id: "heritage", label: "Craft & Tailoring" },
    { id: "concierge", label: "WhatsApp Concierge" },
  ];

  return (
    <dialog
      ref={dialogRef}
      id="mobile-drawer"
      data-component-id="modal-drawer"
      data-component-type="modal"
      data-component-variant="drawer"
      aria-labelledby="mobile-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-0 ml-auto h-full max-h-none w-full max-w-xs border-l border-light-outline-variant bg-light-surface-container-low text-light-on-surface p-gutter-lg backdrop:bg-espresso/50"
    >
      <header className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md mb-gutter-lg">
        <h2 id="mobile-drawer-title" data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">
          Gomsa Studio
        </h2>
        <button
          id="mobile-drawer-close"
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>
      <nav className="flex flex-col gap-gutter-md">
        <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wider">Collections</span>
        {NAV_CATEGORIES.map((cat) => (
          <a
            key={cat.slug}
            href={`?category=${cat.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onSelectCategory(cat.slug);
            }}
            className="mobile-nav-link font-body text-body-lg text-light-on-surface hover:text-light-primary"
          >
            {cat.navLabel}
          </a>
        ))}

        <div className="border-t border-light-outline-variant pt-gutter-md mt-gutter-xs flex flex-col gap-gutter-md">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onClose();
                onNavigateSection(link.id);
              }}
              className="mobile-nav-link font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              {link.label}
            </a>
          ))}

          <a
            href={STUDIO_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-body text-body-md text-light-primary hover:text-terracotta pt-gutter-xs"
          >
            <InstagramIcon />
            <span>Instagram {STUDIO_INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </nav>
    </dialog>
  );
}
