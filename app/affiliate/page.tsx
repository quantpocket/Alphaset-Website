"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Users, Link as LinkIcon, CurrencyDollar, ChartBar, Megaphone, Person } from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";
import ScrollReveal from "@/components/effects/ScrollReveal";
import Accordion from "@/components/ui/Accordion";
import CountUp from "@/components/effects/CountUp";
import GlowOrb from "@/components/effects/GlowOrb";
import { FAQ_CATEGORIES } from "@/lib/data";

const STEPS = {
  vi: [
    { step: "01", title: "Đăng ký", desc: "Tạo tài khoản affiliate miễn phí. Nhận link referral riêng của bạn ngay lập tức." },
    { step: "02", title: "Chia sẻ link", desc: "Chia sẻ link affiliate của bạn cho cộng đồng — TikTok, YouTube, Telegram, Facebook." },
    { step: "03", title: "Nhận hoa hồng", desc: "Kiếm % từ mỗi khoản thanh toán của người dùng bạn giới thiệu. Tự động, hàng tháng." },
  ],
  en: [
    { step: "01", title: "Register", desc: "Create a free affiliate account. Get your unique referral link immediately." },
    { step: "02", title: "Share Your Link", desc: "Share your affiliate link to your community — TikTok, YouTube, Telegram, Facebook." },
    { step: "03", title: "Earn Commission", desc: "Earn % from every payment of users you refer. Automatic, monthly payouts." },
  ],
};

const COMMISSION_TIERS = {
  vi: [
    { tier: "Tier 1", rate: "20%", desc: "Hoa hồng từ người dùng trực tiếp bạn giới thiệu (F1)", color: "border-accent/50 bg-accent/5" },
    { tier: "Tier 2", rate: "15%", desc: "Hoa hồng từ người dùng do affiliate F1 của bạn giới thiệu (F2)", color: "border-border" },
    { tier: "Tier 3", rate: "5%",  desc: "Hoa hồng từ F3 — đa tầng lên đến 3 cấp độ", color: "border-border" },
  ],
  en: [
    { tier: "Tier 1", rate: "20%", desc: "Commission from users you directly refer (F1)", color: "border-accent/50 bg-accent/5" },
    { tier: "Tier 2", rate: "15%", desc: "Commission from users referred by your F1 affiliates (F2)", color: "border-border" },
    { tier: "Tier 3", rate: "5%",  desc: "Commission from F3 — multi-tier up to 3 levels deep", color: "border-border" },
  ],
};

const TARGET_AUDIENCE = {
  vi: [
    { icon: Megaphone, title: "KOL / Creator", desc: "YouTube, TikTok, Twitter về crypto/tài chính. Audience đã quan tâm đến đầu tư." },
    { icon: ChartBar, title: "Trader chuyên nghiệp", desc: "Có network traders, muốn earn thêm bằng cách giới thiệu công cụ bạn dùng." },
    { icon: Users, title: "Community Leader", desc: "Quản lý group Telegram, Facebook, Discord về crypto/tài chính/đầu tư." },
    { icon: Person, title: "Nhà đầu tư thông thường", desc: "Giới thiệu cho bạn bè, người thân. Earn passive income từ network cá nhân." },
  ],
  en: [
    { icon: Megaphone, title: "KOL / Creator", desc: "YouTube, TikTok, Twitter about crypto/finance. Audience already interested in investing." },
    { icon: ChartBar, title: "Professional Trader", desc: "Have a traders network, want to earn more by recommending tools you use." },
    { icon: Users, title: "Community Leader", desc: "Manage Telegram, Facebook, Discord groups about crypto/finance/investing." },
    { icon: Person, title: "Regular Investor", desc: "Refer friends and family. Earn passive income from your personal network." },
  ],
};

