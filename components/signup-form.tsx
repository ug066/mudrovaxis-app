"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import "intl-tel-input/styles";

const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";
const OFFER_NAME = "mudrovaxis-app-site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SignupForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  // Phone is uncontrolled: intl-tel-input owns the input value, so React
  // re-renders (e.g. toggling the consent checkbox) never clear it.
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const phoneInputRef = useRef<HTMLInputElement>(null);
  // intl-tel-input instance (typed loosely: the library ships a large ISO2 union).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const itiRef = useRef<any>(null);

  // Worldwide dial codes: flags + country dropdown, the visitor's country
  // preselected from their IP (same setup as the other sites' forms).
  useEffect(() => {
    if (!phoneInputRef.current) return;
    let cancelled = false;

    import("intl-tel-input/intlTelInputWithUtils").then(({ default: intlTelInput }) => {
      if (cancelled || !phoneInputRef.current) return;
      itiRef.current = intlTelInput(phoneInputRef.current, {
        initialCountry: "us",
        separateDialCode: true,
      });

      const lookups = [
        fetch("https://ipwho.is/")
          .then((r) => r.json())
          .then((d) => (d.success === false ? null : d.country_code)),
        fetch("https://ipapi.co/json/")
          .then((r) => r.json())
          .then((d) => d.country_code),
      ];
      Promise.any(lookups)
        .then((country) => {
          const iso2 = typeof country === "string" ? country.toLowerCase() : "";
          if (!cancelled && iso2 && iso2 !== "us" && itiRef.current) {
            itiRef.current.setSelectedCountry(iso2);
          }
        })
        .catch(() => {
          /* keep the US default */
        });
    });

    return () => {
      cancelled = true;
      if (itiRef.current) {
        itiRef.current = null;
      }
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter your first and last name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    const rawPhone = phoneInputRef.current?.value || "";
    const phoneDigits = rawPhone.replace(/\D/g, "");
    if (phoneDigits.length < 6 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Privacy Policy and Terms & Conditions first.");
      return;
    }
    setError("");
    setStatus("loading");

    // E.164 international number from intl-tel-input, raw value as fallback.
    let phoneValue = rawPhone.trim();
    try {
      if (itiRef.current && itiRef.current.isValidNumber()) {
        phoneValue = itiRef.current.getNumber() || phoneValue;
      }
    } catch {
      /* keep the raw value */
    }

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phoneValue,
      offerName: OFFER_NAME,
      offerWebsite: window.location.href,
      custom1: window.location.origin + "/",
      custom2: window.location.href,
      custom3: "a",
    };

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (data && data.status === "error") {
        setStatus("error");
        setError(data.message || "Something went wrong. Please try again.");
        return;
      }
      if (res.ok) {
        setStatus("success");
        return;
      }
      setStatus("error");
      setError("Something went wrong. Please try again in a moment.");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again in a moment.");
    }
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

          {status === "success" ? (
            <div className="mt-8 rounded-[1.25rem] border border-brand/30 bg-brand/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-brand" />
              <h2 className="mt-3 font-display text-lg font-semibold text-white">
                Thank You! Your Registration Has Been Received
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Our team will contact you shortly to set up your account.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="signup-first" className="mb-1.5 block text-sm font-medium text-slate-300">
                    First Name
                  </label>
                  <input
                    id="signup-first"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    autoComplete="given-name"
                    className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
                <div>
                  <label htmlFor="signup-last" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Last Name
                  </label>
                  <input
                    id="signup-last"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    autoComplete="family-name"
                    className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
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
                  autoComplete="email"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label htmlFor="signup-phone" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Phone Number
                </label>
                <input
                  ref={phoneInputRef}
                  id="signup-phone"
                  type="tel"
                  required
                  placeholder="+1 234 567 890"
                  autoComplete="tel"
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-line bg-surface accent-brand"
                />
                <span>
                  I have read and agree to the{" "}
                  <Link href="/privacy-policy/" className="font-semibold text-brand hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms-and-conditions/" className="font-semibold text-brand hover:underline">
                    Terms &amp; Conditions
                  </Link>
                  .
                </span>
              </label>

              {error ? (
                <p className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
                  {error}
                </p>
              ) : null}

              <button type="submit" disabled={status === "loading" || !agreed} className="btn-primary w-full disabled:cursor-wait disabled:opacity-60">
                {status === "loading" ? "Sending..." : "Create My Free Account"}
              </button>

              <p className="text-center text-xs leading-relaxed text-slate-500">
                Trading involves risk. You can lose some or all of the money you put
                in. Only trade with money you can afford to lose.
              </p>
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
