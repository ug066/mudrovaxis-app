import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  Blocks,
  CandlestickChart,
  FlaskConical,
  Gauge,
  History,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import PageHero from "@/components/page-hero";
import SectionHeading from "@/components/section-heading";
import FaqAccordion from "@/components/faq-accordion";
import CtaSection from "@/components/cta-section";
import ExploreMore from "@/components/explore-more";
import JsonLd from "@/components/json-ld";
import { PageBody, ProseBlock, StepGrid, BenefitGrid, CheckList } from "@/components/blocks";
import { faqSchema, type Faq } from "@/lib/faq-schema";
import { riskNote } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Trading Platform",
  description:
    "Mudrovaxis App is an AI trading platform with market analysis, chart analysis, paper trading, strategy building, risk tools, signals, and backtesting. All in one workspace.",
  alternates: {
    canonical: "/ai-trading-platform/",
  },
};

const steps = [
  {
    title: "Set Up Your Workspace",
    text: "Pick the markets you follow. Your dashboard organizes around what you trade.",
  },
  {
    title: "Run Your Daily Analysis",
    text: "The AI builds your market briefing, reads your charts, and flags setups that match your rules.",
  },
  {
    title: "Test Before You Commit",
    text: "Paper trade the idea or backtest it against history. See how it behaves before real money is involved.",
  },
  {
    title: "Trade Your Plan",
    text: "Apply your risk rules and take only the trades you understand. You stay in control.",
  },
];

const tools = [
  {
    icon: Activity,
    title: "AI Market Analysis",
    text: "Daily market context in plain language, so you know the bigger picture before you open a chart.",
  },
  {
    icon: CandlestickChart,
    title: "AI Chart Analysis",
    text: "Levels, trends, and patterns explained so you can follow the logic behind every read.",
  },
  {
    icon: FlaskConical,
    title: "Paper Trading Simulator",
    text: "Virtual funds, real market conditions, and stats that show how your decisions perform.",
  },
  {
    icon: Blocks,
    title: "Strategy Builder",
    text: "Turn your ideas into clear rules for entries, exits, and position sizes.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Management",
    text: "Know what you are risking before every trade, and keep losses inside limits you set.",
  },
  {
    icon: Zap,
    title: "AI Trading Signals",
    text: "Setups that match your rules, flagged with the reasons and the risks attached.",
  },
  {
    icon: History,
    title: "Backtesting Of Strategies",
    text: "Test your rules on history and see the weak spots before they cost you money.",
  },
];

const audience = [
  {
    title: "Beginners",
    text: "Learn by doing with virtual funds and plain language explanations. No prior experience required.",
  },
  {
    title: "Part Time Traders",
    text: "Get the research done in minutes, then get back to your day. The AI handles the heavy reading.",
  },
  {
    title: "Experienced Traders",
    text: "Replace tab juggling with one workspace and a fast second opinion that never gets tired.",
  },
];

const whyBlocks = [
  {
    icon: Gauge,
    title: "Everything In One Place",
    text: "Analysis, charting, testing, signals, and risk tools share one dashboard. No more five tabs and a notebook.",
  },
  {
    icon: FlaskConical,
    title: "Built For Learning First",
    text: "Paper trading and backtesting come before real money, not after. Make your early mistakes with virtual funds.",
  },
  {
    icon: Sparkles,
    title: "Plain Language, Always",
    text: "Every analysis tells you what it sees and why it matters. If you do not understand it, it is not doing its job.",
  },
  {
    icon: ShieldCheck,
    title: "Honest About Risk",
    text: "No profit promises, no autopilot hype. Every signal carries a risk note, and so does every plan you build.",
  },
];

const faqs: Faq[] = [
  {
    q: "Is Mudrovaxis App A Broker?",
    a: "No. Mudrovaxis App is a research and practice platform. Real trades happen through the broker you choose.",
  },
  {
    q: "Can I Use It Alongside My Current Broker?",
    a: "Yes. Many traders use Mudrovaxis App for analysis and paper trading while placing real orders through their existing broker.",
  },
  {
    q: "Do I Need To Download Anything?",
    a: "No. It runs in your browser on desktop and mobile. You sign up and start right away.",
  },
  {
    q: "What Makes It Different From Other Platforms?",
    a: "Three things: everything lives in one workspace, every explanation is in plain language, and the platform never pretends AI can predict markets.",
  },
];

export default function AiTradingPlatformPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="All In One Workspace"
        title="AI Trading Platform"
        intro="An AI trading platform should make your research faster and your decisions clearer. Mudrovaxis App puts market analysis, chart reading, strategy testing, and risk planning in one workspace, built for learning first."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="Explore The Features"
        secondaryHref="#tools"
      />

      <PageBody>
        <ProseBlock heading="What Is An AI Trading Platform?">
          <p>
            An AI trading platform combines market data, analysis tools, and AI powered
            explanations in one place. Instead of juggling a charting app, a news feed,
            a backtester, and a notebook, you work from one clean dashboard.
          </p>
          <p>
            Mudrovaxis App focuses on the part most platforms skip: helping you
            understand what the analysis means. Every feature explains its output in
            plain language, and every feature connects to paper trading so you can
            test ideas safely.
          </p>
          <p>
            It is not a broker and it does not trade your money. It is your research
            desk.
          </p>
        </ProseBlock>

        <section id="tools" className="scroll-mt-24">
          <SectionHeading
            center
            eyebrow="The Tools"
            title="What You Get On The Platform"
            sub="Seven tools, one dashboard. Each one answers a question you will actually ask while trading."
          />
          <div className="mt-10">
            <BenefitGrid items={tools} />
          </div>
          <p className="mt-6 text-center text-sm text-slate-400">
            Want the full feature breakdown?{" "}
            <Link href="/#features" className="font-semibold text-brand hover:underline">
              See every tool on the home page
            </Link>
            .
          </p>
        </section>

        <section>
          <SectionHeading
            center
            eyebrow="How It Works"
            title="How The Platform Works"
            sub="A simple loop: analyze, test, decide. Nothing happens without your go ahead."
          />
          <div className="mt-10">
            <StepGrid steps={steps} />
          </div>
        </section>

        <ProseBlock heading="Who It Is For">
          <CheckList items={audience} />
        </ProseBlock>

        <section>
          <SectionHeading
            center
            eyebrow="The Difference"
            title="Why Mudrovaxis App Instead Of Another Platform"
            sub="Four reasons, and none of them are buzzwords."
          />
          <div className="mt-10">
            <BenefitGrid items={whyBlocks} />
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 rounded-2xl border border-line bg-card/40 p-6 sm:p-10">
          <SectionHeading center eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-8">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <p className="text-center text-xs leading-relaxed text-slate-500">{riskNote}</p>
      </PageBody>

      <CtaSection
        title="See The Whole Platform"
        text="Create your account and spend five minutes with the dashboard. If the plain language explanations do not click, you have lost nothing but time."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="Explore Chart Analysis"
        secondaryHref="/ai-trading-chart-analysis/"
      />

      <ExploreMore current="/ai-trading-platform/" />
    </>
  );
}
