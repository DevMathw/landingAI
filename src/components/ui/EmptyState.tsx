import { Sparkles } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "Tu landing page aparecerá aquí",
  description = "Completa el formulario y haz clic en Generar para crear secciones optimizadas para conversión con IA.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      {/* Animated icon */}
      <div
        className="relative mb-6 w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, var(--accent-subtle), var(--bg-subtle))", border: "1px solid var(--border)" }}
      >
        <Sparkles size={24} style={{ color: "var(--accent)" }} />
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-2xl animate-ping opacity-20"
          style={{ background: "var(--accent)" }}
        />
      </div>

      {/* Dot grid background decoration */}
      <div className="absolute opacity-[0.03] pointer-events-none select-none" aria-hidden>
        <svg width="400" height="200" viewBox="0 0 400 200">
          {Array.from({ length: 10 }).map((_, row) =>
            Array.from({ length: 20 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 22 + 11}
                cy={row * 22 + 11}
                r="1.5"
                fill="currentColor"
              />
            ))
          )}
        </svg>
      </div>

      <h3
        className="text-base font-semibold mb-2"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
      >
        {title}
      </h3>
      <p className="text-sm max-w-xs leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
        {description}
      </p>

      {/* Steps hint */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
        {[
          { step: "1", label: "Describe tu producto" },
          { step: "2", label: "Define tu audiencia" },
          { step: "3", label: "Genera con IA" },
        ].map(({ step, label }) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent)" }}
            >
              {step}
            </span>
            <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
