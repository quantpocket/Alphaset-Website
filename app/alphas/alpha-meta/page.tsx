import AlphaDetailPage from "@/components/sections/AlphaDetailPage";
import { ALPHAS } from "@/lib/data";

export const metadata = {
  title: "Alpha Meta — Market-Neutral 50:50 Strategy",
  description: "Profit in any market with AlphaSet's flagship market-neutral strategy. 200+ sub-strategies, long/short, 41.2% ROI.",
};

export default function AlphaMetaPage() {
  const alpha = ALPHAS.find((a) => a.slug === "alpha-meta")!;
  return <AlphaDetailPage alpha={alpha} />;
}
