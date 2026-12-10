import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import RiskStrip from "@/components/risk-strip";
import JsonLd from "@/components/json-ld";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const defaultTitle =
  "Mudrovaxis App | AI Trading Platform, Chart Analysis And Automation Tools";

const defaultDescription =
  "Mudrovaxis App (mudrovaxis-app) is an AI trading platform with AI market analysis, AI chart analysis, paper trading, strategy building, risk management, AI trading signals, and strategy backtesting. Test your ideas before you risk real money.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Mudrovaxis App",
  },
  description: defaultDescription,
  keywords: [
    "mudrovaxis-app",
    "AI trading",
    "AI trading platform",
    "AI trading chart analysis",
    "automated trading system",
    "automated trading software",
    "AI trading assistant",
    "paper trading",
    "strategy backtesting",
    "AI trading signals",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: false,
    follow: false,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} bg-ink font-sans text-slate-300 antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <RiskStrip />
        <Footer />
      </body>
    </html>
  );
}
