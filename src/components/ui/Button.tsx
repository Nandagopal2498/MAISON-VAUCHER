import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "outline" | "disabled" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-surface font-medium hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  outline:
    "border border-outline-gold text-primary bg-transparent font-medium hover:bg-primary-container hover:border-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  disabled:
    "bg-surface-elevated text-outline border border-outline-subtle cursor-not-allowed opacity-70",
  ghost:
    "text-neutral-300 hover:text-primary hover:bg-surface-elevated active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-wider uppercase",
  md: "px-6 py-3 text-sm tracking-wider uppercase",
  lg: "px-8 py-3.5 text-sm tracking-widest uppercase",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  const effectiveVariant = disabled ? "disabled" : variant;
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm transition-all duration-200 ${variantClasses[effectiveVariant]} ${sizeClasses[size]} ${className}`;

  if (href && !disabled) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || variant === "disabled"}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
