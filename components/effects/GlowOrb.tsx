import { cn } from "@/lib/utils";

interface GlowOrbProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "tiffany" | "success" | "error";
  className?: string;
}

const sizes = {
  sm: "w-48 h-48",
  md: "w-72 h-72",
  lg: "w-96 h-96",
  xl: "w-[600px] h-[600px]",
};

const colors = {
  tiffany: "bg-accent",
  success: "bg-success",
  error:   "bg-error",
};

export default function GlowOrb({ size = "lg", color = "tiffany", className }: GlowOrbProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl opacity-[0.04] animate-pulse",
        sizes[size],
        colors[color],
        className
      )}
      aria-hidden
      style={{ animationDuration: "6s" }}
    />
  );
}
