"use client";
import React from "react";

export default function TempleIllustration({ idP }: { idP: string }) {
  return (
    <svg viewBox="0 0 900 420" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={`${idP}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9d49b"/><stop offset="100%" stopColor="#c8824a"/>
        </linearGradient>
        <linearGradient id={`${idP}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe5b4"/><stop offset="100%" stopColor="#d4753a"/>
        </linearGradient>
        <linearGradient id={`${idP}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe87a"/><stop offset="100%" stopColor="#d4a017"/>
        </linearGradient>
        <radialGradient id={`${idP}glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe87a" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#ffe87a" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Ground */}
      <rect x="0" y="340" width="900" height="80" fill="#c8a06a"/>
      <rect x="0" y="340" width="900" height="8" fill="#e8c47a"/>
      {Array.from({length:18},(_,i)=>(
        <rect key={i} x={i*52} y="348" width="50" height="30" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      ))}
      <ellipse cx="450" cy="358" rx="260" ry="20" fill="none" stroke="rgba(255,224,120,0.3)" strokeWidth="4" strokeDasharray="16 10"/>

      {/* Trees */}
      <rect x="62" y="258" width="14" height="88" fill="#6b4c2a"/>
      <circle cx="69" cy="240" r="38" fill="#3a6b3a"/>
      <circle cx="52" cy="254" r="26" fill="#2e5530"/>
      <circle cx="86" cy="254" r="26" fill="#2e5530"/>
      <rect x="822" y="258" width="14" height="88" fill="#6b4c2a"/>
      <circle cx="829" cy="240" r="38" fill="#3a6b3a"/>
      <circle cx="812" cy="254" r="26" fill="#2e5530"/>
      <circle cx="846" cy="254" r="26" fill="#2e5530"/>

      {/* Pillars */}
      {[150,210,270,540,600,660].map((px,i)=>(
        <g key={i}>
          <rect x={px} y="230" width="22" height="118" fill={`url(#${idP}s)`} stroke="#9a5030" strokeWidth="1.5"/>
          <rect x={px-4} y="224" width="30" height="12" rx="2" fill={`url(#${idP}r)`}/>
          <rect x={px-4} y="338" width="30" height="12" rx="2" fill="#a05030"/>
        </g>
      ))}
      <rect x="134" y="210" width="180" height="16" rx="4" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.5"/>
      <rect x="528" y="210" width="180" height="16" rx="4" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.5"/>

      {/* Main Gopuram */}
      <rect x="336" y="230" width="228" height="120" fill={`url(#${idP}s)`} stroke="#9a5030" strokeWidth="2.2"/>
      <polygon points="322,230 578,230 558,190 342,190" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.8"/>
      <polygon points="342,190 558,190 538,152 362,152" fill={`url(#${idP}s)`} stroke="#9a5030" strokeWidth="1.8"/>
      <polygon points="362,152 538,152 516,116 384,116" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.8"/>
      <polygon points="384,116 516,116 494,84 406,84" fill={`url(#${idP}s)`} stroke="#9a5030" strokeWidth="1.8"/>
      <polygon points="406,84 494,84 476,54 424,54" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.8"/>
      <path d="M428 54 Q450 28 472 54 Z" fill={`url(#${idP}r)`} stroke="#9a5030" strokeWidth="1.6"/>

      {/* Kalasham */}
      {[432,450,468].map((kx,i)=>(
        <g key={i}>
          <line x1={kx} y1="52" x2={kx} y2="34" stroke={`url(#${idP}g)`} strokeWidth="4" strokeLinecap="round"/>
          <circle cx={kx} cy="32" r="5.5" fill={`url(#${idP}g)`}/>
          <circle cx={kx} cy="32" r="2.5" fill="#fffde0"/>
        </g>
      ))}
      <ellipse cx="450" cy="30" rx="80" ry="40" fill={`url(#${idP}glow)`}/>

      {/* Niches */}
      {[358,398,452,502,542].map((nx,i)=>(<rect key={i} x={nx} y="200" width="20" height="28" rx="10" fill="#8a3a28" opacity="0.6"/>))}
      {[370,410,448,490].map((nx,i)=>(<rect key={i} x={nx} y="162" width="18" height="24" rx="9" fill="#8a3a28" opacity="0.55"/>))}

      {/* Arch */}
      <path d="M404 350 L404 282 Q450 252 496 282 L496 350 Z" fill="#2e1a10"/>
      <path d="M414 350 L414 288 Q450 264 486 288 L486 350 Z" fill="#ff9c3a" opacity="0.15"/>

      {/* Lamps */}
      {[380,420,460,500,540].map((lx,i)=>(
        <g key={i} transform={`translate(${lx},330)`}>
          <path d="M-8,0 Q0,7 8,0 Z" fill="#c47a30"/>
          <ellipse cx="0" cy="-6" rx="4" ry="7" fill="#fde047" opacity="0.9"/>
          <circle cx="0" cy="-6" r="10" fill="#fbbf24" opacity="0.18"/>
        </g>
      ))}

      {/* Temple name */}
      <rect x="330" y="354" width="240" height="22" rx="5" fill="#fde68a" stroke="#b8860b" strokeWidth="1.5"/>
      <text x="450" y="369" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7c2d12" fontFamily="Georgia,serif">
        🕉 Narasimha Swami Temple
      </text>
    </svg>
  );
}
