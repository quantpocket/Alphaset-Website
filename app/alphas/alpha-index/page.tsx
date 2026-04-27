import AlphaDetailPage from "@/components/sections/AlphaDetailPage";
import { ALPHAS } from "@/lib/data";

export const metadata = {
  title: "Alpha Index — AI-Driven Long-Only Index Strategy",
  description: "Ride the bull market with AlphaSet's automated index trading. 100+ sub-strategies, 140.2% ROI, from $500.",
};

export default function AlphaIndexPage() {
  const alpha = ALPHAS.find((a) => a.slug === "alpha-index")!;
  return <AlphaDetailPage alpha={alpha} />;
}
