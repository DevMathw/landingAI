"use client";

import { FeaturesSection } from "@/types";
import { FeatureCardSkeleton } from "@/components/ui/Skeleton";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

interface FeaturesPreviewProps {
  data: FeaturesSection | null;
  loading: boolean;
}

export function FeaturesPreview({ data, loading }: FeaturesPreviewProps) {
  if (loading) {
    return (
      <div className="space-y-8">
        {/* Header skeleton */}
        <div className="text-center space-y-3">
          <div className="h-8 w-64 mx-auto rounded-lg shimmer" style={{ backgroundColor: "var(--bg-subtle)" }} />
          <div className="h-5 w-96 mx-auto rounded-lg shimmer" style={{ backgroundColor: "var(--bg-subtle)" }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <FeatureCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-10">
      {/* Section header */}
      <div className="text-center space-y-3">
        <h2
          className="text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
        >
          {data.headline}
        </h2>
        <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          {data.subheadline}
        </p>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.features.map((feature, i) => (
          <div
            key={i}
            className="group rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:scale-110 duration-200"
              style={{ backgroundColor: "var(--accent-subtle)" }}
            >
              <DynamicIcon name={feature.icon} size={18} style={{ color: "var(--accent)" }} />
            </div>

            {/* Content */}
            <h3
              className="font-semibold text-base mb-2"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
