import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <div className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">
          Legal
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-500">Last Updated: {updated}</p>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
          {intro}
        </div>
        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-white">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-slate-300">
                {section.body}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-8">
          <p className="text-sm text-slate-500">
            Questions about this page? Email{" "}
            <Link
              href={`mailto:${site.email}`}
              className="text-brand hover:underline"
            >
              {site.email}
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
