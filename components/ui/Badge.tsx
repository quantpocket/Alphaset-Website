import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "error" | "accent" | "neutral";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error:   "bg-error/10 text-error",
  accent:  "bg-accent/10 text-accent",
  neutral: "bg-surface-elevated text-text-secondary border border-border",
};

export default function Badge({ variant = "neutral", children, className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "success" && "bg-success",
            variant === "warning" && "bg-warning",
            variant === "error"   && "bg-error",
            variant === "accent"  && "bg-accent",
            variant === "neutral" && "bg-text-tertiary"
          )}
        />
      )}
      {children}
    </span>
  );
}
