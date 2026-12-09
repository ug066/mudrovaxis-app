import type { Metadata } from "next";
import { Activity, CandlestickChart, ShieldCheck, Zap } from "lucide-react";
import PageHero from "@/components/page-hero";
import SectionHeading from "@/components/section-heading";
import FaqAccordion from "@/components/faq-accordion";
import CtaSection from "@/components/cta-section";
import ExploreMore from "@/components/explore-more";
import JsonLd from "@/components/json-ld";
import { PageBody, ProseBlock, StepGrid, BenefitGrid } from "@/components/blocks";
import { faqSchema, type Faq } from "@/lib/faq-schema";
import { riskNote } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Trading Assistant",
  description:
    "An AI trading assistant that analyzes markets, explains charts, and flags setups with reasons attached. You stay in control of every decision.",
  alternates: {
    canonical: "/ai-trading-assistant/",
  },
};

const jobs = [
  {
    icon: Activity,
    title: "Market Briefings",
    text: "A plain language rundown of what the market is doing before you open a single chart.",
  },
  {
    icon: CandlestickChart,
    title: "Chart Explanations",
    text: "Levels, trends, and patterns explained so you can follow the logic behind every read.",
  },
  {
    icon: Zap,
    title: "Signals With Reasons",
    text: "Potential setups flagged with the evidence behind them, never blind buy or sell orders.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Reminders",
    text: "Every idea comes with a risk note, because no signal is ever a guarantee.",
  },
];

const steps = [
  {
    title: "You Set The Focus",
    text: "Tell the assistant which markets and timeframes you care about. Everything else follows from there.",
  },
  {
    title: "It Reads And Summarizes",
    text: "Market context, chart levels, and setups that match your rules, all with reasons attached.",
  },
  {
    title: "You Decide",
    text: "Review the analysis, apply your risk rules, and take only the trades you understand.",
  },
];

const faqs: Faq[] = [
  {
    q: "Does The Assistant Give Financial Advice?",
    a: "No. It provides analysis and education. It is not financial advice, and no signal should be treated as one.",
  },
  {
    q: "Can The Assistant Place Trades For Me?",
    a: "No. The assistant analyzes and suggests. Orders happen only when you place them.",
  },
  {
    q: "Will The Assistant Make Me Profitable?",
    a: "No tool can promise that. What a good assistant can do is save you research time, explain what you are looking at, and help you follow your own rules.",
  },
  {
    q: "What Is The Difference Between An Assistant And A Trading Bot?",
    a: "An assistant works with you and explains its thinking. A bot executes rules on its own. Mudrovaxis App is the assistant type, and it always keeps you in the loop.",
  },
];

export default function AiTradingAssistantPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Your Research Partner"
        title="AI Trading Assistant"
        intro="An AI trading assistant does the reading and organizing, so you can do the deciding. It analyzes markets, explains charts, and flags setups with the reasons attached."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See What It Does"
        secondaryHref="#what-it-does"
      />

      <PageBody>
        <ProseBlock heading="What Is An AI Trading Assistant?">
          <p>
            An AI trading assistant is software that works alongside you while you
            trade. It reads market conditions, summarizes what is happening, and
            points out setups that match the rules you care about.
          </p>
          <p>
            The key word is assistant. It does not trade for you, and it does not
            make decisions for you. It does the research legwork and hands you the
            results with the reasoning included.
          </p>
          <p>
            Mudrovaxis App is built around this idea. Every analysis, every signal,
            and every chart summary comes with an explanation you can actually read
            and question.
          </p>
        </ProseBlock>

        <section id="what-it-does" className="scroll-mt-24">
          <SectionHeading
            center
            eyebrow="The Jobs"
            title="What The Assistant Does For You"
            sub="Four jobs, all of them boring if done well. Boring is the point."
          />
          <div className="mt-10">
            <BenefitGrid items={jobs} />
          </div>
        </section>

        <section>
          <SectionHeading
            center
            eyebrow="How It Works"
            title="How The Assistant Works"
            sub="Three steps, and the last one is always yours."
          />
          <div className="mt-10">
            <StepGrid steps={steps} cols={3} />
          </div>
        </section>

        <ProseBlock heading="Assistant Vs Autopilot">
          <p>
            Some tools promise an autopilot that prints money while you sleep. That
            is not what this is, and you should be suspicious of anything that
            claims to be.
          </p>
          <p>
            Markets are uncertain. No assistant, no AI, and no human can predict them
            reliably. A good assistant makes you faster and better informed. It does
            not make risk disappear.
          </p>
          <p>
            That is why Mudrovaxis App always shows you the reasoning, always shows
            the risk, and always leaves the decision with you.
          </p>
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
        title="Get Your Daily Research Done"
        text="Wake up to a plain language market briefing, clear chart reads, and setups with reasons. Then decide what to do with them."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="Explore Chart Analysis"
        secondaryHref="/ai-trading-chart-analysis/"
      />

      <ExploreMore current="/ai-trading-assistant/" />
    </>
  );
}
