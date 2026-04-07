"use client";

import { useState } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { LandingPageInput } from "@/types";
import { PLACEHOLDER_EXAMPLES } from "@/lib/mock-data";

interface GeneratorFormProps {
  onGenerate: (input: LandingPageInput) => void;
  onReset: () => void;
  loading: boolean;
  hasResult: boolean;
}

export function GeneratorForm({ onGenerate, onReset, loading, hasResult }: GeneratorFormProps) {
  const [productType, setProductType] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [errors, setErrors] = useState<{ productType?: string; targetAudience?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!productType.trim()) newErrors.productType = "Este campo es obligatorio";
    if (!targetAudience.trim()) newErrors.targetAudience = "Este campo es obligatorio";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onGenerate({ productType: productType.trim(), targetAudience: targetAudience.trim() });
  };

  const handleExample = (example: { productType: string; targetAudience: string }) => {
    setProductType(example.productType);
    setTargetAudience(example.targetAudience);
    setErrors({});
  };

  return (
    <div
      className="rounded-2xl border p-6 space-y-6 sticky top-20"
      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
    >
      {/* Header */}
      <div>
        <h2
          className="text-base font-bold mb-1"
          style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
        >
          Genera tu landing page
        </h2>
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
          Describe tu producto y audiencia para crear copy optimizado para conversión.
        </p>
      </div>

      {/* Example pills */}
      <div>
        <p className="text-xs font-medium mb-2" style={{ color: "var(--text-tertiary)" }}>
          Ejemplos rápidos
        </p>
        <div className="flex flex-col gap-1.5">
          {PLACEHOLDER_EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => handleExample(ex)}
              className="text-left text-xs px-3 py-2 rounded-lg border transition-all hover:opacity-80 active:scale-[0.98] truncate"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              {ex.productType}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t" style={{ borderColor: "var(--border)" }} />

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          label="Tipo de producto"
          placeholder="ej. Herramienta SaaS para automatizar reportes de marketing"
          value={productType}
          onChange={(e) => {
            setProductType(e.target.value);
            if (errors.productType) setErrors((p) => ({ ...p, productType: undefined }));
          }}
          rows={3}
          error={errors.productType}
          hint="Sé específico sobre qué hace tu producto y qué problema resuelve."
        />

        <Textarea
          label="Público objetivo"
          placeholder="ej. CMOs y directores de marketing en empresas medianas B2B"
          value={targetAudience}
          onChange={(e) => {
            setTargetAudience(e.target.value);
            if (errors.targetAudience) setErrors((p) => ({ ...p, targetAudience: undefined }));
          }}
          rows={3}
          error={errors.targetAudience}
          hint="Incluye cargo, industria o pain points específicos."
        />

        <div className="flex gap-2 pt-1">
          <Button
            type="submit"
            loading={loading}
            className="flex-1 font-semibold"
            size="md"
          >
            <Sparkles size={14} />
            Generar
          </Button>

          {hasResult && !loading && (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onReset}
              aria-label="Reset"
            >
              <RefreshCw size={14} />
            </Button>
          )}
        </div>
      </form>

      {/* Powered by */}
      <p className="text-center text-xs" style={{ color: "var(--text-tertiary)" }}>
        Generado con{" "}
        <span style={{ color: "var(--accent)" }} className="font-medium">
          AI
        </span>{" "}
        ·
      </p>
    </div>
  );
}
