"use client";

import { useEffect, useState } from "react";

type MarketItem = { symbol: string; price: string; change: string; up: boolean };

export const demoItems: MarketItem[] = [
  { symbol: "BTC/USDT", price: "$96,842", change: "+2.4%", up: true },
  { symbol: "ETH/USDT", price: "$3,412", change: "+1.8%", up: true },
  { symbol: "BNB/USDT", price: "$642", change: "+0.9%", up: true },
  { symbol: "SOL/USDT", price: "$198", change: "-1.2%", up: false },
  { symbol: "XRP/USDT", price: "$2.31", change: "+0.6%", up: true },
  { symbol: "ADA/USDT", price: "$0.98", change: "-0.4%", up: false },
  { symbol: "DOGE/USDT", price: "$0.32", change: "+3.1%", up: true },
  { symbol: "LINK/USDT", price: "$21.40", change: "-0.8%", up: false },
];

const BINANCE_ENDPOINT =
  "https://api.binance.com/api/v3/ticker/24hr?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22BNBUSDT%22,%22SOLUSDT%22,%22XRPUSDT%22,%22ADAUSDT%22,%22DOGEUSDT%22,%22LINKUSDT%22%5D";

function formatPrice(value: number): string {
  if (value >= 1000) {
    return "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }
  if (value >= 1) {
    return "$" + value.toFixed(2);
  }
  return "$" + value.toFixed(4);
}

function TickerRow({ items, padded = false }: { items: MarketItem[]; padded?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center gap-10 py-3.5 pr-10 ${padded ? "pl-44" : ""}`}
    >
      {items.map((item) => (
        <div key={item.symbol} className="flex shrink-0 items-center gap-2.5">
          <span className="text-sm font-semibold text-white">{item.symbol}</span>
          <span className="text-sm text-slate-400">{item.price}</span>
          <span
            className={`text-xs font-semibold ${
              item.up ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {item.change}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MarketDataPanel() {
  const [items, setItems] = useState<MarketItem[]>(demoItems);
  const [status, setStatus] = useState<"demo" | "live">("demo");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    fetch(BINANCE_ENDPOINT, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("bad response"))))
      .then(
        (data: { symbol: string; lastPrice: string; priceChangePercent: string }[]) => {
          const live = new Map(data.map((d) => [d.symbol, d]));
          const next = demoItems.map((demo) => {
            const row = live.get(demo.symbol.replace("/", ""));
            if (!row) return demo;
            const change = Number(row.priceChangePercent);
            return {
              symbol: demo.symbol,
              price: formatPrice(Number(row.lastPrice)),
              change: `${change >= 0 ? "+" : ""}${change.toFixed(1)}%`,
              up: change >= 0,
            };
          });
          setItems(next);
          setStatus("live");
        }
      )
      .catch(() => setStatus("demo"))
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-line bg-surface">
        <div className="absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r from-surface via-surface to-transparent pl-4 pr-12">
          <span
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
              status === "live"
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400"
                : "border-gold/40 bg-gold/10 text-gold"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                status === "live" ? "bg-emerald-400" : "bg-gold"
              }`}
            />
            {status === "live" ? "Live Data" : "Demo Data"}
          </span>
        </div>
        <div className="flex w-max animate-marquee">
          <TickerRow items={items} padded />
          <TickerRow items={items} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item) => (
          <div key={item.symbol} className="rounded-[1.25rem] border border-line bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">{item.symbol}</span>
              <span
                className={`rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wide ${
                  status === "live" ? "text-emerald-400" : "text-slate-500"
                }`}
              >
                {status === "live" ? "Live" : "Demo"}
              </span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-white">{item.price}</p>
            <p
              className={`mt-1 text-sm font-semibold ${
                item.up ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {item.change}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        {status === "live"
          ? "Live crypto prices from the Binance public API. If the feed is unreachable, demo values are shown instead."
          : "Demo data shown for illustration. Live prices appear when the market data feed connects."}
      </p>
    </div>
  );
}
