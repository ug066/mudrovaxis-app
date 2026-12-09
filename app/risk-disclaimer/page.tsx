import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Risk Disclaimer",
  description:
    "Read the Mudrovaxis App risk disclaimer. Trading involves substantial risk. AI tools, signals, and backtests are educational and never guarantee profits.",
  alternates: {
    canonical: "/risk-disclaimer/",
  },
};

const sections = [
  {
    heading: "Educational Purpose Only",
    body: (
      <p>
        Mudrovaxis App and everything on it, including AI analysis, signals, chart
        explanations, and educational content, is provided for educational and
        informational purposes only. Nothing on this Site is financial, investment,
        legal, or tax advice.
      </p>
    ),
  },
  {
    heading: "Not Financial Advice",
    body: (
      <p>
        We are not a licensed financial advisor, broker, or investment manager. No
        content on this Site should be treated as a recommendation to buy, sell, or
        hold any asset. Decisions you make based on information from this Site are
        yours alone, along with their results.
      </p>
    ),
  },
  {
    heading: "Risk Of Loss Of Capital",
    body: (
      <>
        <p>
          Trading financial instruments, including stocks, forex, cryptocurrencies,
          indices, and commodities, involves substantial risk of loss. You can lose
          part or all of the money you trade with.
        </p>
        <p>
          Never trade money you cannot afford to lose, and never trade money that is
          needed for living expenses, debt, or savings goals.
        </p>
      </>
    ),
  },
  {
    heading: "Market Risk And Volatility",
    body: (
      <p>
        Markets move for reasons nobody fully controls: economic news, policy
        changes, liquidity events, and sudden shifts in sentiment. Prices can gap
        through levels, orders can fill far from expected prices, and conditions can
        change in seconds. Volatility cuts both ways.
      </p>
    ),
  },
  {
    heading: "AI Tools And Signals Have Limitations",
    body: (
      <>
        <p>
          The AI tools on this Site are built to help you study markets. They are not
          infallible. AI systems can make errors, miss important context, and produce
          analysis that later turns out to be wrong.
        </p>
        <p>
          AI trading signals are starting points for your own research, not
          guaranteed predictions and not financial advice. A signal that matches a
          pattern does not mean the pattern will play out.
        </p>
      </>
    ),
  },
  {
    heading: "Backtesting And Historical Performance",
    body: (
      <p>
        Backtests run on historical data and are subject to data errors,
        survivorship bias, and assumptions that may not hold in live markets. Past
        performance, whether of a backtest or any strategy, does not indicate future
        results. A strategy that performed well in history can lose money going
        forward.
      </p>
    ),
  },
  {
    heading: "Paper Trading Differs From Live Trading",
    body: (
      <p>
        Simulated results on the paper trading simulator are not live results.
        Simulations do not fully capture slippage, fees, liquidity limits, or the
        emotional pressure of real money. Treat paper results as practice, not as a
        promise of live performance.
      </p>
    ),
  },
  {
    heading: "Automated Trading Risks",
    body: (
      <p>
        Automated trading carries additional risks: software errors, connectivity
        failures, incorrect rules, and markets behaving differently than the rules
        expect. Any automated system must be monitored, and it can lose money as
        quickly as it trades.
      </p>
    ),
  },
  {
    heading: "Leverage And Derivatives",
    body: (
      <p>
        If you trade leveraged products such as CFDs, margin accounts, futures, or
        options, losses can exceed the amount you deposited. Only use leverage if
        you fully understand how it works and the losses it can cause.
      </p>
    ),
  },
  {
    heading: "No Guarantees Of Profit",
    body: (
      <p>
        Nothing on this Site guarantees profits, income, or protection from loss. Be
        extremely cautious of anyone, including any third party you meet through a
        link, who promises otherwise. Promises of guaranteed returns are a common
        sign of fraud.
      </p>
    ),
  },
  {
    heading: "Your Responsibility",
    body: (
      <p>
        You are responsible for verifying any information from this Site, for
        understanding the products you trade, and for the risks you take. Always
        perform your own research and use risk management you understand.
      </p>
    ),
  },
  {
    heading: "Seek Professional Advice",
    body: (
      <p>
        Before trading, consider talking to a licensed financial professional who
        knows your full situation. If you are unsure whether trading is suitable for
        you, it may be better not to trade.
      </p>
    ),
  },
  {
    heading: "Acceptance Of Risk",
    body: (
      <p>
        By using Mudrovaxis App, you confirm that you understand and accept these
        risks. If you do not accept them, please do not use this Site.
      </p>
    ),
  },
];

export default function RiskDisclaimerPage() {
  return (
    <LegalPage
      title="Risk Disclaimer"
      updated="December 9, 2026"
      intro={
        <p>
          Trading financial instruments involves substantial risk. By using
          Mudrovaxis App you confirm that you understand and accept the risks
          described below. If anything here is unclear, seek professional advice
          before you trade.
        </p>
      }
      sections={sections}
    />
  );
}
