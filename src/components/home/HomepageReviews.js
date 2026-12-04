"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import HomeSectionHeading from "./HomeSectionHeading";

const GOOGLE_REVIEWS_URL = "https://share.google/4DeQWAYWxrL9LlXHk";
const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CeGD63pCyi0sEAE/review";

/**
 * The four published quotes, used as the initial render and as a fallback if
 * the live Google feed is unavailable. Keeping them means the section is never
 * blank and never shows a loading state to a visitor.
 */
const FALLBACK_REVIEWS = [
  {
    quote:
      "I had a rejection but she reapplied and got me my visa. She was very well versed and knowledgeable. The best consultant in town.",
    name: "Hayat",
    context: "visa after refusal",
    rating: 5,
  },
  {
    quote:
      "I applied for my PR through Commonwealth Migration Group while living in PEI… they made the entire process very smooth and comfortable.",
    name: "Gurpreet K.",
    context: "PR application, Prince Edward Island",
    rating: 5,
  },
  {
    quote:
      "The service is beyond professional. Their expertise in immigration matters have helped us achieve residential status.",
    name: "Jagjit M.",
    context: "residence status",
    rating: 5,
  },
  {
    quote: "Helped make the documentation error free. Detail oriented.",
    name: "Sai K.",
    context: "Canadian visa",
    rating: 5,
  },
];

/** Google returns full display names; the page convention is first name + initial. */
function shortName(value) {
  const parts = String(value || "Google reviewer").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Google reviewer";
  if (parts.length === 1) return parts[0];
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  return `${first} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

function Stars({ size = 15, className = "", rating = 5 }) {
  const filledCount = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));

  return (
    <span
      className={`cmg-google-stars inline-flex items-center gap-[3px] ${className}`.trim()}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          width={size}
          height={size}
          fill={index < filledCount ? "currentColor" : "none"}
          strokeWidth={index < filledCount ? 0 : 1.5}
        />
      ))}
    </span>
  );
}

function GoogleMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.1 5.1 0 0 1-2.2 3.31v2.77h3.57c2.08-1.91 3.27-4.72 3.27-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.09A7.2 7.2 0 0 1 5.45 12c0-.72.12-1.42.38-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.93l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.13 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.65 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

export default function HomepageReviews() {
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [rating, setRating] = useState(null);
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (!active) return;

        const nextRating = data.rating == null ? null : Number(data.rating);
        const nextCount = data.userRatingCount == null ? null : Number(data.userRatingCount);
        setRating(Number.isFinite(nextRating) ? nextRating : null);
        setCount(Number.isFinite(nextCount) ? nextCount : null);

        if (!Array.isArray(data.reviews) || data.reviews.length === 0) return;

        setReviews(
          data.reviews.slice(0, 4).map((review) => {
            const reviewRating = review.rating == null ? null : Number(review.rating);
            return {
              quote: review.quote,
              name: shortName(review.name),
              context: review.time || "",
              rating: Number.isFinite(reviewRating) ? reviewRating : null,
            };
          })
        );
      })
      .catch(() => {
        // Static quotes stay on screen. A failed feed is invisible to the visitor.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      className="section cmg-google-reviews relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Google Business Profile"
          title="What our clients say on Google"
          lead="Public reviews shared by clients on our Google Business Profile."
          titleId="reviews-title"
        />

        <div className="cmg-google-reviews__summary reveal">
          <div className="cmg-google-reviews__brand">
            <span className="cmg-google-reviews__mark"><GoogleMark size={27} /></span>
            <span className="cmg-google-reviews__brand-copy">
              <strong>Google</strong>
              <span>Business Profile reviews</span>
            </span>
          </div>

          <div className="cmg-google-reviews__rating" aria-live="polite">
            {rating !== null ? (
              <>
                <strong className="cmg-google-reviews__rating-value">{Number(rating).toFixed(1)}</strong>
                <span className="cmg-google-reviews__rating-detail">
                  <Stars size={16} rating={rating} />
                  <span>{count !== null ? `Based on ${Number(count).toLocaleString("en-CA")} reviews` : "Google rating"}</span>
                </span>
              </>
            ) : (
              <span className="cmg-google-reviews__rating-detail cmg-google-reviews__rating-detail--fallback">
                <strong>Client reviews</strong>
                <span>Published publicly on Google</span>
              </span>
            )}
          </div>

          <div className="cmg-google-reviews__actions">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cmg-google-reviews__link cmg-google-reviews__link--primary"
            >
              See all reviews on Google <span aria-hidden="true">↗</span>
            </a>
            <a
              href={GOOGLE_WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cmg-google-reviews__link cmg-google-reviews__link--secondary"
            >
              Write a Google review
            </a>
          </div>
        </div>

        <div className="cmg-review-grid grid grid-cols-2 gap-[18px] max-[880px]:grid-cols-1">
          {reviews.map((review, index) => (
            <blockquote
              key={`${review.name}-${index}`}
              className="cmg-review reveal m-0"
              style={{ "--delay": `${index * 60}ms` }}
            >
              <div className="cmg-review__source-line">
                <span className="cmg-review__source"><GoogleMark size={16} />Google review</span>
                {review.rating !== null && <Stars size={13} rating={review.rating} />}
              </div>
              <p className="cmg-review__quote">{review.quote}</p>
              <footer className="cmg-review__footer">
                <cite className="cmg-review__name">{review.name}</cite>
                {review.context && <span className="cmg-review__context">{review.context}</span>}
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="cmg-google-reviews__note">
          Public Google reviews are shown with the reviewer’s first name and last initial. Immigration
          outcomes vary by case; IRCC makes all decisions.
        </p>
      </div>
    </section>
  );
}
