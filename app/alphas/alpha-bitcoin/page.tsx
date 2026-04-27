import AlphaDetailPage from "@/components/sections/AlphaDetailPage";
import { ALPHAS } from "@/lib/data";

export const metadata = {
  title: "Alpha Bitcoin — BTC Collateral Active Trading",
  description: "Put your Bitcoin to work. AlphaSet grows your BTC balance automatically. 12-18% APY vs 0.2-1% staking.",
};

export default function AlphaBitcoinPage() {
  const alpha = ALPHAS.find((a) => a.slug === "alpha-bitcoin")!;
  return <AlphaDetailPage alpha={alpha} />;
}
