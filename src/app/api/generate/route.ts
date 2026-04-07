import { NextRequest, NextResponse } from "next/server";
import { GeneratedLandingPage, LandingPageInput } from "@/types";

const SYSTEM_PROMPT = `You are an expert SaaS copywriter and landing page strategist. Your job is to generate compelling, conversion-optimized landing page copy.

You MUST respond with ONLY a valid JSON object matching this exact structure. No markdown, no explanations, just raw JSON:

{
  "hero": {
    "badge": "short emoji + text badge (optional, max 40 chars)",
    "headline": "powerful, specific headline (max 8 words)",
    "subheadline": "2-3 sentence value proposition that speaks directly to the target audience's pain points",
    "ctaText": "action-oriented primary CTA (max 4 words)",
    "ctaSecondaryText": "secondary CTA text (max 4 words)",
    "socialProof": "social proof statement with numbers (e.g. 'Trusted by 5,000+ marketers at Fortune 500 companies')"
  },
  "features": {
    "headline": "features section headline (max 6 words)",
    "subheadline": "1-2 sentences expanding on the value",
    "features": [
      {
        "icon": "one of: Zap, Shield, BarChart3, GitBranch, Lock, Globe, Star, Rocket, Heart, Brain, Target, Layers",
        "title": "feature title (max 4 words)",
        "description": "2-3 sentence feature description that focuses on benefits, not features"
      }
    ]
  },
  "cta": {
    "headline": "urgency-driven closing headline (max 8 words)",
    "subheadline": "1-2 sentences reinforcing value and reducing friction",
    "primaryCta": "primary CTA (max 4 words)",
    "secondaryCta": "secondary CTA (max 3 words)",
    "guarantee": "trust-building guarantee statement (e.g. 'No credit card required · Free 14-day trial · Cancel anytime')"
  }
}

Generate EXACTLY 6 features. Make the copy feel authentic, specific, and tailored to the exact product type and target audience provided. Avoid generic buzzwords. Write in English unless the product description is in Spanish, in which case write in Spanish.`;

export async function POST(req: NextRequest) {
  try {
    const body: LandingPageInput = await req.json();

    if (!body.productType || !body.targetAudience) {
      return NextResponse.json(
        { error: "Missing required fields: productType and targetAudience" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured" },
        { status: 500 }
      );
    }

    const userMessage = `Generate landing page copy for:
Product type: ${body.productType}
Target audience: ${body.targetAudience}`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Anthropic API error:", errorData);
      return NextResponse.json(
        { error: "Failed to generate landing page content" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawText = data.content
      .map((block: { type: string; text?: string }) =>
        block.type === "text" ? block.text : ""
      )
      .join("");

    // Strip any markdown code fences if present
    const cleaned = rawText.replace(/```json\n?|\n?```/g, "").trim();
    const parsed: GeneratedLandingPage = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
