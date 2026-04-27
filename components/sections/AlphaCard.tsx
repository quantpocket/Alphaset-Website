import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Badge from "@/components/ui/Badge";
import { type Alpha } from "@/lib/data";
import { cn } from "@/lib/utils";

interface AlphaCardProps {
  alpha: Alpha;
  lang?: "vi" | "en";
  className?: string;
}

const MINI_CHART_BARS = 7;

function MiniBarChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  return (
    <div className="flex items-end gap-0.5 h-8">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 bg-accent/40 rounded-sm"
          style={{ height: `${((v - min) / range) * 100}%`, minHeight: 4 }}
        />
      ))}
    </div>
  );
}

export default function AlphaCard({ alpha, lang = "vi", className }: AlphaCardProps) {
  const chartValues = alpha.chartData.slice(-MINI_CHART_BARS).map((d) => d.value);

  return (
    <Link
      href={`/alphas/${alpha.slug}`}
      className={cn(
        "group block bg-surface border border-border rounded-xl p-6",
        "hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-200",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary mb-1">{alpha.name}</h3>
          <p className="text-xs text-text-secondary">{alpha.typeLabel[lang]}</p>
        </div>
        <Badge variant={alpha.badgeColor}>{alpha.riskLabel[lang]}</Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-1">
            {alpha.roiLabel[lang]}
          </p>
          <p className="text-xl font-bold text-success tabular-nums">{alpha.roi}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-1">
            {lang === "vi" ? "Vốn tối thiểu" : "Min Capital"}
          </p>
          <p className="text-xl font-bold text-text-primary tabular-nums">{alpha.minCapital[lang]}</p>
        </div>
      </div>

      {/* Mini chart */}
      <div className="mb-4">
        <MiniBarChart data={chartValues} />
      </div>

      {/* Exchanges */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {alpha.exchanges.map((ex) => (
            <span
              key={ex}
              className="text-xs text-text-secondary bg-surface-elevated border border-border rounded px-1.5 py-0.5"
            >
              {ex}
            </span>
          ))}
        </div>
        <span className="text-xs text-accent flex items-center gap-1 group-hover:gap-2 transition-all">
          {lang === "vi" ? "Chi tiết" : "Details"}
          <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  );
}
