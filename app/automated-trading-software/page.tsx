import type { Metadata } from "next";
import { AlertTriangle, Bot, Clock, Eye, Gauge, History, ShieldCheck } from "lucide-react";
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
  title: "Automated Trading Software",
  description:
    "How automated trading software works, what to check before you use it, and how to test the strategy inside it. Learn before you trust a bot with your money.",
  alternates: {
    canonical: "/automated-trading-software/",
  },
};

const qualities = [
  {
    icon: History,
    title: "Real Backtesting",
    text: "The ability to test your rules on historical data before they touch real money.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Controls",
    text: "Stop losses, position limits, and kill switches that work even when you are asleep.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Clear logs of every order, every signal, and every reason behind a trade.",
  },
  {
    icon: Gauge,
    title: "Reliability",
    text: "Stable connections and honest documentation. Flashy dashboards do not make up for missed orders.",
  },
];

const steps = [
  {
    title: "Backtest The Strategy",
    text: "Run the rules on history. Check the win rate, the drawdowns, and the losing streaks.",
  },
  {
    title: "Paper Test The Software",
    text: "Let the software run on virtual funds in current market conditions.",
  },
  {
    title: "Start Small",
    text: "If you go live, use the smallest size allowed and never risk money you cannot afford to lose.",
  },
  {
    title: "Review Every Week",
    text: "Compare results to the backtest. If behavior changes, pause and find out why.",
  },
];

const myths = [
  {
    icon: Clock,
    title: "Set And Forget Is A Myth",
    text: "Every automated account needs supervision. Software fails, markets gap, and rules go stale.",
  },
  {
    icon: Bot,
    title: "Bots Do Not Understand Markets",
    text: "They follow rules. If the rules stop matching the market, the bot will happily keep losing.",
  },
  {
    icon: AlertTriangle,
    title: "Profits Are Never Automatic",
    text: "Software removes clicks, not risk. You can lose money faster, not just make it faster.",
  },
];

const faqs: Faq[] = [
  {
    q: "Is Automated Trading Software Safe?",
    a: "It depends on the software, the broker, and the rules it runs. Use reputable tools, check what permissions you grant, and never connect more capital than you can afford to lose.",
  },
  {
    q: "What Should I Check Before Using Any Trading Software?",
    a: "Three things: does it backtest honestly, does it have hard risk controls, and can you see exactly what it is doing at all times. If any of those is missing, walk away.",
  },
  {
    q: "Can Beginners Use Automated Software?",
    a: "Only after paper testing, and only with small size. Automation multiplies the speed of your mistakes as much as your successes.",
  },
  {
    q: "Does Mudrovaxis App Execute Trades Automatically?",
    a: "No. Mudrovaxis App is for analysis, rule building, backtesting, and paper trading. Live execution happens through your broker's platform or connected software.",
  },
];

export default function AutomatedTradingSoftwarePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Software Is Not A Strategy"
        title="Automated Trading Software"
        intro="Automated trading software runs your rules for you. But the software is only as good as the strategy inside it. Here is how it works, and how to test a strategy before you trust the software."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See What To Check First"
        secondaryHref="#what-to-check"
      />

      <PageBody>
        <ProseBlock heading="What Is Automated Trading Software?">
          <p>
            Automated trading software is a program that executes trading rules on
            your behalf. It watches the market, and when conditions match your rules,
            it places orders without you clicking anything.
          </p>
          <p>
            Some software is built into broker platforms. Some runs separately and
            connects through an API. All of it does exactly one thing: follow
            instructions. The instructions are what matter.
          </p>
        </ProseBlock>

        <section id="what-to-check" className="scroll-mt-24">
          <SectionHeading
            center
            eyebrow="Checklist"
            title="What Good Trading Software Should Offer"
            sub="Four things to look for before you trust any bot with a single order."
          />
          <div className="mt-10">
            <BenefitGrid items={qualities} />
          </div>
        </section>

        <section>
          <SectionHeading
            center
            eyebrow="The Safe Path"
            title="How To Test Before You Trust"
            sub="Four steps that separate tested rules from expensive guesses."
          />
          <div className="mt-10">
            <StepGrid steps={steps} />
          </div>
        </section>

        <ProseBlock heading="Where Mudrovaxis App Fits">
          <p>
            Mudrovaxis App helps you with the strategy side: building clear rules,
            backtesting them on history, and paper testing them in current markets.
            That is the work most people skip, and skipping it is why most automation
            fails.
          </p>
          <p>
            The app does not execute live orders for you. Live execution depends on
            your broker and the software you choose. Our job is making sure the
            strategy you plug into that software has been tested honestly.
          </p>
        </ProseBlock>

        <section>
          <SectionHeading
            center
            eyebrow="Myths"
            title="Three Myths Worth Skipping"
            sub="If an ad repeats one of these, close the tab."
          />
          <div className="mt-10">
            <BenefitGrid items={myths} />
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
        title="Test The Strategy, Not Just The Software"
        text="Any software can follow rules. Very few rules deserve real money. Backtest yours, paper test them, and start small."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="See The Full Platform"
        secondaryHref="/ai-trading-platform/"
      />

      <ExploreMore current="/automated-trading-software/" />
    </>
  );
}
