export const site = {
  name: "Mudrovaxis App",
  brand: "mudrovaxis-app",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "support@mudrovaxis-app.com",
  tagline:
    "AI trading tools for market analysis, chart reading, strategy testing, and risk planning.",
};

export const riskNote =
  "Trading involves risk. AI analysis and signals are educational tools, not financial advice or guaranteed predictions. You can lose money when you trade.";

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "AI Trading Platform", href: "/ai-trading-platform/" },
  { label: "Chart Analysis", href: "/ai-trading-chart-analysis/" },
  {
    label: "Automation",
    href: "/automated-trading-system/",
    children: [
      { label: "Automated Trading System", href: "/automated-trading-system/" },
      { label: "Automated Trading Software", href: "/automated-trading-software/" },
    ],
  },
  { label: "AI Trading Assistant", href: "/ai-trading-assistant/" },
];

export const legalItems = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Risk Disclaimer", href: "/risk-disclaimer/" },
  { label: "Terms And Conditions", href: "/terms-and-conditions/" },
];

export const toolPages = [
  {
    label: "AI Trading Platform",
    href: "/ai-trading-platform/",
    blurb: "All the core tools in one workspace, built for learning first.",
  },
  {
    label: "AI Trading Chart Analysis",
    href: "/ai-trading-chart-analysis/",
    blurb: "AI reads your charts, finds the levels, and explains them in plain language.",
  },
  {
    label: "Automated Trading System",
    href: "/automated-trading-system/",
    blurb: "Design automation rules, then backtest them before you trust them.",
  },
  {
    label: "Automated Trading Software",
    href: "/automated-trading-software/",
    blurb: "How trading software works, and how to test the strategy inside it.",
  },
  {
    label: "AI Trading Assistant",
    href: "/ai-trading-assistant/",
    blurb: "Analysis, explanations, and signals with reasons. You keep control.",
  },
];
