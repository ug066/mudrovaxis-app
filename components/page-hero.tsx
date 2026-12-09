import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  intro,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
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
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" /> Virtual funds to practice
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" /> Plain language explanations
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" /> No profit promises
            </li>
          </ul>
        </div>
        <div className="relative">
          <Image
            src="/mockups/desktop-home-v2.webp"
            alt="Trader reviews on the Mudrovaxis App website shown in a desktop browser"
            width={720}
            height={490}
            className="rounded-xl border border-line"
          />
        </div>
      </div>
    </section>
  );
}
