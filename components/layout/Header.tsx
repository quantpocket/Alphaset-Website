"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: { vi: "Trang chủ", en: "Home" } },
  { href: "/alphas", label: { vi: "Alphas", en: "Alphas" } },
  { href: "/pricing", label: { vi: "Giá", en: "Pricing" } },
  { href: "/affiliate", label: { vi: "Affiliate", en: "Affiliate" } },
  { href: "/about", label: { vi: "Về chúng tôi", en: "About" } },
];

interface HeaderProps {
  lang?: "vi" | "en";
  onLangChange?: (lang: "vi" | "en") => void;
}

export default function Header({ lang = "vi", onLangChange }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-bg/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 group"
            aria-label="AlphaSet Home"
          >
            <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center text-bg font-bold text-sm select-none">
              A
            </div>
            <span className="text-text-primary font-semibold text-base tracking-tight">
              AlphaSet
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm rounded-md transition-colors duration-200",
                  isActive(link.href)
                    ? "text-accent"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <span
                  className={cn(
                    "relative",
                    isActive(link.href) &&
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-accent"
                  )}
                >
                  {link.label[lang]}
                </span>
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={() => onLangChange?.(lang === "vi" ? "en" : "vi")}
              className="text-xs text-text-secondary hover:text-text-primary transition-colors px-2 py-1 border border-border rounded-md hover:border-accent/50"
              aria-label="Toggle language"
            >
              {lang === "vi" ? "EN" : "VI"}
            </button>

            {/* CTA */}
            <Link
              href="/pricing"
              className="flex items-center gap-1.5 bg-accent text-bg px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200"
            >
              {lang === "vi" ? "Bắt đầu miễn phí" : "Start Free"}
              <ArrowUpRight size={14} weight="bold" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-text-secondary hover:text-text-primary p-2 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-sm md:hidden pt-16">
          <nav className="flex flex-col p-6 gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-lg text-base transition-colors duration-200 border border-transparent",
                  isActive(link.href)
                    ? "text-accent bg-surface border-border"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label[lang]}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  onLangChange?.(lang === "vi" ? "en" : "vi");
                  setMobileOpen(false);
                }}
                className="text-sm text-text-secondary border border-border rounded-lg px-4 py-2.5 text-left hover:border-accent/50 transition-colors"
              >
                {lang === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
              </button>
              <Link
                href="/pricing"
                className="bg-accent text-bg px-4 py-3 rounded-lg text-sm font-medium text-center hover:opacity-90 transition-opacity"
                onClick={() => setMobileOpen(false)}
              >
                {lang === "vi" ? "Bắt đầu miễn phí" : "Start Free"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
