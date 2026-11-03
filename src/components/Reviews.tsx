import type { CSSProperties } from "react";
import { googleProfile, reviews, reviewsSection } from "@/content/reviews";
import { Rich } from "./Rich";

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className={i < Math.round(value) ? "is-on" : ""}>
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
        </svg>
      ))}
    </span>
  );
}

const reveal = (d: number) => ({ "data-reveal": "", style: { "--d": d } as CSSProperties });

/** Avaliações reais do Perfil da Empresa no Google (texto original, com origem). */
export function Reviews() {
  const ratingLabel = googleProfile.rating.toFixed(1).replace(".", ",");

  return (
    <section id="avaliacoes" className="section reviews" aria-labelledby="reviews-title">
      <div className="container reviews__head">
        <h2 id="reviews-title" className="h2" {...reveal(0)}>
          <Rich text={reviewsSection.title} />
        </h2>
        <div className="reviews__score" {...reveal(1)}>
          <span className="reviews__rating">{ratingLabel}</span>
          <span className="reviews__meta">
            <Stars value={googleProfile.rating} size={18} />
            <span>{reviewsSection.totalLabel(googleProfile.total)}</span>
          </span>
        </div>
      </div>

      <div className="container">
        <ul className="reviews__list">
          {reviews.map((r, i) => (
            <li key={r.name} className="review" {...reveal(i % 3)}>
              <Stars value={r.rating} />
              <blockquote className="review__text">
                {r.text.split("\n").map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </blockquote>
              <p className="review__author">
                <span className="review__avatar" aria-hidden="true">
                  {r.name.trim().charAt(0)}
                </span>
                <span>
                  <strong>{r.name}</strong>
                  <span className="review__source">{reviewsSection.source}</span>
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="reviews__cta" {...reveal(0)}>
          <a className="link-underline" href={googleProfile.url} target="_blank" rel="noopener noreferrer">
            {reviewsSection.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
