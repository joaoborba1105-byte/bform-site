"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Rolagem com inércia suave. Desligada para quem pede "reduzir movimento".
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      anchors: { offset: window.innerWidth >= 1024 ? -96 : -72 }
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
