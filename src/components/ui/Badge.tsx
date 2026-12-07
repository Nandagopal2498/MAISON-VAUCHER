import React from "react";

type BadgeVariant = "gold" | "collector" | "success" | "warning" | "error";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  gold: "bg-primary text-surface font-semibold tracking-wider uppercase",
  collector:
    "bg-primary-container text-primary border border-outline-gold-subtle font-medium tracking-wide",
  success: "bg-surface-elevated text-success border border-success/30 font-medium",
  warning: "bg-surface-elevated text-warning border border-warning/30 font-medium",
  error: "bg-error-container text-error border border-error/30 font-medium",
};

export function Badge({
  variant = "gold",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-[11px] leading-none ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
