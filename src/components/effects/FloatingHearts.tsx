"use client";

import { useState } from "react";

interface FloatingHeart {
  id: number; x: number; size: number;
  duration: number; delay: number; opacity: number; char: string;
}

const CHARS = ["💕","💗","💖","🌸","✨","💫","💞"];

function generateHearts(count: number): FloatingHeart[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 14 + Math.random() * 18,
    duration: 10 + Math.random() * 14,
    delay: Math.random() * 12,
    opacity: 0.25 + Math.random() * 0.4,
    char: CHARS[Math.floor(Math.random() * CHARS.length)],
  }));
}

export default function FloatingHearts() {
  // Reduced from 28 to 14 for better performance
  const [hearts] = useState<FloatingHeart[]>(() => generateHearts(14));
  if (!hearts.length) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed", inset: 0,
        pointerEvents: "none", overflow: "hidden",
        zIndex: 0,
        // Single GPU layer for all hearts
        willChange: "contents",
        contain: "strict",
      }}
    >
      {hearts.map(h => (
        <span
          key={h.id}
          className="animate-drift-up"
          style={{
            position: "absolute",
            bottom: "-60px",
            left: `${h.x}%`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            // No drop-shadow — it was causing heavy repaints
            userSelect: "none",
            willChange: "transform, opacity",
          }}
        >
          {h.char}
        </span>
      ))}
    </div>
  );
}
