"use client";

import { useEffect, useRef } from "react";

// Frase que se acende palavra por palavra conforme a rolagem.
// parts: [{ text, gold }] — cada trecho vira palavras.
export default function ScrollWords({ parts, className = "" }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll(".w"));
    el.classList.add("dim");
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("lit", i < lit));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p className={`scroll-words ${className}`} ref={root}>
      {parts.map((part, pi) =>
        part.text.split(" ").map((word, wi) => (
          <span key={`${pi}-${wi}`} className={`w${part.gold ? " gold" : ""}`}>
            {word}{" "}
          </span>
        ))
      )}
    </p>
  );
}
