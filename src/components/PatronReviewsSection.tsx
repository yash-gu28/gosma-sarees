import { useState } from "react";
import { PATRON_REVIEWS } from "../data/sarees";

export function PatronReviewsSection() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(PATRON_REVIEWS.length / pageSize);

  const visibleReviews = PATRON_REVIEWS.slice(page * pageSize, page * pageSize + pageSize);

  const handlePrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setPage((prev) => (prev + 1) % totalPages);

  return (
    <section id="patrons" className="py-gutter-xl md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-light-primary uppercase tracking-wider"
            >
              Patron Stories
            </span>
            <h2
              data-design-text-token="display-md"
              className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface"
            >
              Words from Our Patrons
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-0.5">
              <div className="inline-flex items-center text-light-primary" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                4.9 out of 5 stars across 140+ verified studio orders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous patron reviews"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next patron reviews"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded border border-light-outline-variant bg-light-surface-container-low"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="inline-flex items-center text-light-primary" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined text-body-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <blockquote
                  data-design-text-token="body-md"
                  className="font-body text-body-sm md:text-body-md text-light-on-surface text-pretty"
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <div>
                  <p data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">
                    {review.patronName}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{review.sareeName}</p>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-light-primary">
                  {review.city}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
