import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  className?: string;
}

export default function StatCard({ label, value, change, positive, className }: StatCardProps) {
  return (
    <div className={cn("bg-surface border border-border rounded-xl p-4", className)}>
      <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">{label}</p>
      <p className="text-2xl font-bold text-text-primary tabular-nums">{value}</p>
      {change && (
        <p className={cn("text-sm mt-1 tabular-nums", positive ? "text-success" : "text-error")}>
          {change}
        </p>
      )}
    </div>
  );
}
