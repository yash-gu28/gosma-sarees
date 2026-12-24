export function ConciergeSection() {
  const steps = [
    {
      step: "Step 01",
      mobileTitle: "Pick your saree",
      mobileBody: "Browse our Diamond Chiffon collections and tap Buy on WhatsApp on any drape you love.",
      desktopTitle: "Pick your saree or share a reference",
      desktopBody:
        "Browse our Diamond Chiffon collections and tap Buy on WhatsApp on any saree, or share an occasion or colour palette with us.",
    },
    {
      step: "Step 02",
      mobileTitle: "Connect on WhatsApp for pricing & videos",
      mobileBody: "Our studio shares pricing, live natural-light drape videos, and details personally.",
      desktopTitle: "Connect on WhatsApp for pricing & live previews",
      desktopBody:
        "Our studio shares pricing, natural-light drape videos, and handwork close-ups with you live on WhatsApp.",
    },
    {
      step: "Step 03",
      mobileTitle: "Personal Pan-India dispatch",
      mobileBody: "Shipping included Pan India with courier tracking shared directly on WhatsApp.",
      desktopTitle: "Finalize dispatch & delivery personally",
      desktopBody:
        "Once confirmed on WhatsApp, we wrap your saree carefully and share tracking with Pan-India shipping included.",
    },
  ];

  return (
    <section id="concierge" className="py-gutter-xl md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="md:max-w-2xl flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <span data-design-text-token="label-md" className="font-label text-label-md text-light-primary uppercase tracking-wider">
            Personal Concierge
          </span>
          <h2
            data-design-text-token="display-md"
            className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
          >
            <span className="hidden md:inline">How </span>WhatsApp Ordering
            <span className="hidden md:inline"> Works</span>
          </h2>
          <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            <span className="md:hidden">Every saree inquiry and order is handled personally by our studio team.</span>
            <span className="hidden md:inline">
              No automated carts or impersonal checkouts—connect with us directly on WhatsApp for pricing, videos, and ordering.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {steps.map((item) => (
            <article
              key={item.step}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full flex flex-col gap-gutter-xs md:gap-gutter-md p-gutter-md md:p-gutter-lg rounded border border-light-outline-variant bg-light-surface-container-low"
            >
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-light-primary">
                {item.step}
              </span>
              <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">
                <span className="md:hidden">{item.mobileTitle}</span>
                <span className="hidden md:inline">{item.desktopTitle}</span>
              </h3>
              <p data-design-text-token="body-md" className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                <span className="md:hidden">{item.mobileBody}</span>
                <span className="hidden md:inline">{item.desktopBody}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
