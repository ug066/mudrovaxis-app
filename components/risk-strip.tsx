import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function RiskStrip() {
  return (
    <div className="border-y border-line bg-surface/60">
      <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <p className="text-xs leading-relaxed text-slate-400">
          Trading involves risk. Mudrovaxis App provides educational tools, not
          financial advice. AI analysis and signals are never guarantees.{" "}
          <Link
            href="/risk-disclaimer/"
            className="font-medium text-brand hover:underline"
          >
            Read the full risk disclaimer
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
