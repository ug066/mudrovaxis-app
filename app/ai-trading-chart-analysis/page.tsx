import type { Metadata } from "next";
import { BookOpen, Clock, Eye, LineChart, Scale, Target } from "lucide-react";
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
  title: "AI Trading Chart Analysis",
  description:
    "AI trading chart analysis that reads price charts, finds key levels and patterns, and explains them in plain language. Learn to read charts faster with Mudrovaxis App.",
  alternates: {
    canonical: "/ai-trading-chart-analysis/",
  },
};

const steps = [
  {
    title: "Pick Your Market",
    text: "Choose the instrument and timeframe you want to study. The AI loads the chart and gets to work.",
  },
  {
    title: "The AI Scans The Chart",
    text: "It finds support and resistance, reads the trend, and checks common patterns across the timeframe you chose.",
  },
  {
    title: "Read The Summary",
    text: "You get a short briefing: what the chart shows, which levels matter, and why the AI flagged them.",
  },
  {
    title: "Decide And Test",
    text: "Apply your risk rules, then test the idea in the paper trading simulator before you risk real money.",
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Save Hours Every Week",
    text: "The AI does the scanning part of chart work, so you spend your time on decisions instead of eye strain.",
  },
  {
    icon: BookOpen,
    title: "Learn While You Use It",
    text: "Every explanation comes with the reasoning, so your own chart reading gets better over time.",
  },
  {
    icon: Eye,
    title: "Catch Levels You Missed",
    text: "Key levels often hide in plain sight. The AI marks them the same way on every chart.",
  },
  {
    icon: Scale,
    title: "A Consistent Second Opinion",
    text: "No moods, no fatigue, no revenge trading after a loss. The AI reads every chart the same way.",
  },
  {
    icon: Target,
    title: "Fewer Emotional Reads",
    text: "You trade what the chart actually shows, not what you hope it shows.",
  },
  {
    icon: LineChart,
    title: "Works Across Timeframes",
    text: "From quick intraday looks to weekly swings, the same plain language analysis applies.",
  },
];

const audience = [
  {
    title: "Beginners",
    text: "You learn what support, resistance, and trends actually look like by seeing them explained on real charts.",
  },
  {
    title: "Part Time Traders",
    text: "You do not have six hours a day to watch charts. The AI does the heavy reading while you work.",
  },
  {
    title: "Experienced Traders",
    text: "Use it as a fast second opinion that never gets tired and never skips a chart.",
  },
];

const faqs: Faq[] = [
  {
    q: "Does AI Chart Analysis Replace Learning Technical Analysis?",
    a: "No. It speeds up the reading, and because it explains its reasoning, you learn as you go. Over time you will spot levels faster yourself.",
  },
  {
    q: "Can AI Chart Analysis Predict Prices?",
    a: "No. It identifies levels and patterns that have mattered before. Past patterns do not guarantee future moves.",
  },
  {
    q: "Which Charts Can I Analyze?",
    a: "The instruments available on your dashboard depend on your plan and region. Every supported market gets the same plain language treatment.",
  },
  {
    q: "Do I Still Need To Check The Charts Myself?",
    a: "Yes, always. Treat AI chart analysis as a strong starting point, then confirm the setup with your own eyes and your risk plan.",
  },
];

export default function AiTradingChartAnalysisPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="AI Trading Tools"
        title="AI Trading Chart Analysis"
        intro="Reading a price chart takes years of practice. AI trading chart analysis speeds that up. It scans the chart for you, finds the levels that matter, and explains what it sees in plain language."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See How It Works"
        secondaryHref="#how-it-works"
      />

      <PageBody>
        <ProseBlock heading="What Is AI Trading Chart Analysis?">
          <p>
            Chart analysis is how traders read price action to spot levels, trends,
            and patterns. The problem is that a raw chart is a wall of noise. Dozens
            of indicators, conflicting opinions, and no obvious place to start.
          </p>
          <p>
            AI chart analysis fixes the starting point. It scans the price chart,
            marks support and resistance levels, reads the trend structure, and flags
            common patterns. Then it hands you a plain language summary with the
            reasoning attached.
          </p>
          <p>
            You still make the trading decision. The AI is your chart reader and your
            second opinion, not your boss. If the explanation does not make sense, you
            skip the trade.
          </p>
        </ProseBlock>

        <section id="how-it-works" className="scroll-mt-24">
          <SectionHeading
            center
            eyebrow="How It Works"
            title="How AI Chart Analysis Works"
            sub="Four steps from raw chart to a decision you can explain to yourself."
          />
          <div className="mt-10">
            <StepGrid steps={steps} />
          </div>
        </section>

        <section>
          <SectionHeading
            center
            eyebrow="Benefits"
            title="Why Traders Use AI Chart Analysis"
            sub="Not to replace skill. To get there faster and stay consistent."
          />
          <div className="mt-10">
            <BenefitGrid items={benefits} />
          </div>
        </section>

        <ProseBlock heading="Who It Is For">
          <CheckList items={audience} />
        </ProseBlock>

        <section id="faq" className="scroll-mt-24 rounded-2xl border border-line bg-card/40 p-6 sm:p-10">
          <SectionHeading center eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-8">
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <p className="text-center text-xs leading-relaxed text-slate-500">{riskNote}</p>
      </PageBody>

      <CtaSection
        title="Read Your Next Chart With AI"
        text="Stop staring at raw charts. Get the levels, the trend, and the reasoning in plain language, then practice the idea with virtual funds."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See The Full Platform"
        secondaryHref="/ai-trading-platform/"
      />

      <ExploreMore current="/ai-trading-chart-analysis/" />
    </>
  );
}
