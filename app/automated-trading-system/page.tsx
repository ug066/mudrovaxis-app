import type { Metadata } from "next";
import { AlertTriangle, History, RefreshCw, Settings2 } from "lucide-react";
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
  title: "Automated Trading System",
  description:
    "How automated trading systems work, what makes a good one, and how to backtest your rules before you trust them. Mudrovaxis App helps you design and test automation.",
  alternates: {
    canonical: "/automated-trading-system/",
  },
};

const parts = [
  {
    title: "Entry Rules",
    text: "The exact conditions that open a trade, like a price level, a pattern, or a signal.",
  },
  {
    title: "Exit Rules",
    text: "When to take profit and when to cut a loss. Exits decide most of your results.",
  },
  {
    title: "Position Sizing",
    text: "How much capital goes into each trade. This keeps one bad trade from ending your account.",
  },
  {
    title: "Risk Limits",
    text: "Daily loss caps and exposure limits that stop the system before it spirals.",
  },
];

const steps = [
  {
    title: "Define The Rules",
    text: "Write down entries, exits, and sizing in plain language first. If you cannot explain it, you cannot automate it.",
  },
  {
    title: "Backtest The Rules",
    text: "Run them against historical data. See the win rate, the drawdowns, and how the rules handled rough markets.",
  },
  {
    title: "Paper Test",
    text: "Let the rules run on virtual funds in current market conditions. Catch problems history did not show.",
  },
  {
    title: "Monitor Always",
    text: "No system is set and forget. Watch it, review it, and turn it off when it stops behaving.",
  },
];

const risks = [
  {
    icon: AlertTriangle,
    title: "Over Optimization",
    text: "Tuning rules until they fit the past perfectly usually makes them fail faster in the future.",
  },
  {
    icon: Settings2,
    title: "Technical Failures",
    text: "Software crashes, connections drop, and orders can misbehave. Systems need supervision.",
  },
  {
    icon: RefreshCw,
    title: "Markets Change",
    text: "A system built for last year's market may be useless in this one. Review it regularly.",
  },
  {
    icon: History,
    title: "Past Results Prove Nothing",
    text: "A strong backtest is a starting point, not a promise. Historical performance does not guarantee future results.",
  },
];

const faqs: Faq[] = [
  {
    q: "Can I Run Automated Trading Directly On Mudrovaxis App?",
    a: "Mudrovaxis App is built for designing, backtesting, and paper testing automation rules. Live automated order execution requires a broker or platform that supports it. Check what your broker offers.",
  },
  {
    q: "Do Automated Systems Guarantee Profit?",
    a: "No. No system does. Anyone who promises otherwise is selling something you should avoid.",
  },
  {
    q: "What Is The Biggest Mistake People Make With Automation?",
    a: "Trusting a backtest without paper testing first. History is not a promise, and small mistakes in data or rules can hide in backtests.",
  },
  {
    q: "Is Automation Safer Than Manual Trading?",
    a: "It removes emotional mistakes, but it adds technical risk like software failures and bad rules. Both need risk management, and both can lose money.",
  },
];

export default function AutomatedTradingSystemPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Automation, Done Carefully"
        title="Automated Trading System"
        intro="An automated trading system follows rules instead of moods. The hard part is building rules that survive real markets. Mudrovaxis App helps you design those rules and test them before you trust them with anything."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See How Automation Works"
        secondaryHref="#how-automation-works"
      />

      <PageBody>
        <ProseBlock heading="What Is An Automated Trading System?">
          <p>
            An automated trading system is a set of rules that a computer follows to
            open and close trades. The rules decide when to enter, when to exit, and
            how much to risk. The computer executes them without hesitation.
          </p>
          <p>
            That sounds powerful, and it is. But a system is only as good as its
            rules, and most rules that look great on paper fall apart in real
            markets. That is why testing comes first.
          </p>
          <p>
            <strong className="font-semibold text-white">
              Every system needs four parts:
            </strong>
          </p>
          <CheckList items={parts} />
        </ProseBlock>

        <section id="how-automation-works" className="scroll-mt-24">
          <SectionHeading
            center
            eyebrow="How It Works"
            title="How Automation Works In Practice"
            sub="The boring version, which is the version that survives. Hype skips steps. You should not."
          />
          <div className="mt-10">
            <StepGrid steps={steps} />
          </div>
        </section>

        <ProseBlock heading="Where Mudrovaxis App Fits">
          <p>
            Mudrovaxis App is built for the testing part of automation. The Strategy
            Builder turns your ideas into clear rules, the backtester shows how those
            rules performed in the past, and the paper trading simulator lets them
            run against current market conditions without real money.
          </p>
          <p>
            Executing live automated orders requires a broker or trading platform
            that supports order automation. Mudrovaxis App focuses on helping you
            design rules worth automating and protecting your capital while you
            learn.
          </p>
        </ProseBlock>

        <section>
          <SectionHeading
            center
            eyebrow="The Fine Print"
            title="The Risks Nobody Puts In Ads"
            sub="Read this before you trust any system, including your own."
          />
          <div className="mt-10">
            <BenefitGrid items={risks} />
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
        title="Test Your Rules Before You Trust Them"
        text="Build your automation rules, backtest them on history, and paper test them in current markets. Only then decide if they deserve real money."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="Explore Automated Trading Software"
        secondaryHref="/automated-trading-software/"
      />

      <ExploreMore current="/automated-trading-system/" />
    </>
  );
}
