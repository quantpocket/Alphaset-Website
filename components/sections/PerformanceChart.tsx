"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { cn } from "@/lib/utils";

interface DataPoint {
  month: string;
  value: number;
}

interface PerformanceChartProps {
  data: DataPoint[];
  className?: string;
  showGrid?: boolean;
  lang?: "vi" | "en";
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const change = val - 100;
  const positive = change >= 0;

  return (
    <div className="bg-surface-elevated border border-border rounded-lg p-3 text-sm">
      <p className="text-text-secondary mb-1">{label}</p>
      <p className={cn("font-bold tabular-nums", positive ? "text-success" : "text-error")}>
        {positive ? "+" : ""}{change.toFixed(1)}%
      </p>
    </div>
  );
};

export default function PerformanceChart({
  data,
  className,
  showGrid = false,
  lang = "vi",
}: PerformanceChartProps) {
  return (
    <div className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#81D8D0" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#81D8D0" stopOpacity={0.0}  />
            </linearGradient>
          </defs>
          {showGrid && (
            <CartesianGrid stroke="#2A2A2A" strokeDasharray="3 3" vertical={false} />
          )}
          <XAxis
            dataKey="month"
            tick={{ fill: "#666666", fontSize: 11, fontFamily: "Roboto Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#666666", fontSize: 11, fontFamily: "Roboto Mono" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${(v - 100).toFixed(0)}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#81D8D0"
            strokeWidth={2}
            fill="url(#areaGradient)"
            dot={false}
            activeDot={{ r: 4, fill: "#81D8D0", strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <p className="text-xs text-text-tertiary mt-3 leading-relaxed">
        {lang === "vi"
          ? "⚠️ Hiệu suất trong quá khứ không đảm bảo kết quả tương lai. Giao dịch luôn có rủi ro mất vốn."
          : "⚠️ Past performance does not guarantee future results. Trading always involves risk of capital loss."}
      </p>
    </div>
  );
}
