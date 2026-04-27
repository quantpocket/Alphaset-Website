"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Lightning, ArrowsLeftRight, ChartLine, Check } from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AlphaCard from "@/components/sections/AlphaCard";
import CTASection from "@/components/sections/CTASection";
import ScrollReveal from "@/components/effects/ScrollReveal";
import StaggerGrid from "@/components/effects/StaggerGrid";
import CountUp from "@/components/effects/CountUp";
import GlowOrb from "@/components/effects/GlowOrb";
import FloatingGrid from "@/components/effects/FloatingGrid";
import { ALPHAS, PRICING_TIERS, FAQ_CATEGORIES, STATS } from "@/lib/data";
import PricingCard from "@/components/sections/PricingCard";
import Accordion from "@/components/ui/Accordion";

const EXCHANGE_NAMES = ["Bybit", "BingX", "Bitget", "Binance", "ONUS"];

const HOW_IT_WORKS = {
  vi: [
    { step: "01", title: "Chọn Alpha", desc: "Chọn chiến lược phù hợp với mức vốn và khẩu vị rủi ro của bạn" },
    { step: "02", title: "Kết nối sàn", desc: "Kết nối API sàn giao dịch (chỉ quyền giao dịch, KHÔNG rút tiền)" },
    { step: "03", title: "Bot giao dịch 24/7", desc: "Thuật toán quant tự động xử lý tất cả — bạn không cần làm gì thêm" },
  ],
  en: [
    { step: "01", title: "Choose Alpha", desc: "Select the strategy matching your capital and risk appetite" },
    { step: "02", title: "Connect Exchange", desc: "Connect exchange API (trade permissions only, NO withdrawals)" },
    { step: "03", title: "Bot Trades 24/7", desc: "Quant algorithms handle everything automatically — nothing more to do" },
  ],
};

