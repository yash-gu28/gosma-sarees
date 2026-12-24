import { BRAND_IMAGES, STUDIO_WHATSAPP_PHONE, buildWhatsAppUrl } from "../data/sarees";
import { WhatsAppIcon } from "./Icons";

export function HeritageSection() {
  const heritageWhatsappHref = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    "Namaste Gomsa Sarees! I would like to inquire about Bridal & Trousseau sarees."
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
              alt="Gomsa Sarees Heritage Emblem"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-primary uppercase tracking-wider">
            Craft &amp; Heritage
          </span>

          <h2
            data-design-text-token="display-md"
            className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance"
          >
            Handcrafted in Jodhpur &amp; Jaipur
            <span className="hidden md:inline">, Made Just for You</span>
          </h2>

          <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-light-on-primary md:max-w-prose text-pretty">
            <span className="md:hidden">
              Because true beauty lies in the details, every Gomsa Diamond Chiffon saree is crafted slowly with personal guidance—live natural-light drape previews, festive edits, and bridal trousseau curation.
            </span>
            <span className="hidden md:inline">
              Because true beauty lies in the details, every Gomsa Diamond Chiffon saree is crafted slowly with personal guidance—whether you&apos;re choosing a festive drape, exploring zardozi and kerdana handwork, or curating a bridal trousseau.
            </span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md w-full md:pt-gutter-xs">
            <div className="p-gutter-md rounded border border-parchment-light/30 bg-terracotta-deep">
              <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-primary mb-1 md:mb-gutter-xs">
                Artisanal Handwork
              </h3>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-primary">
                <span className="md:hidden">
                  Zardozi, kerdana, moti, sequin, mirror work, and Jaipur Lehariya crafted by karigars.
                </span>
                <span className="hidden md:inline">
                  Zardozi, kerdana, moti, sequin, mirror work, and Jaipur Lehariya finished with care by skilled karigars.
                </span>
              </p>
            </div>
            <div className="p-gutter-md rounded border border-parchment-light/30 bg-terracotta-deep">
              <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-primary mb-1 md:mb-gutter-xs">
                Bridal &amp; Trousseau Edits
              </h3>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-primary">
                <span className="md:hidden">
                  Connect on WhatsApp for pricing, natural-light videos, and personal styling.
                </span>
                <span className="hidden md:inline">
                  Connect on WhatsApp for pricing, private video previews in natural light, and custom colour guidance.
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
            <WhatsAppIcon />
            <span data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface">
              Enquire for Bridal &amp; Trousseau
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
