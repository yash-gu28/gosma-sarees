import { BRAND_IMAGES, STUDIO_WHATSAPP_PHONE, buildWhatsAppUrl } from "../data/sarees";
import { WhatsAppIcon } from "./Icons";

export function HeroSection() {
  const heroWhatsappHref = buildWhatsAppUrl(
    STUDIO_WHATSAPP_PHONE,
    "Namaste Gomsa Sarees! I would like to chat with your studio about a saree."
  );

  return (
    <section className="border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl md:py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm md:gap-gutter-md pr-gutter-md rounded-full border border-light-outline-variant bg-light-surface-container-low self-start">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-terracotta-deep shrink-0 flex items-center justify-center p-1.5">
              <img
                src={BRAND_IMAGES.badgeIcon}
                alt="Gomsa Sarees Vintage Sewing Machine Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant">
              Diamond Chiffon &amp; <span className="hidden md:inline">Studio </span>Tailoring
            </span>
          </div>

          <h1
            data-design-text-token="display-lg"
            className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
          >
            Timeless Drapes. Personal Craft.
          </h1>

          <p
            data-design-text-token="body-lg"
            className="font-body text-body-md md:text-body-lg text-light-on-surface-variant md:max-w-prose text-pretty"
          >
            Every Gomsa saree is crafted in fluid Diamond Chiffon with thoughtfully paired blouse fabrics and finished to your measurements. Curate your bag below and send your order directly via WhatsApp for personal styling
            <span className="hidden md:inline">, live drape videos,</span> and confirmation.
          </p>

          <div className="grid grid-cols-2 gap-gutter-sm w-full md:inline-grid md:grid-cols-2 md:w-auto md:gap-gutter-md md:pt-gutter-xs items-stretch">
            <a
              href="#collections"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="h-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 rounded border border-light-primary bg-light-primary text-light-on-primary hover:bg-terracotta hover:border-terracotta transition-colors duration-state-change ease-state-change text-center whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span data-design-text-token="label-lg" className="font-label text-label-lg">
                Explore Sarees
              </span>
            </a>

            <a
              id="hero-whatsapp-cta"
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="h-full inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-lg py-3 rounded border border-light-primary text-light-primary bg-light-surface-container-low hover:bg-light-primary-container transition-colors duration-state-change ease-state-change text-center whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <WhatsAppIcon className="w-6 h-6 shrink-0" />
              <span data-design-text-token="label-md" className="font-label text-label-md md:hidden">
                WhatsApp
              </span>
              <span data-design-text-token="label-lg" className="hidden md:inline font-label text-label-lg">
                Chat on WhatsApp
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-none shadow-md">
            <img
              src={BRAND_IMAGES.heroEditorial}
              alt="Three women draped in Gomsa Diamond Chiffon sarees in ivory white, royal blue, and shaded peacock blue inside a sunlit heritage arch"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
