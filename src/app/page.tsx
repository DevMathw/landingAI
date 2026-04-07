"use client";

import { Navbar } from "@/components/layout/Navbar";
import { GeneratorForm } from "@/components/sections/GeneratorForm";
import { HeroPreview } from "@/components/sections/HeroPreview";
import { FeaturesPreview } from "@/components/sections/FeaturesPreview";
import { CTAPreview } from "@/components/sections/CTAPreview";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useGenerator } from "@/hooks/useGenerator";

export default function HomePage() {
  const { generate, reset, data, error, isLoading, hasResult, status } = useGenerator();

  const showPreview = isLoading || hasResult;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
      <Navbar />

      {/* Hero banner */}
      <div
        className="border-b pt-14"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center relative overflow-hidden">
          {/* Decorative gradient */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, hsla(228,100%,74%,0.2) 0px, transparent 60%)",
            }}
          />
          <div className="relative">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border mb-4"
              style={{
                backgroundColor: "var(--accent-subtle)",
                color: "var(--accent)",
                borderColor: "var(--accent)",
              }}
            >
              ✦ Impulsado por AI
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              Landing pages que{" "}
              <span className="gradient-text">convierten</span>
            </h1>
            <p
              className="text-base sm:text-lg max-w-xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Describe tu producto y audiencia. La IA genera Hero, Features y CTA
              optimizados para conversión en segundos.
            </p>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">

          {/* Left: Form */}
          <aside>
            <GeneratorForm
              onGenerate={generate}
              onReset={reset}
              loading={isLoading}
              hasResult={hasResult}
            />
          </aside>

          {/* Right: Preview */}
          <section className="space-y-8">
            {/* Error */}
            {status === "error" && error && (
              <ErrorAlert message={error} onDismiss={reset} />
            )}

            {/* Empty state */}
            {!showPreview && status !== "error" && (
              <div
                className="rounded-2xl border"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-card)" }}
              >
                <EmptyState />
              </div>
            )}

            {/* Preview sections */}
            {showPreview && (
              <>
                {/* Hero */}
                <div>
                  <SectionLabel
                    number={1}
                    title="Hero Section"
                    description="Primera impresión — titular, subtítulo y llamada a la acción principal."
                  />
                  <HeroPreview data={data?.hero ?? null} loading={isLoading} />
                </div>

                {/* Features */}
                <div>
                  <SectionLabel
                    number={2}
                    title="Features Section"
                    description="Las 6 características clave que resuelven los pain points de tu audiencia."
                  />
                  <FeaturesPreview data={data?.features ?? null} loading={isLoading} />
                </div>

                {/* CTA */}
                <div>
                  <SectionLabel
                    number={3}
                    title="CTA Section"
                    description="Cierre de conversión con urgencia y reducción de fricción."
                  />
                  <CTAPreview data={data?.cta ?? null} loading={isLoading} />
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="mt-16 border-t py-8 text-center"
        style={{ borderColor: "var(--border)" }}
      >
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
          Landing Page Generator · Powered by{" "}
          <a
            href="https://anthropic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: "var(--accent)" }}
          >
            Anthropic Claude
          </a>
        </p>
      </footer>
    </div>
  );
}
