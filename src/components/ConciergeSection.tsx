export function ConciergeSection() {
  const steps = [
    {
      step: "Step 01",
      mobileTitle: "Pick your saree & add to bag",
      mobileBody: "Select your saree & blouse material and note if you'd like stitching or fall-pico (additional charges apply).",
      desktopTitle: "Pick your saree or share a reference",
      desktopBody:
        "Select any weave from our lookbook or tap WhatsApp to send us a colour palette, occasion, or heirloom reference photo.",
    },
    {
      step: "Step 02",
      mobileTitle: "Send bag on WhatsApp",
      mobileBody: "Tap Place Order on WhatsApp to share your itemized bag for live photos & confirmation.",
      desktopTitle: "Connect on WhatsApp for live photos & confirmation",
      desktopBody:
        "Our studio shares natural-light videos, work close-ups, and shares pricing for optional blouse stitching or fall-pico finishing (additional charges apply).",
    },
    {
      step: "Step 03",
      mobileTitle: "Personal dispatch & delivery",
      mobileBody: "Wrapped in breathable cotton muslin with insured courier tracking shared directly.",
      desktopTitle: "Finalize dispatch & delivery personally",
      desktopBody:
        "Once your saree is finished and wrapped in breathable cotton muslin, we confirm your address and share insured courier tracking.",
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
            <span className="md:hidden">Every drape is reserved and confirmed personally by our studio team.</span>
            <span className="hidden md:inline">
              No automated carts or impersonal checkouts—every drape is reserved and confirmed with you directly by our studio team.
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
