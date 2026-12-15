import { COMMUNITY_GALLERY } from "../data/sarees";

export function CommunityGallerySection() {
  return (
    <section id="community" className="py-gutter-xl md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
              photo_camera
            </span>
            <h2
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Draped by You{" "}
              <span className="font-mono text-mono-sm text-light-primary align-middle">#gomsasarees</span>
            </h2>
          </div>

          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
            Tag @gomsasarees to be featured in our lookbook
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm md:gap-gutter-md">
          {COMMUNITY_GALLERY.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[3/4] overflow-hidden rounded border border-light-outline-variant bg-light-surface-container"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-gutter-xs bg-espresso/70 text-light-on-primary font-label text-label-sm opacity-0 group-hover:opacity-100 transition-opacity duration-state-change">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
