import { BRAND_IMAGES } from "../data/sarees";

export function NanaStorySection() {
  const pillars = [
    {
      icon: "favorite",
      title: "Handcrafted with Love",
      body: "Woven slowly and finished by hand so every motif feels personal.",
    },
    {
      icon: "spa",
      title: "Rooted in Tradition",
      body: "Handcrafted in Jodhpur & Jaipur — shaped by heritage hues and family craft.",
    },
    {
      icon: "auto_awesome",
      title: "Timeless Elegance",
      body: "Made to order to reflect quiet grace and modern elegance for years to come.",
    },
  ];

  return (
    <section
      id="our-story"
      className="py-gutter-xl md:py-section border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Left Poster Visual */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-md overflow-hidden rounded-md border border-light-outline-variant bg-light-surface shadow-md">
            <img
              src={BRAND_IMAGES.nanaStory}
              alt="Nana — The Heart Behind Gomsa: Some legacies are stitched with love, not just thread."
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-primary uppercase tracking-wider"
            >
              The Woman Behind the Weaves
            </span>
            <h2
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"
            >
              Nana — The Heart Behind Gomsa
            </h2>
            <p className="font-headline italic text-headline-sm text-light-primary">
              &ldquo;Some legacies are stitched with love, not just thread.&rdquo;
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm font-body text-body-md md:text-body-lg text-light-on-surface-variant md:max-w-prose text-pretty">
            <p className="text-light-on-surface">
              Nana, lovingly called <strong>Gomsa</strong>, is the inspiration behind our brand. Her
              eye for detail, quiet elegance, and timeless love for handcrafted artistry shape every
              saree we create.
            </p>
            <p>
              From coming all the way from Jodhpur to celebrate our exhibitions in Jaipur to guiding
              the spirit of every collection, her legacy lives in every hue and thread — because true
              beauty lies in the details, woven slowly, made just for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm md:gap-gutter-md w-full pt-gutter-xs">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="p-gutter-md rounded border border-light-outline-variant bg-light-surface flex flex-col gap-1.5"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <p className="font-mono text-mono-sm text-light-primary uppercase tracking-wider">
            Handcrafted in Jodhpur &amp; Jaipur · With Love, Team Gomsa
          </p>
        </div>
      </div>
    </section>
  );
}
