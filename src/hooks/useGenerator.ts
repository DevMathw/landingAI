"use client";

import { useState } from "react";
import { GeneratedLandingPage, GenerationStatus, LandingPageInput } from "@/types";

export function useGenerator() {
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [data, setData] = useState<GeneratedLandingPage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = async (input: LandingPageInput) => {
    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error ?? "Error al generar. Inténtalo de nuevo.");
      }

      const result: GeneratedLandingPage = await res.json();
      setData(result);
      setStatus("success");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error inesperado. Inténtalo de nuevo.";
      setError(message);
      setStatus("error");
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setStatus("idle");
  };

  return {
    generate,
    reset,
    data,
    status,
    error,
    isLoading: status === "loading",
    hasResult: status === "success" && data !== null,
  };
}
