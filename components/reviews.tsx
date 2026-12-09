import { Star } from "lucide-react";

const reviews = [
  {
    quote:
      "The chart analysis is the part I use every day. It reads the levels and explains them in plain language, so I finally understand why price reacts where it does.",
    name: "Daniel R.",
    role: "Day Trader",
  },
  {
    quote:
      "I backtested a strategy I was sure about and watched it fall apart on historical data. That one exercise saved me from a costly mistake.",
    name: "Priya S.",
    role: "Swing Trader",
  },
  {
    quote:
      "I am new to all of this. Paper trading let me make my first hundred mistakes with virtual money. Now I trade small, with a plan, and I actually stick to it.",
    name: "Marcus T.",
    role: "Beginner Trader",
  },
];

export default function Reviews() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((review) => (
        <figure
          key={review.name}
          className="flex flex-col rounded-[1.25rem] border border-line bg-card p-6"
        >
          <div className="flex gap-1 text-gold" aria-label="Rated 5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
            “{review.quote}”
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 text-sm font-bold text-brand">
              {review.name.charAt(0)}
            </span>
            <span>
              <span className="block text-sm font-semibold text-white">
                {review.name}
              </span>
              <span className="block text-xs text-slate-500">{review.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
