import Image from "next/image";
import Link from "next/link";
import { legalItems, navItems, site } from "@/lib/site";

const platformLinks = navItems
  .filter((item) => item.href !== "/")
  .flatMap((item) => (item.children ? item.children : [item]));

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2 lg:max-w-sm">
            <Link href="/" className="inline-flex">
              <Image
                src="/logo.webp"
                alt="mudrovaxis-app logo"
                width={234}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{site.tagline}</p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Trading involves risk. Mudrovaxis App provides educational tools, not
              financial advice. AI analysis and signals are never guarantees.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalItems.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-500">
              Contact:{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-brand transition-colors hover:underline"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand}. All rights reserved.
          </p>
          <p className="max-w-md">
            Trading involves risk. Not financial advice. AI tools never guarantee
            profits.
          </p>
        </div>
      </div>
    </footer>
  );
}
