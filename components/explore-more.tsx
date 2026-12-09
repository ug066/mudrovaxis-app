import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toolPages } from "@/lib/site";

export default function ExploreMore({ current }: { current: string }) {
  const others = toolPages.filter((page) => page.href !== current);

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Explore More Tools
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-400">
          Every page below covers one part of the platform in detail. Start wherever
          your biggest question lives.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group flex flex-col rounded-[1.25rem] border border-line bg-card p-5 transition-colors hover:border-brand/50"
            >
              <span className="font-display text-sm font-semibold text-white group-hover:text-brand">
                {page.label}
              </span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {page.blurb}
              </span>
              <span className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-brand">
                Read more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
