import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Blocks,
  CandlestickChart,
  CheckCircle2,
  Coins,
  FileText,
  FlaskConical,
  Gauge,
  History,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/section-heading";
import SignupForm from "@/components/signup-form";
import MarketDataPanel from "@/components/ticker";
import FaqAccordion from "@/components/faq-accordion";
import CtaSection from "@/components/cta-section";
import Reviews from "@/components/reviews";
import JsonLd from "@/components/json-ld";
import { StepGrid } from "@/components/blocks";
import { faqSchema, type Faq } from "@/lib/faq-schema";
import { riskNote, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Mudrovaxis App | AI Trading Platform, Chart Analysis And Automation Tools",
  },
  description:
    "Mudrovaxis App (mudrovaxis-app) is an AI trading platform with AI market analysis, AI chart analysis, paper trading, strategy building, risk management, AI trading signals, and strategy backtesting. Test your ideas before you risk real money.",
  alternates: {
    canonical: "/",
  },
};

type Feature = {
  icon: LucideIcon;
  title: string;
  what: string;
  why: string;
  href?: string;
};

const features: Feature[] = [
  {
    icon: Activity,
    title: "AI Market Analysis",
    what: "The AI reads current market conditions for you. It tracks trend direction, volatility, and how the broader market is behaving, then turns it into a plain language briefing.",
    why: "You start every session knowing what the market is doing instead of guessing from headlines.",
    href: "/ai-trading-platform/",
  },
  {
    icon: CandlestickChart,
    title: "AI Chart Analysis",
    what: "The AI scans price charts for support and resistance, trend structure, and common patterns. It explains what it sees in simple words.",
    why: "You can read a chart in minutes, even if technical analysis felt too complicated before.",
    href: "/ai-trading-chart-analysis/",
  },
  {
    icon: FlaskConical,
    title: "Paper Trading Simulator",
    what: "Practice with virtual funds on a realistic simulator. Enter and exit trades, track your results, and review your stats over time.",
    why: "You build real experience and find out what works before your money is on the line.",
    href: "/ai-trading-platform/",
  },
  {
    icon: Blocks,
    title: "Strategy Builder",
    what: "Turn your trading ideas into clear rules for entries, exits, and position sizes. Save your strategies and reuse them whenever you want.",
    why: "You trade with a plan instead of impulses, and every decision follows rules you set yourself.",
    href: "/automated-trading-system/",
  },
  {
    icon: ShieldCheck,
    title: "Risk Management",
    what: "Plan position sizes, set stop levels, and see how much you are risking before you place a trade. Keep your exposure inside limits you choose.",
    why: "Small losses stay small, and one bad trade never decides your whole month.",
    href: "/ai-trading-platform/",
  },
  {
    icon: Zap,
    title: "AI Trading Signals",
    what: "The AI flags potential setups that match the rules and patterns you follow. Every signal comes with the reason behind it and a clear risk note.",
    why: "You get ideas worth checking, with context. Signals are never guarantees and never financial advice.",
    href: "/ai-trading-assistant/",
  },
  {
    icon: History,
    title: "Backtesting Of Strategies",
    what: "Run your strategy against historical market data and see how it would have performed in past conditions. Review win rate, drawdowns, and how it handled rough markets.",
    why: "You find a strategy's weak spots before they cost you money.",
    href: "/automated-trading-system/",
  },
];

const howItWorksSteps = [
  {
    title: "Tell The AI What You Trade",
    text: "Pick your instruments and timeframes. The AI gathers market context around what you follow.",
  },
  {
    title: "Read The Analysis",
    text: "Get a plain language briefing: the trend, the key levels, and any setups that match your rules.",
  },
  {
    title: "Test Before You Trade",
    text: "Paper trade the idea or backtest it on history. Watch how it behaves without risking anything.",
  },
  {
    title: "Trade Your Way",
    text: "Apply your risk rules and take only the trades you understand. You stay in control from start to finish.",
  },
];

