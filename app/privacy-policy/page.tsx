import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Mudrovaxis App privacy policy. Learn what information we collect, how we use it, and the choices you have over your data.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

const sections = [
  {
    heading: "Information We Collect",
    body: (
      <>
        <p>We collect a small set of information so the Site can work properly:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-white">Account information.</strong>{" "}
            Your name, email address, and any details you provide when you create an
            account or contact us.
          </li>
          <li>
            <strong className="font-semibold text-white">Usage information.</strong>{" "}
            Pages you visit, features you use, and how you interact with the Site.
          </li>
          <li>
            <strong className="font-semibold text-white">Device information.</strong>{" "}
            Browser type, operating system, approximate location, and IP address,
            collected automatically.
          </li>
          <li>
            <strong className="font-semibold text-white">Communication information.</strong>{" "}
            Messages you send us through support channels, including email.
          </li>
        </ul>
        <p>
          We do not ask for payment details or broker credentials on this Site, and
          you should never share your broker login details with any third party.
        </p>
      </>
    ),
  },
  {
    heading: "How We Use Your Information",
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide, operate, and improve the Site and its features.</li>
          <li>Respond to your questions and support requests.</li>
          <li>Send account notices and, with your consent, product updates.</li>
          <li>Protect the Site against misuse, fraud, and abuse.</li>
          <li>Comply with legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Cookies And Similar Technologies",
    body: (
      <>
        <p>
          The Site uses cookies and similar technologies to remember your
          preferences, keep you signed in, and understand how the Site is used.
          Essential cookies are required for the Site to work. Analytics cookies help
          us see which parts of the Site are useful and which are not.
        </p>
        <p>
          You can control cookies through your browser settings. Blocking essential
          cookies may stop parts of the Site from working properly.
        </p>
      </>
    ),
  },
  {
    heading: "How We Share Information",
    body: (
      <>
        <p>We share information only in these limited cases:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-white">Service providers.</strong>{" "}
            Hosting, analytics, and email providers that help us run the Site, bound
            by agreements to protect your data.
          </li>
          <li>
            <strong className="font-semibold text-white">Legal requirements.</strong>{" "}
            Where required by law, regulation, or a valid legal request.
          </li>
          <li>
            <strong className="font-semibold text-white">Business transfers.</strong>{" "}
            If the Site or its operator is sold or merged, user information may
            transfer as part of that transaction.
          </li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    heading: "Data Retention",
    body: (
      <p>
        We keep your information for as long as your account is active and for a
        reasonable period after that, where needed for legal, security, or accounting
        purposes. You can ask us to delete your data at any time using the contact
        details at the bottom of this page.
      </p>
    ),
  },
  {
    heading: "Data Security",
    body: (
      <>
        <p>
          We protect your data with encrypted connections, secure storage, and
          access controls limited to people who need it to run the Site. No method
          of transmission or storage is completely secure, so we cannot guarantee
          absolute security.
        </p>
      </>
    ),
  },
  {
    heading: "Your Rights And Choices",
    body: (
      <>
        <p>Depending on your region, you may have the right to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Access the personal information we hold about you.</li>
          <li>Ask us to correct or update inaccurate information.</li>
          <li>Ask us to delete your information.</li>
          <li>Object to or restrict certain processing.</li>
          <li>Withdraw consent where processing is based on consent.</li>
        </ul>
        <p>
          To exercise any of these rights, email us and we will respond within the
          timeframes required by law.
        </p>
      </>
    ),
  },
  {
    heading: "Children's Privacy",
    body: (
      <p>
        The Site is not intended for anyone under the age of 18, and we do not
        knowingly collect personal information from children. If you believe a child
        has provided us with personal information, contact us and we will delete it.
      </p>
    ),
  },
  {
    heading: "International Data Transfers",
    body: (
      <p>
        The Site may be hosted on servers in countries other than your own. By using
        the Site, you understand that your information may be transferred to and
        processed in those countries, under safeguards appropriate to the applicable
        law.
      </p>
    ),
  },
  {
    heading: "Third Party Links",
    body: (
      <p>
        The Site may link to third party websites and services. This policy does not
        cover them. Read the privacy policies of any service you use outside this
        Site before you share information with them.
      </p>
    ),
  },
  {
    heading: "Changes To This Policy",
    body: (
      <p>
        We may update this policy from time to time. The date at the top of this page
        shows the latest revision. For material changes, we will post a clear notice
        on the Site before the change takes effect.
      </p>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        Questions about this policy or your data? Email us at {site.email} and we
        will get back to you as soon as we can.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 9, 2026"
      intro={
        <>
          <p>
            Mudrovaxis App respects your privacy. This Privacy Policy explains what
            information we collect when you use {site.url}, how we use it, and the
            choices you have.
          </p>
          <p>
            By using the Site, you agree to the practices described here. If you do
            not agree, please stop using the Site.
          </p>
        </>
      }
      sections={sections}
    />
  );
}
