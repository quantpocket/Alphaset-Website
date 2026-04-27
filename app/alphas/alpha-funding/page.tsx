import AlphaDetailPage from "@/components/sections/AlphaDetailPage";
import { ALPHAS } from "@/lib/data";

export const metadata = {
  title: "Alpha Funding — Funding Rate Arbitrage Strategy",
  description: "Steady carry income with AlphaSet's fully hedged funding rate arbitrage. Low risk, 10.79% APY, 79%+ profitable days.",
};

export default function AlphaFundingPage() {
  const alpha = ALPHAS.find((a) => a.slug === "alpha-funding")!;
  return <AlphaDetailPage alpha={alpha} />;
}
