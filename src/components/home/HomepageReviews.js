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
  },
  {
    quote:
      "I applied for my PR through Commonwealth Migration Group while living in PEI… they made the entire process very smooth and comfortable.",
    name: "Gurpreet K.",
    context: "PR application, Prince Edward Island",
  },
  {
    quote:
      "The service is beyond professional. Their expertise in immigration matters have helped us achieve residential status.",
    name: "Jagjit M.",
    context: "residence status",
  },
  {
    quote: "Helped make the documentation error free. Detail oriented.",
    name: "Sai Kiran",
    context: "Canadian visa",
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

function Stars({ size = 15, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-[3px] ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} width={size} height={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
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
        if (!active || !Array.isArray(data.reviews) || data.reviews.length === 0) return;
        setReviews(
          data.reviews.slice(0, 4).map((review) => ({
            quote: review.quote,
            name: shortName(review.name),
            context: review.time || "Google review",
          }))
        );
        setRating(data.rating ?? null);
        setCount(data.userRatingCount ?? null);
      })
      .catch(() => {
        // Static quotes stay on screen. A failed feed is invisible to the visitor.
      });
    return () => {
      active = false;
    };
  }, []);

  const ratingLabel =
    rating !== null && count !== null
      ? `${Number(rating).toFixed(1)} rated on Google · ${count} reviews`
      : "5-star rated on Google";

  return (
    <section
      className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Client outcomes"
          title="What our clients say"
          lead="Reviews published on our Google Business Profile, shown with the first name and initial the reviewer used."
        />

        <div className="cmg-rating-strip reveal mb-9 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] px-6 py-[18px] shadow-[var(--shadow-soft)] max-[620px]:px-5">
          <span className="cmg-rating-strip__stars inline-flex items-center gap-3 text-[var(--primary)]">
            <Stars size={17} />
            <strong className="text-[13px] font-extrabold uppercase tracking-[.13em] !text-[var(--ink)]">
              {ratingLabel}
            </strong>
          </span>
          <span className="h-5 w-px bg-[var(--border)] max-[620px]:hidden" aria-hidden="true" />
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cmg-inline-link text-[13px] font-extrabold"
          >
            <span>Read all reviews</span>
          </a>
          <a
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cmg-inline-link cmg-inline-link--muted text-[13px] font-extrabold"
          >
            <span>Write a review</span>
          </a>
        </div>

        <div className="cmg-review-grid grid grid-cols-2 gap-[18px] max-[880px]:grid-cols-1">
          {reviews.map((review, index) => (
            <blockquote
              key={`${review.name}-${index}`}
              className="cmg-review reveal m-0"
              style={{ "--delay": `${index * 60}ms` }}
            >
              <Stars size={13} className="cmg-review__stars text-[var(--primary)]" />
              <p className="cmg-review__quote">{review.quote}</p>
              <footer className="cmg-review__footer">
                <cite className="cmg-review__name">{review.name}</cite>
                <span className="cmg-review__context">{review.context}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="!mt-6 !mb-0 !max-w-[820px] !text-[12px] !leading-[1.6] !text-[var(--muted)]">
          Quotes are from public Google reviews, shown with first name and initial. Results depend on each
          case; IRCC makes all decisions.
        </p>
      </div>
    </section>
  );
}
