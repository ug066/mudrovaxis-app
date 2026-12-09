import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms And Conditions",
  description:
    "The terms and conditions for using Mudrovaxis App. Covers accounts, acceptable use, no financial advice, AI limitations, and liability.",
  alternates: {
    canonical: "/terms-and-conditions/",
  },
};

const sections = [
  {
    heading: "Acceptance Of Terms",
    body: (
      <p>
        By accessing or using Mudrovaxis App, you agree to these Terms And
        Conditions, our Privacy Policy, and our Risk Disclaimer. If you do not agree
        with any part of them, do not use the Site.
      </p>
    ),
  },
  {
    heading: "Eligibility",
    body: (
      <p>
        You must be at least 18 years old to use the Site. By using it, you confirm
        that you are legally able to enter into these terms and that your use
        complies with the laws of your country.
      </p>
    ),
  },
  {
    heading: "Your Account",
    body: (
      <>
        <p>When you create an account, you agree to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide accurate and current information.</li>
          <li>Keep your login credentials confidential.</li>
          <li>Notify us immediately if you believe your account has been compromised.</li>
          <li>Take responsibility for all activity that happens under your account.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Acceptable Use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Use the Site for any unlawful purpose.</li>
          <li>Attempt to reverse engineer, copy, or resell the Site or its software.</li>
          <li>Scrape, harvest, or mass download content from the Site.</li>
          <li>Interfere with the Site's operation, security, or other users.</li>
          <li>Impersonate others or misrepresent your relationship with us.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "No Financial Or Investment Advice",
    body: (
      <p>
        All content on the Site, including AI analysis, signals, articles, and
        educational material, is provided for educational purposes only. It is not
        financial, investment, legal, or tax advice, and it is not a recommendation
        to buy or sell anything. You are solely responsible for your trading
        decisions and their outcomes. Consult a licensed professional for advice
        about your specific situation.
      </p>
    ),
  },
  {
    heading: "AI Generated Content",
    body: (
      <p>
        Parts of the Site use artificial intelligence. AI output can be incomplete,
        inaccurate, or out of date. Always verify AI generated content before acting
        on it, and never treat it as a substitute for your own judgment or
        professional advice.
      </p>
    ),
  },
  {
    heading: "Paper Trading And Simulations",
    body: (
      <p>
        Virtual funds on the paper trading simulator have no monetary value and
        cannot be withdrawn or converted to real money. Simulated performance does
        not predict live results, because simulations cannot fully capture real
        market costs and conditions.
      </p>
    ),
  },
  {
    heading: "Intellectual Property",
    body: (
      <p>
        The Site and its content, including text, graphics, logos, and software, are
        owned by us or our licensors and are protected by intellectual property
        laws. We grant you a limited, non exclusive, non transferable license to use
        the Site for personal, non commercial purposes only.
      </p>
    ),
  },
  {
    heading: "Third Party Services And Links",
    body: (
      <p>
        The Site may link to third party websites and services. We do not control
        them and are not responsible for their content, terms, or practices. Your use
        of third party services is at your own risk and governed by their terms.
      </p>
    ),
  },
  {
    heading: "Disclaimer Of Warranties",
    body: (
      <p>
        The Site is provided on an as is and as available basis, without warranties
        of any kind, express or implied. We do not warrant that the Site will be
        uninterrupted, error free, accurate, or free of harmful components. Market
        data and analysis may contain errors or delays.
      </p>
    ),
  },
  {
    heading: "Limitation Of Liability",
    body: (
      <p>
        To the maximum extent permitted by law, Mudrovaxis App and its operator will
        not be liable for any indirect, incidental, special, or consequential
        damages, including trading losses, lost profits, or loss of data, arising
        from your use of or inability to use the Site. Trading losses are your
        responsibility as the person making the decisions.
      </p>
    ),
  },
  {
    heading: "Indemnification",
    body: (
      <p>
        You agree to indemnify and hold harmless Mudrovaxis App, its operator, and
        its affiliates from any claims, damages, or costs arising from your use of
        the Site or your violation of these terms.
      </p>
    ),
  },
  {
    heading: "Termination",
    body: (
      <p>
        We may suspend or terminate your access to the Site at any time, with or
        without notice, if you violate these terms or if we stop operating the Site.
        Sections of these terms that should naturally survive termination will do
        so.
      </p>
    ),
  },
  {
    heading: "Changes To These Terms",
    body: (
      <p>
        We may update these terms from time to time. Continued use of the Site after
        changes are posted means you accept the updated terms. Material changes will
        be highlighted on the Site where practical.
      </p>
    ),
  },
  {
    heading: "Governing Law",
    body: (
      <p>
        These terms are governed by the laws of the jurisdiction where the operator
        of the Site is based, without regard to conflict of law principles. Any
        disputes will be resolved in the courts of that jurisdiction.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about these terms? Email us at {site.email} and we will get back
        to you as soon as we can.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms And Conditions"
      updated="December 9, 2026"
      intro={
        <>
          <p>
            These Terms And Conditions govern your use of Mudrovaxis App, including
            the website at {site.url}.
          </p>
          <p>
            Please read them together with our Privacy Policy and Risk Disclaimer,
            which are part of these terms. They are written to be read, not skimmed.
          </p>
        </>
      }
      sections={sections}
    />
  );
}
