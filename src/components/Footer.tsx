import type { MouseEvent } from "react";
import {
  BRAND_IMAGES,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_INSTAGRAM_URL,
  STUDIO_WHATSAPP_PHONE,
  buildWhatsAppUrl,
} from "../data/sarees";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

interface FooterProps {
  onNavigateSection?: (sectionId?: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (!onNavigateSection) return;
    e.preventDefault();
    onNavigateSection(sectionId);
  };
  const footerWhatsappHref = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    "Namaste Gomsa Sarees! I would like to schedule a WhatsApp concierge session."
  );

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-md md:px-0 py-gutter-xl md:py-12">
      {/* Mobile Footer */}
      <div className="md:hidden flex flex-col gap-gutter-lg">
        <div className="flex flex-col items-start gap-gutter-sm">
          <img
            src={BRAND_IMAGES.wordmark}
            alt="गोमसा Gomsa Sarees Wordmark"
            className="h-10 w-auto object-contain"
          />
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
            Handcrafted Diamond Chiffon sarees from Jodhpur &amp; Jaipur, shared directly from our studio to your wardrobe.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h3 data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Explore
            </h3>
            <a
              href="#collections"
              onClick={(e) => handleSectionClick(e, "collections")}
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Collections
            </a>
            <a
              href="#our-story"
              onClick={(e) => handleSectionClick(e, "our-story")}
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Nana&apos;s Story
            </a>
            <a
              href="#heritage"
              onClick={(e) => handleSectionClick(e, "heritage")}
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Craft &amp; Heritage
            </a>
            <a
              href="#bridal-custom"
              onClick={(e) => handleSectionClick(e, "bridal-custom")}
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Bridal &amp; Custom
            </a>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Atelier
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">Jaipur &amp; Jodhpur, Rajasthan</p>
            <p className="font-body text-body-sm text-light-on-surface-variant">Mon–Sun · 11am–7pm</p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <a
            id="footer-whatsapp-cta"
            href={footerWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary"
          >
            <WhatsAppIcon />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Message Studio on WhatsApp
            </span>
          </a>

          <a
            id="footer-instagram-cta"
            href={STUDIO_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-primary text-light-primary bg-light-surface hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            <InstagramIcon />
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Follow {STUDIO_INSTAGRAM_HANDLE}
            </span>
          </a>
        </div>

        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant pt-gutter-sm border-t border-light-outline-variant">
          © 2026 Gomsa Sarees (गोमसा) | Delivered by{" "}
          <span className="text-light-primary font-medium">Design Dynamo ♥</span>
        </p>
      </div>

      {/* Tablet & Desktop Footer */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <img
              src={BRAND_IMAGES.wordmark}
              alt="गोमसा Gomsa Sarees Wordmark"
              className="h-12 w-auto object-contain"
            />
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-xs">
              Handcrafted Diamond Chiffon sarees from Jodhpur &amp; Jaipur, shared directly from our studio to your wardrobe.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Explore
            </h3>
            <a
              href="#collections"
              onClick={(e) => handleSectionClick(e, "collections")}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              Collections
            </a>
            <a
              href="#our-story"
              onClick={(e) => handleSectionClick(e, "our-story")}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              Nana&apos;s Story
            </a>
            <a
              href="#heritage"
              onClick={(e) => handleSectionClick(e, "heritage")}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              Craft &amp; Heritage
            </a>
            <a
              href="#bridal-custom"
              onClick={(e) => handleSectionClick(e, "bridal-custom")}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              Bridal &amp; Custom
            </a>
            <a
              href="#concierge"
              onClick={(e) => handleSectionClick(e, "concierge")}
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
            >
              How Ordering Works
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Atelier &amp; Hours
            </h3>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
              Handcrafted in Jodhpur &amp; Jaipur
              <br />
              Rajasthan, India
            </p>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
              Pan-India Shipping Included · WhatsApp Studio Concierge
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-start gap-gutter-md">
            <h3 data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              WhatsApp Concierge
            </h3>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
              Prefer a private video preview or custom weave inquiry? Message our stylists directly.
            </p>
            <div className="inline-grid grid-cols-1 gap-gutter-sm">
              <a
                href={footerWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-light-primary bg-light-primary text-light-on-primary hover:bg-terracotta hover:border-terracotta transition-colors duration-state-change ease-state-change"
              >
                <WhatsAppIcon />
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  Message Studio
                </span>
              </a>

              <a
                href={STUDIO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-light-primary text-light-primary bg-light-surface hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                <InstagramIcon />
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  {STUDIO_INSTAGRAM_HANDLE}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl mt-10 pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 Gomsa Sarees (गोमसा) | Delivered by{" "}
            <span className="text-light-primary font-medium">Design Dynamo ♥</span>
          </p>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
            Orders &amp; styling handled personally via WhatsApp Concierge.
          </p>
        </div>
      </div>
    </footer>
  );
}
