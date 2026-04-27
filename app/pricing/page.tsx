"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Coins, ChartBar, Lightning } from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";
import PricingCard from "@/components/sections/PricingCard";
import ScrollReveal from "@/components/effects/ScrollReveal";
import GlowOrb from "@/components/effects/GlowOrb";
import Accordion from "@/components/ui/Accordion";
import { PRICING_TIERS, FAQ_CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

const PRICING_FAQ_VI = FAQ_CATEGORIES.find((c) => c.id === "payment")!;

export default function PricingPage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [annual, setAnnual] = useState(false);

  const faqItems = PRICING_FAQ_VI.items.map((f) => ({ q: f.q[lang], a: f.a[lang] }));

  const TOKEN_STEPS = {
    vi: [
      { icon: Lightning, label: "Bot hoạt động", desc: "Bot tiêu thụ 24 tokens mỗi ngày khi đang giao dịch" },
      { icon: Coins, label: "Gói tháng / năm", desc: "Tháng = 720 tokens · Năm = 8,640 tokens (cấp toàn bộ ngay)" },
      { icon: ChartBar, label: "Theo dõi & nạp", desc: "Theo dõi tokens còn lại trong dashboard, nạp thêm khi cần" },
    ],
    en: [
      { icon: Lightning, label: "Bot Active", desc: "Bot consumes 24 tokens per day while trading" },
      { icon: Coins, label: "Monthly / Annual", desc: "Monthly = 720 tokens · Annual = 8,640 tokens (all granted immediately)" },
      { icon: ChartBar, label: "Track & Top Up", desc: "Monitor remaining tokens in dashboard, top up as needed" },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 section-base border-b border-border overflow-hidden">
        <GlowOrb className="top-0 left-1/2 -translate-x-1/2" size="xl" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-center">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Giá cả" : "Pricing"}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4">
              {lang === "vi" ? "Đơn giản. Minh bạch. Không ẩn phí." : "Simple. Transparent. No Hidden Fees."}
            </h1>
            <p className="text-text-secondary text-base max-w-xl mx-auto mb-8">
              {lang === "vi"
                ? "Chọn gói phù hợp với vốn của bạn. Tiết kiệm 50% với gói năm."
                : "Choose the plan matching your capital. Save 50% with annual plan."}
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-surface border border-border rounded-lg p-1">
              <button
                onClick={() => setAnnual(false)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm transition-all duration-200",
                  !annual ? "bg-accent text-bg font-medium" : "text-text-secondary hover:text-text-primary"
                )}
              >
                {lang === "vi" ? "Tháng" : "Monthly"}
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm transition-all duration-200 flex items-center gap-2",
                  annual ? "bg-accent text-bg font-medium" : "text-text-secondary hover:text-text-primary"
                )}
              >
                {lang === "vi" ? "Năm" : "Annual"}
                <span className="text-xs bg-success/20 text-success rounded px-1.5 py-0.5">-50%</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section-base py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier, i) => (
              <ScrollReveal key={tier.id} delay={i * 0.08}>
                <PricingCard tier={tier} annual={annual} lang={lang} />
              </ScrollReveal>
            ))}
          </div>

          {/* Discount stacking note */}
          <ScrollReveal delay={0.3}>
            <div className="mt-8 p-4 bg-surface border border-border rounded-xl">
              <p className="text-sm text-text-secondary text-center">
                {lang === "vi"
                  ? "💡 Discount stackable: Gói năm (-50%) + Affiliate link (-50%) = tới 75% off · Hoàn tiền 7 ngày nếu bot chưa giao dịch"
                  : "💡 Stackable discounts: Annual plan (-50%) + Affiliate link (-50%) = up to 75% off · 7-day refund if bot hasn't traded"}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Token System */}
      <section className="section-surface border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Hệ thống token" : "Token System"}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Token hoạt động như thế nào?" : "How Tokens Work"}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOKEN_STEPS[lang].map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-surface border border-border rounded-xl p-6">
                  <div className="p-2 bg-accent/10 rounded-lg w-fit mb-4">
                    <step.icon size={20} className="text-accent" weight="duotone" />
                  </div>
                  <h3 className="text-sm font-semibold text-text-primary mb-2">{step.label}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="mt-6 bg-surface border border-border rounded-xl p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {[
                  { label: lang === "vi" ? "Tokens/ngày" : "Tokens/day", value: "24" },
                  { label: lang === "vi" ? "Gói tháng" : "Monthly plan", value: "720" },
                  { label: lang === "vi" ? "Gói năm" : "Annual plan", value: "8,640" },
                  { label: lang === "vi" ? "Hết hạn" : "Expiry", value: lang === "vi" ? "Không" : "None" },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-xs text-text-secondary uppercase tracking-[0.08em] mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-text-primary tabular-nums">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Enterprise */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <div className="bg-surface border border-border rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-2">Enterprise</p>
                <h2 className="text-xl font-bold text-text-primary mb-2">
                  {lang === "vi" ? "Gói Enterprise — Tùy chỉnh hoàn toàn" : "Enterprise Plan — Fully Custom"}
                </h2>
                <p className="text-text-secondary text-sm max-w-lg">
                  {lang === "vi"
                    ? "$594+/tháng · Max $50K+ · Tất cả alphas · Custom hedging · Báo cáo riêng · Support chuyên dụng. Dành cho quỹ, family office, và nhà đầu tư chuyên nghiệp."
                    : "$594+/month · Max $50K+ · All alphas · Custom hedging · Custom reporting · Dedicated support. For funds, family offices, and professional investors."}
                </p>
              </div>
              <Link
                href="mailto:enterprise@alphaset.io"
                className="shrink-0 flex items-center gap-2 border border-border text-accent px-6 py-3 rounded-lg font-medium hover:bg-surface-elevated transition-all duration-200 text-sm whitespace-nowrap"
              >
                {lang === "vi" ? "Liên hệ ngay" : "Contact Us"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-surface border-b border-border py-16">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-8">
              {lang === "vi" ? "Câu hỏi về giá cả" : "Pricing FAQ"}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-surface border border-border rounded-xl px-6">
              <Accordion items={faqItems} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        headline={lang === "vi" ? "Sẵn sàng bảo vệ lợi thế của bạn?" : "Ready to secure your edge?"}
        sub={lang === "vi"
          ? "Bắt đầu với gói Starter từ $19/tháng. Không cần thẻ tín dụng."
          : "Start with Starter plan from $19/month. No credit card required."}
        ctaLabel={lang === "vi" ? "Bắt đầu miễn phí" : "Start Free Trial"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
