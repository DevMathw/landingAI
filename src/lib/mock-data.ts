import { GeneratedLandingPage } from "@/types";

export const MOCK_EXAMPLES: Record<string, GeneratedLandingPage> = {
  saas: {
    hero: {
      badge: "🚀 Now in public beta",
      headline: "Ship faster, break nothing",
      subheadline:
        "The all-in-one deployment platform built for modern engineering teams. Deploy with confidence, rollback in seconds, sleep soundly.",
      ctaText: "Start for free",
      ctaSecondaryText: "See a demo",
      socialProof: "Trusted by 4,000+ engineering teams at companies like Vercel, Loom & Coda",
    },
    features: {
      headline: "Everything your team needs",
      subheadline: "Stop stitching together fragile pipelines. Get a platform that just works.",
      features: [
        {
          icon: "Zap",
          title: "Instant deployments",
          description:
            "Push to deploy in under 30 seconds. Our global edge network ensures your users always get the fastest experience.",
        },
        {
          icon: "Shield",
          title: "Zero-downtime rollbacks",
          description:
            "Something went wrong? Revert to any previous version instantly with a single click. No scripts, no panic.",
        },
        {
          icon: "BarChart3",
          title: "Real-time observability",
          description:
            "Monitor every request, trace every error. Get alerts before your users even notice something is off.",
        },
        {
          icon: "GitBranch",
          title: "Branch previews",
          description:
            "Every pull request gets its own preview URL automatically. Review changes in production-parity environments.",
        },
        {
          icon: "Lock",
          title: "Enterprise security",
          description:
            "SOC 2 Type II certified. SSO, audit logs, and role-based access control built in from day one.",
        },
        {
          icon: "Globe",
          title: "Global edge network",
          description:
            "Deploy to 35 regions worldwide. Your users always connect to the closest edge node for sub-100ms responses.",
        },
      ],
    },
    cta: {
      headline: "Ready to ship without fear?",
      subheadline: "Join 4,000+ teams already deploying smarter. Setup takes less than 5 minutes.",
      primaryCta: "Get started free",
      secondaryCta: "Talk to sales",
      guarantee: "No credit card required · Free plan available · Cancel anytime",
    },
  },
};

export const PLACEHOLDER_EXAMPLES = [
  { productType: "Herramienta SaaS para gestión de proyectos", targetAudience: "Equipos de desarrollo de software" },
  { productType: "App de fitness personalizado con IA", targetAudience: "Personas mayores de 30 que quieren estar en forma" },
  { productType: "Plataforma de cursos online de marketing", targetAudience: "Emprendedores y freelancers hispanohablantes" },
];
