import React from "react";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function FormField({
  id,
  label,
  error,
  className = "",
  ...props
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-sm border bg-surface-elevated px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-outline transition-colors focus:outline-none focus:ring-1 ${
          error
            ? "border-error focus:border-error focus:ring-error"
            : "border-outline-subtle focus:border-primary focus:ring-primary"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
