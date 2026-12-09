import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

export function ProseBlock({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl">
      <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-300">
        {children}
      </div>
    </section>
  );
}

export function CheckList({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.title} className="flex gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
          <span className="text-sm leading-relaxed text-slate-300">
            <strong className="font-semibold text-white">{item.title}</strong>{" "}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function StepGrid({
  steps,
  cols = 4,
}: {
  steps: { title: string; text: string }[];
  cols?: 3 | 4;
}) {
  return (
    <ol
      className={`grid gap-5 sm:grid-cols-2 ${
        cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
      }`}
    >
      {steps.map((step, i) => (
        <li key={step.title} className="rounded-[1.25rem] border border-line bg-card p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/15 font-display text-lg font-bold text-brand">
            {i + 1}
          </span>
          <h3 className="mt-4 font-display text-base font-semibold text-white">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function BenefitGrid({
  items,
}: {
  items: { icon: LucideIcon; title: string; text: string }[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="rounded-[1.25rem] border border-line bg-card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-base font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export function PageBody({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
