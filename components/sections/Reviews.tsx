import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { reviews } from "@/lib/content";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Оценка ${rating} из 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? "text-clay-500" : "text-sand-300"}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <Section
      id="reviews"
      eyebrow="Отзывы"
      title="Что говорят заказчики"
      subtitle="Отзывы вымышленные и приведены для демонстрации."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {reviews.map((review) => (
          <figure
            key={review.author}
            className="flex flex-col rounded-2xl border border-sand-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <Stars rating={review.rating} />
              <Badge>демо</Badge>
            </div>
            <blockquote className="mt-4 grow text-ink">«{review.text}»</blockquote>
            <figcaption className="mt-5 border-t border-sand-200 pt-4">
              <span className="font-display font-bold text-ink">{review.author}</span>
              <span className="ml-2 text-sm text-ink-muted">{review.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
