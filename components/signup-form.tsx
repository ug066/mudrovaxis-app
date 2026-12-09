"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

const interests = [
  "Paper Trading",
  "AI Chart Analysis",
  "Strategy Backtesting",
  "AI Trading Signals",
  "Just Exploring",
];

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(interests[0]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(
      `Account request: ${name.trim() || "New trader"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim() || "Not provided"}\nEmail: ${email.trim()}\nInterested in: ${interest}\n\nPlease set up my mudrovaxis-app account.`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-lg">
        <div className="rounded-[1.25rem] border border-line bg-card p-6 sm:p-10">
          <h1 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Create Your Free Account
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-slate-400">
            Tell us who you are, and we will set up your dashboard. No credit card,
            no downloads, no real money required to practice.
          </p>

          {sent ? (
            <div className="mt-8 rounded-[1.25rem] border border-brand/30 bg-brand/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-brand" />
              <h2 className="mt-3 font-display text-lg font-semibold text-white">
                Your Email App Should Have Opened
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Send the message and we will get your account ready. If nothing
                opened, email us directly at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-brand hover:underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="signup-name" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="How should we address you?"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label htmlFor="signup-interest" className="mb-1.5 block text-sm font-medium text-slate-300">
                  What Do You Want To Try First?
                </label>
                <select
                  id="signup-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  {interests.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {error ? (
                <p className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
                  {error}
                </p>
              ) : null}

              <button type="submit" className="btn-primary w-full">
                <Mail className="h-4 w-4" />
                Send My Account Request
              </button>
            </form>
          )}

          <ul className="mt-8 space-y-2 border-t border-line pt-6 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand" /> Virtual funds
              only. We never ask for your trading capital.
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand" /> No credit card
              required at signup.
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand" /> Your data stays
              private. Read our{" "}
              <Link
                href="/privacy-policy/"
                className="font-semibold text-brand hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </li>
          </ul>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">
          Trading involves risk. AI analysis and signals are educational tools, not
          financial advice or guaranteed predictions.
        </p>
      </div>
    </div>
  );
}
