import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/effects/ScrollReveal";
import GlowOrb from "@/components/effects/GlowOrb";

interface CTASectionProps {
  headline: string;
  sub?: string;
  ctaLabel: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  lang?: "vi" | "en";
}

export default function CTASection({
  headline,
  sub,
  ctaLabel,
  ctaHref = "/register",
  secondaryLabel,
  secondaryHref = "/pricing",
}: CTASectionProps) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden section-surface border-t border-border">
      <GlowOrb className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size="xl" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-center">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.15em] text-text-secondary mb-4">
            AlphaSet
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4 max-w-2xl mx-auto">
            {headline}
          </h2>
          {sub && (
            <p className="text-text-secondary text-base max-w-lg mx-auto mb-8">{sub}</p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={ctaHref}
              className="flex items-center gap-2 bg-accent text-bg px-8 py-3.5 rounded-lg font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-200"
            >
              {ctaLabel}
              <ArrowRight size={16} weight="bold" />
            </Link>
            {secondaryLabel && (
              <Link
                href={secondaryHref}
                className="flex items-center gap-2 border border-border text-accent px-8 py-3.5 rounded-lg font-medium hover:bg-surface-elevated transition-all duration-200"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
