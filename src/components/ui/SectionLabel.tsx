interface SectionLabelProps {
  number: number;
  title: string;
  description?: string;
}

export function SectionLabel({ number, title, description }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
        style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent)" }}
      >
        {number}
      </span>
      <div>
        <h3
          className="text-sm font-semibold"
          style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
        >
          {title}
        </h3>
        {description && (
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
