import type { Metadata } from "next";
import SignupForm from "@/components/signup-form";

export const metadata: Metadata = {
  title: "Create Your Free Account",
  description:
    "Create your free Mudrovaxis App account. Start paper trading, AI chart analysis, and strategy backtesting with virtual funds.",
  alternates: {
    canonical: "/signup/",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return <SignupForm />;
}
