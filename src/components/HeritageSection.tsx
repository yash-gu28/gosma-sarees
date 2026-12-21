import { BRAND_IMAGES, STUDIO_WHATSAPP_PHONE, buildWhatsAppUrl } from "../data/sarees";
import { WhatsAppIcon } from "./Icons";

export function HeritageSection() {
  const heritageWhatsappHref = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    "Namaste Gomsa Sarees! I would like to inquire about Bridal & Custom Blouse Tailoring."
  );

  return (
    <section
      id="heritage"
      className="bg-terracotta-deep text-light-on-primary py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div
        id="bridal-custom"
        className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center"
      >
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-48 md:w-full md:max-w-sm mx-auto rounded-md overflow-hidden border border-parchment-light/30 md:border-parchment-light/25 bg-terracotta-deep p-2 md:p-gutter-md">
            <img
              src={BRAND_IMAGES.emblem}
              alt="Gomsa Sarees Arched Sewing Machine Emblem"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-primary uppercase tracking-wider">
            Craft &amp; Tailoring Heritage
          </span>

          <h2
            data-design-text-token="display-md"
            className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance"
          >
            Woven on Handlooms, Finished by Hand
            <span className="hidden md:inline"> at Our Studio</span>
          </h2>

          <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-light-on-primary md:max-w-prose text-pretty">
            <span className="md:hidden">
              Our arched sewing machine mark honours generations of master tailors and karigars. Every saree leaves Gomsa with personal guidance—custom blouse stitching, fall-pico finishing, or bridal trousseau curation.
            </span>
            <span className="hidden md:inline">
              Our arched sewing machine mark honours generations of master tailors and karigars. Every saree leaves Gomsa with personal guidance—whether you need a bespoke hand-stitched blouse, traditional fall and pico finishing, or bridal trousseau curation.
            </span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md w-full md:pt-gutter-xs">
            <div className="p-gutter-md rounded border border-parchment-light/30 bg-terracotta-deep">
              <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-primary mb-1 md:mb-gutter-xs">
                Custom Blouse &amp; Fall-Pico
              </h3>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-primary">
                <span className="md:hidden">
                  Share your measurements over WhatsApp for custom blouse stitching and fall-pico finishing (get in touch for additional charges).
                </span>
                <span className="hidden md:inline">
                  Share your measurements or a reference blouse over WhatsApp for made-to-measure blouse stitching and fall-pico finishing — get in touch for additional charges.
                </span>
              </p>
            </div>
            <div className="p-gutter-md rounded border border-parchment-light/30 bg-terracotta-deep">
              <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-primary mb-1 md:mb-gutter-xs">
                Bridal &amp; Trousseau Edits
              </h3>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-primary">
                <span className="md:hidden">
                  Book a studio video call to view natural-light weave sheen and border proportions.
                </span>
                <span className="hidden md:inline">
                  Book a private studio video call to view natural-light weave sheen, border proportions, and custom dyeing options.
                </span>
              </p>
            </div>
          </div>

          <a
            id="heritage-whatsapp-cta"
            href={heritageWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface transition-colors duration-state-change ease-state-change"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-light-primary" />
            <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
              Request Bridal &amp; Custom Tailoring
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
