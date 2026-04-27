import Link from "next/link";
import { Check, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Badge from "@/components/ui/Badge";
import { type PricingTier } from "@/lib/data";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  tier: PricingTier;
  annual?: boolean;
  lang?: "vi" | "en";
}

export default function PricingCard({ tier, annual = false, lang = "vi" }: PricingCardProps) {
  const price = annual ? tier.priceAnnual : tier.priceMonthly;

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl border p-6",
        tier.highlighted
          ? "bg-surface border-accent/50"
          : "bg-surface border-border"
      )}
    >
      {tier.highlighted && tier.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="accent">{tier.badge[lang]}</Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-1">{tier.name[lang]}</h3>
        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-3xl font-bold text-text-primary tabular-nums">
            ${price.usd}
          </span>
          <span className="text-text-secondary text-sm">
            /{lang === "vi" ? "tháng" : "mo"}
          </span>
        </div>
        <p className="text-text-secondary text-sm mt-1">{price.vnd} VND</p>
        {annual && (
          <p className="text-success text-xs mt-1">
            {lang === "vi" ? "Tiết kiệm 50% với gói năm" : "Save 50% with annual plan"}
          </p>
        )}
      </div>

      {/* Key limits */}
      <div className="grid grid-cols-2 gap-3 mb-6 p-3 bg-surface-elevated rounded-lg border border-border">
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-[0.08em]">Max</p>
          <p className="text-sm font-medium text-text-primary">{tier.maxAssets}</p>
        </div>
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-[0.08em]">Alphas</p>
          <p className="text-sm font-medium text-text-primary">{tier.alphas}</p>
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-2.5 mb-6 flex-1">
        {tier.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <Check size={14} className="text-success mt-0.5 shrink-0" weight="bold" />
            <span className="text-text-secondary">{f[lang]}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="/register"
        className={cn(
          "flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98]",
          tier.highlighted
            ? "bg-accent text-bg hover:opacity-90"
            : "border border-border text-accent hover:bg-surface-elevated"
        )}
      >
        {lang === "vi" ? "Bắt đầu ngay" : "Get Started"}
        <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}