const getStartedSteps = [
  {
    title: "Create Your Account",
    text: "Sign up with your email and pick your trading style. Your dashboard sets up around what you trade.",
  },
  {
    title: "Explore The Tools",
    text: "Run your first market analysis, read a chart with the AI, and watch a few signals come in.",
  },
  {
    title: "Start Paper Trading",
    text: "Open the simulator, place your first virtual trades, and start building your stats and your confidence.",
  },
];

const whyBlocks: { icon: LucideIcon; title: string; text: string }[] = [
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
    title: "Plain Language Explanations",
    text: "Every analysis tells you what it sees and why it matters. If you do not understand it, it is not doing its job.",
  },
  {
    icon: Target,
    title: "You Stay In Control",
    text: "The AI suggests and explains. You decide. There is no autopilot hype and no pressure to copy anything.",
  },
];

const trustPoints: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Lock,
    title: "Your Data Stays Private",
    text: "Encrypted connections, secure storage, and a privacy policy written in plain language. We do not sell your data.",
  },
  {
    icon: Coins,
    title: "Virtual Funds Only",
    text: "Paper trading uses simulated money. Practice never touches your real capital, and we never ask for your funds.",
  },
  {
    icon: AlertTriangle,
    title: "Honest About AI",
    text: "Every signal and analysis carries a risk note. The AI does not guarantee profits, and we will never pretend it does.",
  },
  {
    icon: FileText,
    title: "Clear Rules",
    text: "Plain language terms, a full risk disclaimer, and no fine print tricks. Questions are one email away.",
  },
];

