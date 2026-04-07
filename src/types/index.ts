export interface LandingPageInput {
  productType: string;
  targetAudience: string;
}

export interface HeroSection {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaSecondaryText: string;
  badge?: string;
  socialProof?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesSection {
  headline: string;
  subheadline: string;
  features: Feature[];
}

export interface CTASection {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  guarantee?: string;
}

export interface GeneratedLandingPage {
  hero: HeroSection;
  features: FeaturesSection;
  cta: CTASection;
}

export type GenerationStatus = "idle" | "loading" | "success" | "error";
