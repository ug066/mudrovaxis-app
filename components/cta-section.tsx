import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection({
  title,
  text,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[1.25rem] border border-line bg-card px-6 py-14 text-center sm:px-12">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {text}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {secondaryLabel && secondaryHref ? (
            <Link href={secondaryHref} className="btn-ghost">
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          Trading involves risk. AI tools do not guarantee profits. Never trade money
          you cannot afford to lose.
        </p>
      </div>
    </section>
  );
}