export default function AffiliatePage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [referrals, setReferrals] = useState(10);

  // Simple earning calculator: avg Growth plan $99/mo × 20% tier 1
  const monthlyEarning = Math.round(referrals * 99 * 0.2);

  const faqItems = FAQ_CATEGORIES[0].items.slice(0, 3).map((f) => ({ q: f.q[lang], a: f.a[lang] }));

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 section-base border-b border-border overflow-hidden">
        <GlowOrb className="top-0 right-0" size="lg" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">Affiliate</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4">
              {lang === "vi"
                ? "Kiếm thu nhập thụ động với\nAffiliate AlphaSet"
                : "Earn Passive Income with\nAlphaSet Affiliate"}
            </h1>
            <p className="text-text-secondary text-base max-w-xl mb-8">
              {lang === "vi"
                ? "Giới thiệu AlphaSet, nhận hoa hồng đa tầng tới 20%. Tự động. Hàng tháng. Không giới hạn thu nhập."
                : "Refer AlphaSet, earn multi-tier commissions up to 20%. Automatic. Monthly. Unlimited income."}
            </p>
            <Link
              href="/register?ref=affiliate"
              className="inline-flex items-center gap-2 bg-accent text-bg px-6 py-3.5 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200"
            >
              {lang === "vi" ? "Đăng ký Affiliate miễn phí" : "Sign Up Free as Affiliate"}
              <ArrowRight size={16} weight="bold" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Steps */}
      <section className="section-surface border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Đơn giản chỉ 3 bước" : "Simple 3-Step Process"}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS[lang].map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-surface border border-border rounded-xl p-6">
                  <span className="text-xs text-text-tertiary mb-4 block">{step.step}</span>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commission tiers */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Cấu trúc hoa hồng đa tầng" : "Multi-Tier Commission Structure"}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMMISSION_TIERS[lang].map((tier, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className={`bg-surface border rounded-xl p-6 ${tier.color}`}>
                  <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">{tier.tier}</p>
                  <p className="text-4xl font-bold text-accent tabular-nums mb-3">{tier.rate}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{tier.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.2}>
            <p className="text-xs text-text-secondary mt-4">
              {lang === "vi"
                ? "* Hoa hồng tính trên tất cả các sàn đối tác: Bybit/BingX/Bitget (50-60%), Forex/Stock (25-60%)"
                : "* Commission applies on all partner exchanges: Bybit/BingX/Bitget (50-60%), Forex/Stock (25-60%)"}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="section-surface border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-4">
              {lang === "vi" ? "Tính thu nhập tiềm năng" : "Calculate Your Potential Earnings"}
            </h2>
            <p className="text-text-secondary text-sm mb-8">
              {lang === "vi"
                ? "Dựa trên hoa hồng Tier 1 (20%) từ gói Growth trung bình ($99/tháng)"
                : "Based on Tier 1 commission (20%) from average Growth plan ($99/month)"}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="bg-surface border border-border rounded-xl p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <label className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-3 block">
                    {lang === "vi" ? "Số người dùng giới thiệu / tháng" : "Referred users / month"}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={referrals}
                    onChange={(e) => setReferrals(Number(e.target.value))}
                    className="w-full accent-[#81D8D0] mb-2"
                    aria-label="Number of referrals"
                  />
                  <div className="flex justify-between text-xs text-text-tertiary">
                    <span>1</span>
                    <span className="text-accent font-bold text-lg">{referrals}</span>
                    <span>100</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-2">
                    {lang === "vi" ? "Thu nhập ước tính / tháng" : "Estimated monthly earnings"}
                  </p>
                  <p className="text-5xl font-bold text-success tabular-nums">
                    ${monthlyEarning.toLocaleString()}
                  </p>
                  <p className="text-text-secondary text-sm mt-2">
                    ≈ {(monthlyEarning * 25000).toLocaleString("vi-VN")} VND
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Target audience */}
      <section className="section-base border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-10">
              {lang === "vi" ? "Phù hợp với bạn không?" : "Is This Right For You?"}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TARGET_AUDIENCE[lang].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.07}>
                <div className="bg-surface border border-border rounded-xl p-6 flex gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg h-fit shrink-0">
                    <item.icon size={18} className="text-accent" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary mb-1">{item.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-surface border-b border-border py-16">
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
        headline={lang === "vi" ? "Sẵn sàng kiếm thu nhập thụ động?" : "Ready to earn passive income?"}
        sub={lang === "vi"
          ? "Đăng ký affiliate miễn phí ngay hôm nay. Bắt đầu kiếm tiền trong 5 phút."
          : "Sign up as affiliate for free today. Start earning in 5 minutes."}
        ctaLabel={lang === "vi" ? "Đăng ký ngay" : "Sign Up Now"}
        lang={lang}
      />

      <Footer lang={lang} />
    </div>
  );
}
