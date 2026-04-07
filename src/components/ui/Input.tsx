import { cn } from "@/lib/utils";
import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full h-10 px-3 text-sm rounded-xl border outline-none transition-all duration-150",
            "placeholder:text-[var(--text-tertiary)]",
            "focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-0 focus:border-[var(--accent)]",
            error && "border-red-500 focus:ring-red-500",
            className
          )}
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: error ? "#ef4444" : "var(--border)",
            color: "var(--text-primary)",
          }}
          {...props}
        />
        {hint && !error && (
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            {hint}
          </p>
        )}
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-3 py-2.5 text-sm rounded-xl border outline-none transition-all duration-150 resize-none",
            "placeholder:text-[var(--text-tertiary)]",
            "focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-0 focus:border-[var(--accent)]",
            error && "border-red-500 focus:ring-red-500",
            className
          )}
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: error ? "#ef4444" : "var(--border)",
            color: "var(--text-primary)",
          }}
          {...props}
        />
        {hint && !error && (
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            {hint}
          </p>
        )}
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
