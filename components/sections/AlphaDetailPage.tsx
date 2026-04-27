"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import * as PhosphorIcons from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";
import PerformanceChart from "@/components/sections/PerformanceChart";
import ScrollReveal from "@/components/effects/ScrollReveal";
import Badge from "@/components/ui/Badge";
import Accordion from "@/components/ui/Accordion";
import GlowOrb from "@/components/effects/GlowOrb";
import { type Alpha } from "@/lib/data";

interface AlphaDetailPageProps {
  alpha: Alpha;
}

function getIcon(name: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (PhosphorIcons as any)[name];
  if (!Icon) return PhosphorIcons.Star;
  return Icon;
}

export default function AlphaDetailPage({ alpha }: AlphaDetailPageProps) {
  const [lang, setLang] = useState<"vi" | "en">("vi");

  const faqItems = alpha.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }));

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 section-base border-b border-border overflow-hidden">
        <GlowOrb className="-top-20 -right-20" size="lg" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8">
          {/* Breadcrumb */}
          <Link
            href="/alphas"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-6 transition-colors"
          >
            <ArrowLeft size={14} />
            {lang === "vi" ? "Tất cả Alphas" : "All Alphas"}
          </Link>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant={alpha.badgeColor}>{alpha.typeLabel[lang]}</Badge>
                <Badge variant="neutral">{alpha.riskLabel[lang]}</Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-3">
                {alpha.name}
              </h1>
              <p className="text-accent text-base font-medium mb-4">{alpha.tagline[lang]}</p>
              <p className="text-text-secondary text-sm leading-relaxed max-w-xl mb-8">
                {alpha.description[lang]}
              </p>
              <div className="flex gap-3">
                <Link
                  href="/register"
                  className="flex items-center gap-2 bg-accent text-bg px-6 py-3 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200 text-sm"
                >
                  {lang === "vi" ? "Bắt đầu ngay" : "Get Started"}
                  <ArrowRight size={14} weight="bold" />
                </Link>
                <Link
                  href="/pricing"
                  className="flex items-center gap-2 border border-border text-accent px-6 py-3 rounded-lg font-medium hover:bg-surface-elevated transition-all duration-200 text-sm"
                >
                  {lang === "vi" ? "Xem giá cả" : "View Pricing"}
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: alpha.roiLabel[lang], value: alpha.roi, color: "text-success" },
                { label: "Sharpe Ratio", value: alpha.sharpe, color: "text-text-primary" },
                { label: lang === "vi" ? "Vốn tối thiểu" : "Min Capital", value: alpha.minCapital[lang], color: "text-text-primary" },
                { label: lang === "vi" ? "Rủi ro" : "Risk Level", value: alpha.riskLabel[lang], color: "text-text-primary" },
              ].map((stat, i) => (
                <div key={i} className="bg-surface border border-border rounded-xl p-4">
                  <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">{stat.label}</p>
                  <p className={`text-xl font-bold tabular-nums ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-surface border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
                {lang === "vi" ? "Về chiến lược" : "About This Strategy"}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-4">
                {lang === "vi" ? `Về ${alpha.name}` : `About ${alpha.name}`}
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                {alpha.description[lang]}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck size={16} className="text-success" weight="fill" />
                  <span className="text-sm font-medium text-text-primary">
                    {lang === "vi" ? "Non-Custodial" : "Non-Custodial"}
                  </span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {lang === "vi"
                    ? "Tiền của bạn luôn nằm trên sàn giao dịch. AlphaSet chỉ có quyền giao dịch — không bao giờ rút tiền từ tài khoản của bạn."
                    : "Your funds always stay on the exchange. AlphaSet only has trading permissions — never withdraws from your account."}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-base border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Cách hoạt động" : "How It Works"}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Quy trình tự động" : "Automated Process"}
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-4">
            {alpha.howItWorks[lang].map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="flex gap-4 bg-surface border border-border rounded-xl p-5">
                  <span className="text-accent font-bold text-lg tabular-nums shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-sm text-text-secondary leading-relaxed">{step}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-surface border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Lợi ích" : "Key Benefits"}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Tại sao chọn " + alpha.name + "?" : "Why Choose " + alpha.name + "?"}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {alpha.benefits.map((benefit, i) => {
              const Icon = getIcon(benefit.icon);
              return (
                <ScrollReveal key={i} delay={i * 0.07}>
                  <div className="bg-surface border border-border rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-accent/10 rounded-lg shrink-0">
                        <Icon size={18} className="text-accent" weight="duotone" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-text-primary mb-1">{benefit.title[lang]}</h3>
                        <p className="text-xs text-text-secondary leading-relaxed">{benefit.desc[lang]}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Performance */}
      <section className="section-base border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Hiệu suất" : "Performance"}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-8">
              {lang === "vi" ? "Hiệu suất lịch sử (12 tháng)" : "Historical Performance (12 months)"}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-surface border border-border rounded-xl p-6">
              <PerformanceChart data={alpha.chartData} lang={lang} showGrid />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Exchanges */}
      <section className="section-surface border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">
              {lang === "vi" ? "Sàn hỗ trợ" : "Supported Exchanges"}
            </p>
            <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-8">
              {lang === "vi" ? "Giao dịch trên các sàn này" : "Trade on These Exchanges"}
            </h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {alpha.exchanges.map((ex) => (
              <div key={ex} className="bg-surface border border-border rounded-xl px-6 py-4 text-sm font-medium text-text-primary hover:border-accent/30 transition-colors">
                {ex}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-8">
              {lang === "vi" ? "Câu hỏi thường gặp" : "FAQ"}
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
        headline={lang === "vi" ? `Sẵn sàng kích hoạt ${alpha.name}?` : `Ready to activate ${alpha.name}?`}
        sub={lang === "vi"
          ? `Bắt đầu với ${alpha.minCapital[lang]}. Bot giao dịch 24/7. Non-custodial.`
          : `Start with ${alpha.minCapital[lang]}. Bot trades 24/7. Non-custodial.`}
        ctaLabel={lang === "vi" ? "Bắt đầu ngay" : "Get Started"}
        secondaryLabel={lang === "vi" ? "Xem giá cả" : "View Pricing"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
