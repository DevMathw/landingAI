"use client";

import { CTASection } from "@/types";
import { CTASkeleton } from "@/components/ui/Skeleton";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface CTAPreviewProps {
  data: CTASection | null;
  loading: boolean;
}

export function CTAPreview({ data, loading }: CTAPreviewProps) {
  if (loading) {
    return (
      <div
        className="rounded-2xl border p-10 sm:p-14"
        style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <CTASkeleton />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div
      className="relative rounded-2xl overflow-hidden p-10 sm:p-14 text-center"
      style={{
        background: "linear-gradient(135deg, var(--accent) 0%, #7c3aed 50%, #0ea5e9 100%)",
      }}
    >
      {/* Subtle noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {data.headline}
        </h2>
        <p className="text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">
          {data.subheadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            className="inline-flex items-center gap-2 h-12 px-7 rounded-xl text-sm font-bold bg-white transition-all hover:opacity-90 active:scale-95"
            style={{ color: "var(--accent)" }}
          >
            {data.primaryCta}
            <ArrowRight size={15} />
          </button>
          <button className="inline-flex items-center gap-2 h-12 px-6 rounded-xl text-sm font-semibold border border-white/30 text-white bg-white/10 hover:bg-white/20 transition-all active:scale-95">
            {data.secondaryCta}
          </button>
        </div>

        {data.guarantee && (
          <div className="flex items-center gap-1.5 text-xs text-white/70">
            <CheckCircle2 size={13} />
            {data.guarantee}
          </div>
        )}
      </div>
    </div>
  );
}
