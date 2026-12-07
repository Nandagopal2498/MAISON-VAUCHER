import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-wider text-neutral-300"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-sm border bg-surface-elevated px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-outline transition-colors focus:outline-none focus:ring-1 ${
          error
            ? "border-error focus:border-error focus:ring-error"
            : "border-outline-subtle focus:border-primary focus:ring-primary"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  id,
  className = "",
  ...props
}: TextareaProps) {
  const inputId = id || props.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-wider text-neutral-300"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`w-full rounded-sm border bg-surface-elevated px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-outline transition-colors focus:outline-none focus:ring-1 ${
          error
            ? "border-error focus:border-error focus:ring-error"
            : "border-outline-subtle focus:border-primary focus:ring-primary"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}
