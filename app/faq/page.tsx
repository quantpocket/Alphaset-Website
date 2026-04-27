"use client";

import { useState } from "react";
import Link from "next/link";
import { ChatCircle, Envelope, WarningCircle } from "@phosphor-icons/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/effects/ScrollReveal";
import Accordion from "@/components/ui/Accordion";
import { FAQ_CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [activeCategory, setActiveCategory] = useState("overview");

  const currentCategory = FAQ_CATEGORIES.find((c) => c.id === activeCategory)!;
  const faqItems = currentCategory.items.map((f) => ({ q: f.q[lang], a: f.a[lang] }));

  return (
    <div className="min-h-[100dvh] bg-bg">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="pt-32 pb-12 section-base border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-3">FAQ</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4">
              {lang === "vi" ? "Câu hỏi thường gặp" : "Frequently Asked Questions"}
            </h1>
            <p className="text-text-secondary text-base max-w-xl">
              {lang === "vi"
                ? "Tìm câu trả lời cho mọi thắc mắc về AlphaSet, các chiến lược, bảo mật và thanh toán."
                : "Find answers to all your questions about AlphaSet, strategies, security, and payments."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category tabs + FAQ content */}
      <section className="section-surface py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          {/* Category pills */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-10">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm border transition-all duration-200",
                    activeCategory === cat.id
                      ? "bg-accent text-bg border-accent font-medium"
                      : "bg-surface border-border text-text-secondary hover:text-text-primary hover:border-accent/30"
                  )}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="hidden md:block">
              <p className="text-xs uppercase tracking-[0.1em] text-text-secondary mb-4">
                {lang === "vi" ? "Danh mục" : "Categories"}
              </p>
              <nav className="space-y-1">
                {FAQ_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200",
                      activeCategory === cat.id
                        ? "text-accent bg-surface border border-border"
                        : "text-text-secondary hover:text-text-primary hover:bg-surface"
                    )}
                  >
                    {cat.label[lang]}
                  </button>
                ))}
              </nav>
            </aside>

            {/* FAQ list */}
            <div className="md:col-span-3">
              <ScrollReveal>
                <h2 className="text-xl font-bold text-text-primary mb-6">
                  {currentCategory.label[lang]}
                </h2>
                <div className="bg-surface border border-border rounded-xl px-6">
                  <Accordion items={faqItems} />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Risk warning */}
      <section className="section-base border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <div className="bg-surface border border-warning/30 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <WarningCircle size={20} className="text-warning mt-0.5 shrink-0" weight="fill" />
                <div>
                  <h3 className="text-sm font-semibold text-warning mb-2">
                    {lang === "vi" ? "Cảnh báo rủi ro quan trọng" : "Important Risk Warning"}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {lang === "vi"
                      ? "Giao dịch tự động và đầu tư vào thị trường tài chính luôn tiềm ẩn rủi ro đáng kể, bao gồm khả năng mất toàn bộ vốn đầu tư. Hiệu suất trong quá khứ không đảm bảo kết quả tương lai. Giá trị đầu tư có thể tăng hoặc giảm. Chỉ đầu tư số tiền bạn có thể chấp nhận mất. AlphaSet không phải là công ty quản lý quỹ được cấp phép và không cung cấp tư vấn đầu tư. Hãy tham khảo tư vấn tài chính độc lập trước khi đưa ra quyết định đầu tư."
                      : "Automated trading and investing in financial markets always involves significant risk, including the potential loss of all invested capital. Past performance does not guarantee future results. Investment values may rise or fall. Only invest money you can afford to lose. AlphaSet is not a licensed fund management company and does not provide investment advice. Consult an independent financial advisor before making investment decisions."}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-surface border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-text-primary mb-3">
              {lang === "vi" ? "Vẫn còn thắc mắc?" : "Still have questions?"}
            </h2>
            <p className="text-text-secondary text-sm mb-8 max-w-lg mx-auto">
              {lang === "vi"
                ? "Đội ngũ hỗ trợ của chúng tôi sẵn sàng giúp đỡ. Phản hồi trong vòng 24 giờ làm việc."
                : "Our support team is ready to help. Response within 24 business hours."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="https://t.me/alphaset_support"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-accent text-bg px-6 py-3 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200 text-sm"
              >
                <ChatCircle size={16} weight="fill" />
                {lang === "vi" ? "Chat với chúng tôi" : "Chat with Us"}
              </Link>
              <a
                href="mailto:support@alphaset.io"
                className="flex items-center gap-2 border border-border text-accent px-6 py-3 rounded-lg font-medium hover:bg-surface-elevated transition-all duration-200 text-sm"
              >
                <Envelope size={16} />
                support@alphaset.io
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
