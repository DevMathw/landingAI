"use client";

import { HeroSection as HeroSectionType } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { HeroSkeleton } from "@/components/ui/Skeleton";
import { ArrowRight, ChevronRight } from "lucide-react";

interface HeroPreviewProps {
  data: HeroSectionType | null;
  loading: boolean;
}

export function HeroPreview({ data, loading }: HeroPreviewProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border p-8 sm:p-12"
        style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
        <HeroSkeleton />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div
      className="relative rounded-2xl border overflow-hidden p-8 sm:p-14 text-center"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Mesh gradient background */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(at 30% 20%, hsla(228,100%,74%,0.15) 0px, transparent 55%), radial-gradient(at 80% 80%, hsla(270,100%,70%,0.1) 0px, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6">
        {data.badge && (
          <div
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border"
            style={{
              backgroundColor: "var(--accent-subtle)",
              color: "var(--accent)",
              borderColor: "var(--accent)",
              borderOpacity: 0.3,
            }}
          >
            {data.badge}
          </div>
        )}

        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-primary)",
          }}
        >
          {data.headline.split(" ").map((word, i, arr) =>
            i === arr.length - 1 ? (
              <span key={i} className="gradient-text"> {word}</span>
            ) : (
              <span key={i}>{word} </span>
            )
          )}
        </h1>

        <p
          className="text-lg sm:text-xl leading-relaxed max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {data.subheadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, var(--accent), #818cf8)" }}
          >
            {data.ctaText}
            <ArrowRight size={15} />
          </button>
          <button
            className="inline-flex items-center gap-1.5 h-11 px-5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
              backgroundColor: "var(--bg-subtle)",
            }}
          >
            {data.ctaSecondaryText}
            <ChevronRight size={14} />
          </button>
        </div>

        {data.socialProof && (
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            {data.socialProof}
          </p>
        )}
      </div>
    </div>
  );
}
