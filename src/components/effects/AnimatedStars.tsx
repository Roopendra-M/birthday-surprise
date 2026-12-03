"use client";

import { useState } from "react";

interface Star { id:number; x:number; y:number; size:number; duration:number; delay:number; }

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i, x: Math.random()*100, y: Math.random()*100,
    size: 8 + Math.random()*14,
    duration: 2.4 + Math.random()*3, delay: Math.random()*4,
  }));
}

export default function AnimatedStars() {
  // Reduced from 22 to 10 — single SVG reused via use
  const [stars] = useState<Star[]>(() => generateStars(10));
  if (!stars.length) return null;

  return (
    <div aria-hidden="true" style={{
      position:"fixed", inset:0, pointerEvents:"none",
      zIndex:0, overflow:"hidden", contain:"strict",
    }}>
      {/* Shared defs — defined once */}
      <svg width="0" height="0" style={{position:"absolute"}}>
        <defs>
          <linearGradient id="sgA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe066"/>
            <stop offset="100%" stopColor="#ffb347"/>
          </linearGradient>
          <linearGradient id="sgB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffc8de"/>
            <stop offset="100%" stopColor="#a98eff"/>
          </linearGradient>
          <path id="starPath"
            d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"/>
        </defs>
      </svg>

      {stars.map((s, i) => (
        <div key={s.id} className="animate-twinkle"
          style={{
            position:"absolute", left:`${s.x}%`, top:`${s.y}%`,
            width:s.size, height:s.size,
            animationDuration:`${s.duration}s`, animationDelay:`${s.delay}s`,
            willChange:"transform, opacity",
          }}>
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" aria-hidden="true">
            <use href="#starPath" fill={i%2===0 ? "url(#sgA)" : "url(#sgB)"}/>
          </svg>
        </div>
      ))}
    </div>
  );
}
