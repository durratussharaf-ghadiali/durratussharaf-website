"use client";

import { useEffect, useState } from "react";
import type { AreaId } from "../content";
import Figure from "./Figure";

const sequence: AreaId[] = ["shoulder", "pain", "knee", "pain"];

// Fills the photo frame until a photo is added.
export default function HeroFigure() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % sequence.length), 2800);
    return () => clearInterval(timer);
  }, []);

  return <Figure area={sequence[step]} highlight={false} className="hero-figure" />;
}
