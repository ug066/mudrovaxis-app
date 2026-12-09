export default function SectionHeading({
  eyebrow,
  title,
  sub,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-28 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      {eyebrow ? (
        <p className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {sub ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400">{sub}</p>
      ) : null}
    </div>
  );
}
