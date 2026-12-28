"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { DumbbellFallback } from "./DumbbellFallback";

const DumbbellScene = dynamic(() => import("./DumbbellScene"), {
  ssr: false,
});

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HomeDumbbellLayer() {
  const [mode, setMode] = useState<"idle" | "3d" | "fallback">("idle");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mediaMobile = window.matchMedia("(max-width: 767px)");

    const evaluate = () => {
      setIsMobile(mediaMobile.matches);
      if (mediaReduced.matches || !detectWebGLSupport()) {
        setMode("fallback");
      } else {
        setMode("3d");
      }
    };

    evaluate();
    mediaReduced.addEventListener("change", evaluate);
    mediaMobile.addEventListener("change", evaluate);

    return () => {
      mediaReduced.removeEventListener("change", evaluate);
      mediaMobile.removeEventListener("change", evaluate);
    };
  }, []);

  if (mode === "fallback") {
    return <DumbbellFallback />;
  }

  if (mode === "idle") {
    return null;
  }

  return <DumbbellScene isMobile={isMobile} />;
}
