"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AlphaCard from "@/components/sections/AlphaCard";
import CTASection from "@/components/sections/CTASection";
import ScrollReveal from "@/components/effects/ScrollReveal";
import Badge from "@/components/ui/Badge";
import { ALPHAS, type RiskLevel } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "all" | RiskLevel;

const RISK_FILTERS: { id: Filter; label: { vi: string; en: string } }[] = [
  { id: "all",         label: { vi: "Tất cả", en: "All" } },
  { id: "LOW",         label: { vi: "Rủi ro thấp", en: "Low Risk" } },
  { id: "MEDIUM",      label: { vi: "Rủi ro trung bình", en: "Medium Risk" } },
  { id: "MEDIUM_HIGH", label: { vi: "Rủi ro trung bình-cao", en: "Med-High Risk" } },
  { id: "HIGH",        label: { vi: "Rủi ro cao", en: "High Risk" } },
];

const COMPARISON_ROWS = {
  vi: [
    { label: "Loại chiến lược", values: ["Market-Neutral", "Long-Only Index", "Funding Rate Arb", "BTC Collateral"] },
    { label: "Rủi ro", values: ["Trung bình", "Cao", "Thấp", "Trung bình-Cao"] },
    { label: "Vốn tối thiểu", values: ["$1,000", "$500", "$500", "$1,000 BTC"] },
    { label: "ROI / APY", values: ["+41.2%", "+140.2%", "+10.79%", "12-18%"] },
    { label: "Phù hợp nhất", values: ["Mọi thị trường", "Bull market", "Bảo thủ", "BTC HODLers"] },
    { label: "Sàn hỗ trợ", values: ["Bybit, BingX, Bitget", "Bybit, BingX, Bitget", "Bybit, BingX", "Bybit, BingX"] },
  ],
  en: [
    { label: "Strategy Type", values: ["Market-Neutral", "Long-Only Index", "Funding Rate Arb", "BTC Collateral"] },
    { label: "Risk", values: ["Medium", "High", "Low", "Medium-High"] },
    { label: "Min Capital", values: ["$1,000", "$500", "$500", "$1,000 BTC"] },
    { label: "ROI / APY", values: ["+41.2%", "+140.2%", "+10.79%", "12-18%"] },
    { label: "Best For", values: ["All markets", "Bull market", "Conservative", "BTC HODLers"] },
    { label: "Exchanges", values: ["Bybit, BingX, Bitget", "Bybit, BingX, Bitget", "Bybit, BingX", "Bybit, BingX"] },
  ],
};

export default function AlphasOverviewPage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = filter === "all" ? ALPHAS : ALPHAS.filter((a) => a.risk === filter);

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="pt-32 pb-16 section-base border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Chiến lược" : "Strategies"}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4">
              {lang === "vi" ? "Các Alphas của chúng tôi" : "Our Alphas"}
            </h1>
            <p className="text-text-secondary text-base max-w-xl">
              {lang === "vi"
                ? "4 chiến lược quant tự động, mỗi chiến lược được thiết kế cho điều kiện thị trường và khẩu vị rủi ro khác nhau."
                : "4 automated quant strategies, each designed for different market conditions and risk appetites."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter + Cards */}
      <section className="py-16 section-base">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          {/* Filter chips */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-10">
              {RISK_FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm border transition-all duration-200",
                    filter === f.id
                      ? "bg-accent text-bg border-accent"
                      : "bg-surface border-border text-text-secondary hover:text-text-primary hover:border-accent/30"
                  )}
                >
                  {f.label[lang]}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((alpha, i) => (
              <ScrollReveal key={alpha.slug} delay={i * 0.07}>
                <AlphaCard alpha={alpha} lang={lang} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="section-surface border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-8">
              {lang === "vi" ? "So sánh chi tiết" : "Detailed Comparison"}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-4 text-xs uppercase tracking-[0.1em] text-text-secondary font-medium">
                      {lang === "vi" ? "Chỉ số" : "Metric"}
                    </th>
                    {ALPHAS.map((alpha) => (
                      <th key={alpha.slug} className="text-left py-3 px-3 text-xs uppercase tracking-[0.1em] text-text-secondary font-medium min-w-[120px]">
                        {alpha.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS[lang].map((row, i) => (
                    <tr key={i} className="border-b border-border hover:bg-surface transition-colors">
                      <td className="py-3 pr-4 text-text-tertiary text-xs uppercase tracking-[0.08em]">{row.label}</td>
                      {row.values.map((val, j) => (
                        <td key={j} className="py-3 px-3 text-text-primary tabular-nums">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline={lang === "vi" ? "Không biết chọn alpha nào?" : "Not sure which alpha is right for you?"}
        sub={lang === "vi"
          ? "Bắt đầu với Alpha Funding (rủi ro thấp nhất) hoặc Alpha Meta (mọi thị trường)."
          : "Start with Alpha Funding (lowest risk) or Alpha Meta (all markets)."}
        ctaLabel={lang === "vi" ? "Bắt đầu miễn phí" : "Start Free Trial"}
        secondaryLabel={lang === "vi" ? "Nói chuyện với chuyên gia" : "Talk to an Expert"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