export default function LandingPage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");

  const topFAQs = FAQ_CATEGORIES[0].items.slice(0, 4).map((item) => ({
    q: item.q[lang],
    a: item.a[lang],
  }));

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden section-base">
        <FloatingGrid />
        <GlowOrb className="-top-32 -right-32" size="xl" />
        <GlowOrb className="bottom-0 -left-32" color="success" size="lg" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 pt-24 pb-16 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-surface border border-border rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  {lang === "vi" ? "Bot đang hoạt động 24/7" : "Bot running 24/7"}
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary tracking-tighter leading-none mb-6">
                Set your alpha.<br /><span className="text-text-secondary">Let the quants</span><br />do the rest.
              </h1>

              <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-lg mb-8">
                {lang === "vi"
                  ? "Chiến lược quant tự động cấp tổ chức. Non-custodial. Từ $500. Bot giao dịch 24/7 trong khi bạn sống cuộc sống của mình."
                  : "Institutional-grade automated quant strategies. Non-custodial. From $500. Bot trades 24/7 while you live your life."}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 bg-accent text-bg px-6 py-3.5 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200"
                >
                  {lang === "vi" ? "Bắt đầu miễn phí" : "Start Free Trial"}
                  <ArrowRight size={16} weight="bold" />
                </Link>
                <Link
                  href="/alphas"
                  className="flex items-center justify-center gap-2 border border-border text-accent px-6 py-3.5 rounded-lg font-medium hover:bg-surface-elevated transition-all duration-200"
                >
                  {lang === "vi" ? "Xem các Alphas" : "Explore Alphas"}
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <ShieldCheck size={14} className="text-success" weight="fill" />
                  Non-Custodial
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Check size={14} className="text-success" weight="bold" />
                  {lang === "vi" ? "Không rút tiền" : "No Withdrawal Access"}
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Lightning size={14} className="text-accent" weight="fill" />
                  99.9% Uptime
                </div>
              </div>
            </div>

            {/* Right — Live PnL card */}
            <div className="relative">
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-1">Alpha Meta — Portfolio</p>
                    <p className="text-2xl font-bold text-text-primary tabular-nums">$24,735.08</p>
                  </div>
                  <span className="bg-success/10 text-success text-xs px-2.5 py-1 rounded-md font-medium">
                    +41.2%
                  </span>
                </div>

                {/* Mini sparkline */}
                <div className="flex items-end gap-1 h-16 mb-4">
                  {[68, 72, 69, 78, 74, 82, 79, 88, 85, 91, 89, 96].map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm"
                      style={{
                        height: `${v}%`,
                        backgroundColor: i === 11 ? "#81D8D0" : "rgba(129,216,208,0.25)",
                      }}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-[0.08em] mb-1">Sharpe</p>
                    <p className="text-sm font-bold text-text-primary tabular-nums">1.94</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-[0.08em] mb-1">Max DD</p>
                    <p className="text-sm font-bold text-error tabular-nums">-6.2%</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-[0.08em] mb-1">{lang === "vi" ? "Giao dịch" : "Trades"}</p>
                    <p className="text-sm font-bold text-text-primary tabular-nums">3,847</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-3 -right-3 bg-surface-elevated border border-border rounded-lg px-3 py-2 text-xs text-text-secondary flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-success" weight="fill" />
                {lang === "vi" ? "Tiền nằm trên Bybit của bạn" : "Funds stay on your Bybit"}
              </div>
            </div>
          </div>

          {/* Exchange logos */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-xs uppercase tracking-[0.12em] text-text-tertiary mb-4">
              {lang === "vi" ? "Hỗ trợ sàn giao dịch" : "Supported Exchanges"}
            </p>
            <div className="flex flex-wrap gap-3">
              {EXCHANGE_NAMES.map((name) => (
                <span
                  key={name}
                  className="text-sm text-text-secondary bg-surface border border-border rounded-lg px-4 py-2 hover:text-text-primary hover:border-accent/30 transition-colors"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="section-surface border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Alpha Strategies", value: STATS.alphas, suffix: "", decimals: 0 },
              { label: "Sub-strategies", value: STATS.subStrategies, suffix: "+", decimals: 0 },
              { label: lang === "vi" ? "Khối lượng giao dịch" : "Trading Volume", value: 10, suffix: "M+", prefix: "$", decimals: 0 },
              { label: "Uptime", value: 99.9, suffix: "%", decimals: 1 },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-text-primary">
                    <CountUp
                      end={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Alpha Overview ────────────────────────────────────── */}
      <section className="section-base py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
                  {lang === "vi" ? "Chiến lược" : "Strategies"}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
                  {lang === "vi" ? "4 Alphas. Mọi thị trường." : "4 Alphas. Every Market."}
                </h2>
              </div>
              <Link
                href="/alphas"
                className="text-sm text-accent hover:text-accent/80 flex items-center gap-1.5 transition-colors shrink-0"
              >
                {lang === "vi" ? "So sánh tất cả" : "Compare all"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ALPHAS.map((alpha) => (
              <AlphaCard key={alpha.slug} alpha={alpha} lang={lang} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────── */}
      <section className="section-surface border-y border-border py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Cách hoạt động" : "How It Works"}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-12">
              {lang === "vi" ? "3 bước. Xong." : "3 Steps. Done."}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS[lang].map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-surface border border-border rounded-xl p-6">
                  <span className="text-xs font-mono text-text-tertiary mb-4 block">{step.step}</span>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ────────────────────────────────────── */}
      <section className="section-base py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
                  {lang === "vi" ? "Giá cả" : "Pricing"}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
                  {lang === "vi" ? "Đơn giản. Minh bạch." : "Simple. Transparent."}
                </h2>
              </div>
              <Link href="/pricing" className="text-sm text-accent hover:text-accent/80 flex items-center gap-1.5 transition-colors shrink-0">
                {lang === "vi" ? "Xem chi tiết" : "See full pricing"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRICING_TIERS.map((tier, i) => (
              <ScrollReveal key={tier.id} delay={i * 0.08}>
                <PricingCard tier={tier} lang={lang} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.2}>
            <p className="text-center text-sm text-text-secondary mt-6">
              {lang === "vi"
                ? "Tiết kiệm 50% với gói năm · Stackable affiliate discount · Hoàn tiền 7 ngày"
                : "Save 50% with annual plan · Stackable affiliate discount · 7-day refund policy"}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Trust / Non-custodial ─────────────────────────────── */}
      <section className="section-surface border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
                {lang === "vi" ? "Bảo mật" : "Security"}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-6">
                {lang === "vi" ? "Tiền của bạn. Luôn trên sàn của bạn." : "Your funds. Always on your exchange."}
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-lg">
                {lang === "vi"
                  ? "AlphaSet là nền tảng 100% non-custodial. API key chỉ có quyền giao dịch — không bao giờ rút tiền."
                  : "AlphaSet is 100% non-custodial. API keys have trade-only permissions — never withdrawal."}
              </p>
              <ul className="space-y-3">
                {[
                  { icon: ShieldCheck, text: lang === "vi" ? "Non-custodial — tiền không bao giờ rời sàn" : "Non-custodial — funds never leave exchange" },
                  { icon: ArrowsLeftRight, text: lang === "vi" ? "API chỉ quyền giao dịch, KHÔNG rút tiền" : "API has trade-only permissions, NO withdrawals" },
                  { icon: Lightning, text: lang === "vi" ? "API key mã hóa AES-256 end-to-end" : "API keys encrypted with AES-256 end-to-end" },
                  { icon: ChartLine, text: lang === "vi" ? "Server 24/7 — 99.9% uptime" : "24/7 servers — 99.9% uptime" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <item.icon size={16} className="text-success mt-0.5 shrink-0" weight="fill" />
                    <span className="text-text-secondary">{item.text}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div className="bg-surface border border-border rounded-xl p-6">
                <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-6 text-center">
                  {lang === "vi" ? "Mô hình non-custodial" : "Non-custodial model"}
                </p>
                <div className="flex flex-col items-center gap-3">
                  {[
                    { label: lang === "vi" ? "Bạn (User)" : "You (User)", bg: "bg-accent/5 border-accent/40" },
                    { label: "↕  Trade-only API", bg: "border-transparent", small: true },
                    { label: lang === "vi" ? "Sàn giao dịch (Bybit / BingX)" : "Exchange (Bybit / BingX)", bg: "bg-success/5 border-success/40" },
                    { label: "↕  AlphaSet API only", bg: "border-transparent", small: true },
                    { label: "AlphaSet Bot", bg: "bg-surface-elevated border-border" },
                  ].map((node, i) => (
                    <div
                      key={i}
                      className={`w-full text-center px-4 py-3 rounded-lg border text-sm ${node.small ? "text-text-tertiary text-xs border-transparent py-0" : "text-text-primary"} ${node.bg}`}
                    >
                      {node.label}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-surface-elevated rounded-lg border border-border">
                  <p className="text-xs text-success text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck size={12} weight="fill" />
                    {lang === "vi" ? "AlphaSet KHÔNG có quyền rút tiền" : "AlphaSet has NO withdrawal access"}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── FAQ Preview ─────────────────────────────────────────── */}
      <section className="section-base py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-2 text-center">
              {lang === "vi" ? "Câu hỏi thường gặp" : "Frequently Asked Questions"}
            </h2>
            <p className="text-text-secondary text-sm text-center mb-10">
              {lang === "vi"
                ? "Chưa tìm thấy câu trả lời? Xem FAQ đầy đủ hoặc liên hệ chúng tôi."
                : "Can't find your answer? See the full FAQ or contact us."}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-surface border border-border rounded-xl px-6">
              <Accordion items={topFAQs} />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="text-center mt-6">
              <Link href="/faq" className="text-sm text-accent hover:text-accent/80 flex items-center gap-1.5 justify-center transition-colors">
                {lang === "vi" ? "Xem tất cả câu hỏi" : "View all questions"}
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        headline={lang === "vi" ? "Sẵn sàng set your alpha?" : "Ready to set your alpha?"}
        sub={lang === "vi"
          ? "Bắt đầu miễn phí hôm nay. Bot giao dịch 24/7. Tiền luôn trên sàn của bạn."
          : "Start free today. Bot trades 24/7. Funds always on your exchange."}
        ctaLabel={lang === "vi" ? "Bắt đầu miễn phí" : "Start Free Trial"}
        secondaryLabel={lang === "vi" ? "Xem giá cả" : "View Pricing"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