const faqs: Faq[] = [
  {
    q: "Is Mudrovaxis App A Broker?",
    a: "No. Mudrovaxis App is a research and practice platform. You analyze markets, test strategies, and practice with virtual funds here. Real trades happen through the broker you choose.",
  },
  {
    q: "Do I Need Trading Experience To Start?",
    a: "No. The tools explain their analysis in plain language, and paper trading lets you learn by doing with virtual funds. Just remember that virtual results are different from real trading, and real trading can lead to losses.",
  },
  {
    q: "Can The AI Predict The Market?",
    a: "No. No software can predict markets with certainty. The AI finds patterns, levels, and setups worth checking. It gives you information, not promises.",
  },
  {
    q: "Does The App Trade For Me?",
    a: "No. You stay in control of every decision. The AI analyzes and suggests. Whether you trade, and how, is always up to you.",
  },
  {
    q: "What Does It Cost To Use Mudrovaxis App?",
    a: "Current plans and prices are listed on the sign up page. You can see exactly what each plan includes before you choose one.",
  },
  {
    q: "Is My Data Safe?",
    a: "Account data is protected with encrypted connections and secure storage, and we follow clear privacy rules. We do not sell your personal data. Details are in the Privacy Policy.",
  },
  {
    q: "Can AI Signals Replace My Own Research?",
    a: "No, and they are not meant to. Signals are starting points with reasons attached. Always check the analysis yourself, plan your risk, and never trade money you cannot afford to lose.",
  },
  {
    q: "How Is This Different From Social Media Tips?",
    a: "Social posts usually tell you what to buy with no context. Mudrovaxis App shows you the analysis, the chart levels, and the risk picture, then lets you decide. No hype, no mystery.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              <Sparkles className="h-3.5 w-3.5" /> AI Trading Tools, Built For Real Markets
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Trade With More Confidence Using{" "}
              <span className="text-brand">AI Analysis</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Mudrovaxis App brings AI market analysis, chart reading, paper trading,
              and strategy testing into one simple dashboard. Learn the market, test
              your ideas, and build your edge before you risk real money.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="btn-primary">
                Start Paper Trading
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#how-it-works" className="btn-ghost">
                See How It Works
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Practice with virtual funds",
                "Plain language AI explanations",
                "You stay in control of every trade",
              ].map((chip) => (
                <span
                  key={chip}
                  className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand" />
                  {chip}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-xl text-xs leading-relaxed text-slate-500">
              {riskNote}
            </p>
          </div>
          <div className="relative flex items-end justify-center lg:justify-end">
            <div className="relative">
              <Image
                src="/mockups/tablet-home-v3.webp"
                alt="Mudrovaxis App dashboard shown on a tablet screen"
                width={796}
                height={564}
                priority
                className="w-96 sm:w-[30rem] lg:w-[36rem]"
              />
              <Image
                src="/mockups/phone-home-v2.webp"
                alt="Mudrovaxis App frequently asked questions shown on a mobile phone"
                width={408}
                height={850}
                priority
                className="absolute -right-10 bottom-0 w-44 sm:w-52 lg:w-56"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tool Strip */}
      <div className="border-t border-line bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            All In One Platform
          </span>
          {[
            "AI Market Analysis",
            "AI Chart Analysis",
            "Paper Trading",
            "Strategy Builder",
            "Risk Management",
            "AI Signals",
            "Backtesting",
          ].map((tool) => (
            <span key={tool} className="font-display text-sm font-semibold text-slate-400">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* What Is Mudrovaxis App */}
      <section id="what-is" className="scroll-mt-24 border-t border-line bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="The Short Answer"
                title="What Is Mudrovaxis App?"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  Mudrovaxis App is an AI trading platform that puts market analysis,
                  chart reading, strategy testing, and risk planning in one place.
                  Instead of juggling five tools and a pile of tabs, you get one clean
                  dashboard that helps you understand the market before you act.
                </p>
                <p>
                  You can use it to learn how markets move, test ideas with paper
                  trading, backtest strategies on historical data, and plan every trade
                  with clear risk rules. The AI explains things in plain language, so it
                  works for beginners and for traders who just want a second opinion.
                </p>
                <p>
                  Think of it as your research desk, practice arena, and risk planner
                  rolled into one. Curious how the full platform fits together?{" "}
                  <Link
                    href="/ai-trading-platform/"
                    className="font-semibold text-brand hover:underline"
                  >
                    See the AI trading platform in detail
                  </Link>
                  .
                </p>
              </div>
            </div>
            <Image
              src="/mockups/desktop-platform-v2.webp"
              alt="Mudrovaxis App AI trading platform shown in a desktop browser"
              width={720}
              height={490}
              className="rounded-xl border border-line"
            />
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "AI tools that read markets and charts for you",
              "A paper trading simulator with virtual funds",
              "A strategy builder and backtester for your ideas",
              "Risk tools that keep every trade planned",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[1.25rem] border border-line bg-card p-4 text-sm font-medium text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 border-t border-line px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Features"
            title="Seven Tools That Work Together"
            sub="Every tool answers the same question: should you take this trade, and how much risk makes sense? No jargon, no mystery."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className={`flex flex-col rounded-[1.25rem] border border-line bg-card p-6 transition-colors hover:border-brand/40 ${
                    index === 6 ? "md:col-start-2 lg:col-start-2" : ""
                  }`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.what}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    <strong className="font-semibold text-brand">Why it matters:</strong>{" "}
                    {feature.why}
                  </p>
                  {feature.href ? (
                    <Link
                      href={feature.href}
                      className="mt-auto pt-4 text-sm font-semibold text-brand hover:underline"
                    >
                      Learn more
                    </Link>
                  ) : (
                    <span className="mt-auto pt-4" />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Band */}
      <section className="border-t border-line bg-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-display text-6xl font-bold text-brand sm:text-7xl">7</p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
                Core Tools
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Analysis, testing, and risk planning in one dashboard
              </p>
            </div>
            <div>
              <p className="font-display text-6xl font-bold text-brand sm:text-7xl">3</p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
                Steps To Start
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                From account creation to your first paper trade
              </p>
            </div>
            <div>
              <p className="font-display text-6xl font-bold text-brand sm:text-7xl">100%</p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
                Virtual Funds
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Paper trading never touches your real money
              </p>
            </div>
            <div>
              <p className="font-display text-6xl font-bold text-brand sm:text-7xl">$0</p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
                Real Money Required
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                To start practicing and testing your ideas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-24 border-t border-line px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="How It Works"
            title="From Raw Market To Clear Decision"
            sub="Four steps, and none of them require you to hand over control. The AI does the reading, you do the deciding."
          />
          <div className="mt-12">
            <StepGrid steps={howItWorksSteps} />
          </div>
        </div>
      </section>

      {/* Mid CTA */}
      <div className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[1.25rem] border border-line bg-card px-8 py-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Ready To Test Your First Idea?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Backtest it on history, then paper trade it. No real money needed.
            </p>
          </div>
          <Link href="/signup" className="btn-primary shrink-0">
            Start Paper Trading
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Get Started */}
      <section id="get-started" className="scroll-mt-24 border-t border-line bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Get Started"
            title="Get Started In Three Steps"
            sub="Setting up takes a few minutes. No downloads, no broker connection, and no real money required to practice."
          />
          <div className="mx-auto mt-12 grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <ol className="space-y-4">
              {getStartedSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-[1.25rem] border border-line bg-card p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/15 font-display text-lg font-bold text-brand">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Image
              src="/mockups/desktop-signup-v2.webp"
              alt="Mudrovaxis App signup page shown in a desktop browser"
              width={720}
              height={490}
              className="rounded-xl border border-line"
            />
          </div>
          <div className="mt-10 text-center">
              <Link href="/signup" className="btn-primary">
                Create Your Free Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-sm text-slate-500">
                Questions first? Email us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-brand hover:underline"
                >
                  {site.email}
                </a>{" "}
                and we will help you get started.
              </p>
          </div>
        </div>
      </section>

      {/* Live Market Data */}
      <section id="live-market-data" className="scroll-mt-24 border-t border-line px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Live Market Data"
            title="Prices Move Fast. Your Dashboard Should Too."
            sub="Track current prices across the markets you follow without leaving your workspace. Your analysis always starts from what the market is doing right now."
          />
          <div className="mt-12">
            <MarketDataPanel />
          </div>
        </div>
      </section>

      {/* Why Mudrovaxis App */}
      <section id="why" className="scroll-mt-24 border-t border-line bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Why Mudrovaxis App"
            title="Why Choose Mudrovaxis App?"
            sub="Most platforms hand you data and walk away. Mudrovaxis App stays with you until the data makes sense."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <div key={block.title} className="rounded-[1.25rem] border border-line bg-card p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {block.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security And Trust */}
      <section id="security" className="scroll-mt-24 border-t border-line px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Security And Trust"
              title="Your Research Desk Stays Private And Honest"
              sub="You should be picky about who you trust with your trading research. We keep it simple: your data stays private, your practice money is virtual, and our AI never hides behind hype."
            />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-400">
              Read the fine print without squinting:{" "}
              <Link
                href="/privacy-policy/"
                className="font-semibold text-brand hover:underline"
              >
                Privacy Policy
              </Link>
              ,{" "}
              <Link
                href="/terms-and-conditions/"
                className="font-semibold text-brand hover:underline"
              >
                Terms And Conditions
              </Link>
              , and{" "}
              <Link
                href="/risk-disclaimer/"
                className="font-semibold text-brand hover:underline"
              >
                Risk Disclaimer
              </Link>
              .
            </p>
          </div>
          <ul className="space-y-4">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.title} className="flex gap-4 rounded-[1.25rem] border border-line bg-card p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {point.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-24 border-t border-line bg-surface px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="What Traders Say"
            title="What Traders Say"
            sub="Real feedback from traders who use the tools. Different styles, same starting point: understand first, trade second."
          />
          <div className="mt-12">
            <Reviews />
          </div>
        </div>
      </section>

      {/* Signup form before FAQs */}
      <SignupForm />

      {/* FAQs */}
      <section id="faq" className="scroll-mt-24 border-t border-line px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            center
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            sub="Honest answers to the questions traders ask most. If yours is missing, email us and we will add it."
          />
          <div className="mt-10">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        title="Start Paper Trading Today"
        text="Practice with virtual funds, test your strategies on historical data, and build your trading plan step by step. Your first trade does not have to be a real one."
        primaryLabel="Start Paper Trading"
        primaryHref="/signup"
        secondaryLabel="Explore The AI Platform"
        secondaryHref="/ai-trading-platform/"
      />
    </>
  );
}
