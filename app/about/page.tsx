"use client";

import { useState } from "react";
import { ShieldCheck, ArrowsLeftRight, Lock, Lightning } from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";
import ScrollReveal from "@/components/effects/ScrollReveal";
import CountUp from "@/components/effects/CountUp";
import GlowOrb from "@/components/effects/GlowOrb";
import FloatingGrid from "@/components/effects/FloatingGrid";
import { STATS } from "@/lib/data";

export default function AboutPage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 section-base border-b border-border overflow-hidden">
        <FloatingGrid />
        <GlowOrb className="-top-20 left-1/2 -translate-x-1/2" size="xl" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Về chúng tôi" : "About"}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tighter mb-6 max-w-3xl">
              {lang === "vi"
                ? "Giao dịch thông minh hơn. Tự động hơn."
                : "Trade Smarter. More Automated."}
            </h1>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
              {lang === "vi"
                ? "AlphaSet cung cấp chiến lược quant cấp tổ chức cho mọi nhà đầu tư cá nhân — không cần kinh nghiệm, không cần theo dõi thị trường 24/7."
                : "AlphaSet provides institutional-grade quant strategies for every individual investor — no experience needed, no need to monitor markets 24/7."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="section-surface border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
                {lang === "vi" ? "Sứ mệnh" : "Mission"}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-6">
                {lang === "vi"
                  ? "Dân chủ hóa giao dịch quant"
                  : "Democratizing Quant Trading"}
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                {lang === "vi"
                  ? "Chúng tôi tin rằng mọi nhà đầu tư đều xứng đáng có quyền truy cập vào các chiến lược giao dịch cấp tổ chức — không chỉ các quỹ hedge fund với hàng triệu dollar."
                  : "We believe every investor deserves access to institutional-grade trading strategies — not just hedge funds with millions of dollars."}
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                {lang === "vi"
                  ? "AlphaSet được xây dựng để thu hẹp khoảng cách này. Thuật toán của chúng tôi — được kiểm thử nghiêm ngặt, vận hành 24/7 — làm việc cho bạn trong khi bạn sống cuộc sống của mình."
                  : "AlphaSet was built to close this gap. Our algorithms — rigorously tested, running 24/7 — work for you while you live your life."}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="space-y-4">
                {[
                  {
                    title: lang === "vi" ? "Strategy-as-a-Service" : "Strategy-as-a-Service",
                    desc: lang === "vi"
                      ? "Bạn không cần học trading. Bạn chỉ cần chọn chiến lược phù hợp với mục tiêu của mình."
                      : "You don't need to learn trading. Just choose the strategy matching your goals.",
                  },
                  {
                    title: lang === "vi" ? "Quant-Driven, Not Opinion-Driven" : "Quant-Driven, Not Opinion-Driven",
                    desc: lang === "vi"
                      ? "Mọi quyết định giao dịch dựa trên dữ liệu và thuật toán — không có yếu tố cảm xúc, không có 'dự đoán thị trường'."
                      : "Every trading decision is based on data and algorithms — no emotions, no market predictions.",
                  },
                  {
                    title: lang === "vi" ? "Non-Custodial by Design" : "Non-Custodial by Design",
                    desc: lang === "vi"
                      ? "Kiến trúc hệ thống đảm bảo tiền của bạn không bao giờ rời sàn giao dịch."
                      : "System architecture ensures your funds never leave the exchange.",
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-surface border border-border rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-text-primary mb-2">{item.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: lang === "vi" ? "Alpha Strategies" : "Alpha Strategies", end: STATS.alphas, suffix: "", decimals: 0 },
              { label: lang === "vi" ? "Sub-strategies" : "Sub-strategies", end: STATS.subStrategies, suffix: "+", decimals: 0 },
              { label: lang === "vi" ? "Sàn hỗ trợ" : "Exchanges", end: STATS.exchanges, suffix: "", decimals: 0 },
              { label: "Uptime", end: 99.9, suffix: "%", decimals: 1 },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.07}>
                <div className="bg-surface border border-border rounded-xl p-5">
                  <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-text-primary">
                    <CountUp end={stat.end} suffix={stat.suffix} decimals={stat.decimals} />
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Non-custodial model */}
      <section className="section-surface border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Mô hình bảo mật" : "Security Model"}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-4">
              {lang === "vi" ? "Non-Custodial — Thiết kế từ đầu" : "Non-Custodial — Built From The Ground Up"}
            </h2>
            <p className="text-text-secondary text-sm max-w-2xl mb-10">
              {lang === "vi"
                ? "Mỗi quyết định kiến trúc của AlphaSet được thiết kế để đảm bảo tiền của bạn luôn nằm trong tầm kiểm soát của bạn."
                : "Every architectural decision at AlphaSet is designed to ensure your funds always remain in your control."}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: lang === "vi" ? "Funds on your exchange" : "Funds on your exchange",
                desc: lang === "vi"
                  ? "Tiền của bạn luôn nằm trên sàn giao dịch bạn chọn — không bao giờ chuyển sang ví của chúng tôi."
                  : "Your funds always stay on your chosen exchange — never transferred to our wallets.",
              },
              {
                icon: ArrowsLeftRight,
                title: lang === "vi" ? "Trade-only API" : "Trade-only API",
                desc: lang === "vi"
                  ? "API key chỉ có quyền giao dịch. Không có quyền rút tiền, không có quyền chuyển khoản."
                  : "API keys have trade permissions only. No withdrawal permissions, no transfer permissions.",
              },
              {
                icon: Lock,
                title: lang === "vi" ? "AES-256 Encryption" : "AES-256 Encryption",
                desc: lang === "vi"
                  ? "API key được mã hóa end-to-end bằng AES-256. Nhân viên AlphaSet không thể xem."
                  : "API keys encrypted end-to-end with AES-256. AlphaSet employees cannot view them.",
              },
              {
                icon: Lightning,
                title: lang === "vi" ? "Auto-close on incident" : "Auto-close on incident",
                desc: lang === "vi"
                  ? "Nếu server gặp sự cố, hệ thống tự động đóng tất cả vị thế để bảo vệ vốn."
                  : "If a server incident occurs, the system auto-closes all positions to protect capital.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-surface border border-border rounded-xl p-6">
                  <div className="p-2 bg-success/10 rounded-lg w-fit mb-4">
                    <item.icon size={18} className="text-success" weight="duotone" />
                  </div>
                  <h3 className="text-sm font-semibold text-text-primary mb-2">{item.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-6">
              {lang === "vi" ? "Sàn đối tác" : "Exchange Partners"}
            </p>
            <div className="flex flex-wrap gap-3">
              {["Bybit", "BingX", "Bitget", "Binance", "ONUS"].map((name) => (
                <div key={name} className="bg-surface border border-border rounded-xl px-6 py-4 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent/30 transition-colors">
                  {name}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        headline={lang === "vi" ? "Sẵn sàng bắt đầu?" : "Ready to get started?"}
        sub={lang === "vi"
          ? "Tham gia cùng hàng nghìn nhà đầu tư đã dùng AlphaSet để tự động hóa danh mục của họ."
          : "Join thousands of investors already using AlphaSet to automate their portfolio."}
        ctaLabel={lang === "vi" ? "Bắt đầu miễn phí" : "Start Free Trial"}
        secondaryLabel={lang === "vi" ? "Xem các Alphas" : "Explore Alphas"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
