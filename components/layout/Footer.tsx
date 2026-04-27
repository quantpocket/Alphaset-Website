import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

const FOOTER_LINKS = {
  product: {
    title: { vi: "Sản phẩm", en: "Product" },
    links: [
      { href: "/alphas", label: { vi: "Alphas", en: "Alphas" } },
      { href: "/alphas/alpha-meta", label: { vi: "Alpha Meta", en: "Alpha Meta" } },
      { href: "/alphas/alpha-index", label: { vi: "Alpha Index", en: "Alpha Index" } },
      { href: "/alphas/alpha-funding", label: { vi: "Alpha Funding", en: "Alpha Funding" } },
      { href: "/alphas/alpha-bitcoin", label: { vi: "Alpha Bitcoin", en: "Alpha Bitcoin" } },
      { href: "/pricing", label: { vi: "Giá cả", en: "Pricing" } },
    ],
  },
  company: {
    title: { vi: "Công ty", en: "Company" },
    links: [
      { href: "/about", label: { vi: "Về chúng tôi", en: "About" } },
      { href: "/affiliate", label: { vi: "Affiliate", en: "Affiliate" } },
      { href: "/faq", label: { vi: "FAQ", en: "FAQ" } },
    ],
  },
  legal: {
    title: { vi: "Pháp lý", en: "Legal" },
    links: [
      { href: "/terms", label: { vi: "Điều khoản sử dụng", en: "Terms of Service" } },
      { href: "/privacy", label: { vi: "Chính sách bảo mật", en: "Privacy Policy" } },
      { href: "/risk", label: { vi: "Cảnh báo rủi ro", en: "Risk Disclosure" } },
    ],
  },
  connect: {
    title: { vi: "Kết nối", en: "Connect" },
    links: [
      { href: "https://t.me/alphaset", label: { vi: "Telegram", en: "Telegram" }, external: true },
      { href: "https://twitter.com/alphaset", label: { vi: "Twitter/X", en: "Twitter/X" }, external: true },
      { href: "mailto:support@alphaset.io", label: { vi: "support@alphaset.io", en: "support@alphaset.io" }, external: true },
    ],
  },
};

const EXCHANGE_NAMES = ["Bybit", "BingX", "Bitget", "Binance", "ONUS"];

interface FooterProps {
  lang?: "vi" | "en";
}

export default function Footer({ lang = "vi" }: FooterProps) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center text-bg font-bold text-sm">
                A
              </div>
              <span className="text-text-primary font-semibold">AlphaSet</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-[180px]">
              {lang === "vi"
                ? "Chiến lược quant cấp tổ chức. Dành cho mọi nhà đầu tư."
                : "Institutional-grade quant strategies. For every investor."}
            </p>
            {/* Exchanges */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.1em] text-text-tertiary mb-3">
                {lang === "vi" ? "Sàn hỗ trợ" : "Supported Exchanges"}
              </p>
              <div className="flex flex-wrap gap-2">
                {EXCHANGE_NAMES.map((name) => (
                  <span
                    key={name}
                    className="text-xs text-text-secondary bg-surface-elevated border border-border rounded px-2 py-0.5"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([key, section]) => (
            <div key={key}>
              <h3 className="text-xs uppercase tracking-[0.1em] text-text-secondary font-medium mb-4">
                {section.title[lang]}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1"
                      >
                        {link.label[lang]}
                        <ArrowUpRight size={11} className="opacity-50" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                      >
                        {link.label[lang]}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Risk disclaimer */}
        <div className="border-t border-border pt-8 mb-6">
          <p className="text-xs text-text-tertiary leading-relaxed max-w-4xl">
            {lang === "vi"
              ? "⚠️ Cảnh báo rủi ro: Hiệu suất trong quá khứ không đảm bảo kết quả tương lai. Giao dịch tự động tiềm ẩn rủi ro đáng kể, bao gồm khả năng mất toàn bộ vốn đầu tư. Chỉ đầu tư số tiền bạn có thể chấp nhận mất. AlphaSet không phải là công ty quản lý quỹ được cấp phép. Không phải tư vấn đầu tư."
              : "⚠️ Risk Warning: Past performance does not guarantee future results. Automated trading involves substantial risk, including the potential loss of all invested capital. Only invest money you can afford to lose. AlphaSet is not a licensed fund management company. Not investment advice."}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-text-tertiary">
          <p>© 2026 AlphaSet. {lang === "vi" ? "Bảo lưu mọi quyền." : "All rights reserved."}</p>
          <div className="flex items-center gap-1 bg-surface-elevated border border-border rounded-md px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
            <span>{lang === "vi" ? "Non-Custodial — Tiền luôn nằm trên sàn của bạn" : "Non-Custodial — Funds always stay on your exchange"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
