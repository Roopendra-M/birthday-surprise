"use client";
import { useState, useEffect, useCallback } from "react";
import { ChibiBoy, ChibiGirl } from "./ChibiCouple";
import styles from "./TempleDateScene.module.css";

interface Petal { id:number; emoji:string; left:string; size:number; dur:number; delay:number; }

const PETALS: Petal[] = [
  {id:1,emoji:"🌸",left:"4%", size:22,dur:7.0,delay:0},
  {id:2,emoji:"🌼",left:"12%",size:19,dur:7.8,delay:1.2},
  {id:3,emoji:"🌺",left:"21%",size:21,dur:6.5,delay:0.5},
  {id:4,emoji:"🌸",left:"33%",size:24,dur:8.1,delay:2.1},
  {id:5,emoji:"🪷",left:"46%",size:18,dur:7.3,delay:0.3},
  {id:6,emoji:"🌸",left:"58%",size:22,dur:6.9,delay:1.7},
  {id:7,emoji:"🌼",left:"70%",size:20,dur:7.6,delay:2.6},
  {id:8,emoji:"🌺",left:"81%",size:19,dur:7.1,delay:0.8},
  {id:9,emoji:"🌸",left:"91%",size:23,dur:8.3,delay:1.4},
];

export default function TempleDateScene() {
  const [glance, setGlance] = useState(false);
  const [extra, setExtra] = useState<Petal[]>([]);

  useEffect(() => {
    const id = setInterval(() => setGlance(v => !v), 3400);
    return () => clearInterval(id);
  }, []);

  const handleTap = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 100;
    const burst: Petal[] = Array.from({length:5},(_,i) => ({
      id: Date.now()+i,
      emoji: ["🌸","🌼","🪷","💕","✨"][i%5],
      left: `${Math.min(92,Math.max(4,cx+(i-2)*7))}%`,
      size: 18+(i%3)*4, dur: 4.5+(i%3)*0.8, delay: i*0.1,
    }));
    setExtra(p => [...p.slice(-14), ...burst]);
  }, []);

  return (
    <div className={styles.stage} onClick={handleTap}
      role="region" aria-label="Temple date scene">

      <div className={styles.sun} aria-hidden="true"/>
      <div className={styles.sunRays} aria-hidden="true"/>
      <div className={styles.cloud} style={{top:"9%",width:120,height:34,animationDuration:"38s",animationDelay:"-6s"}}/>
      <div className={styles.cloud} style={{top:"18%",width:88,height:26,animationDuration:"52s",animationDelay:"-24s"}}/>

      {/* Distant hills */}
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className={styles.hillsSvg} aria-hidden="true">
        <path d="M0,160 Q140,85 280,140 T580,120 T880,135 L1000,150 L1000,200 L0,200Z" fill="rgba(120,50,80,0.3)"/>
        <path d="M0,175 Q210,120 420,160 T800,145 L1000,165 L1000,200 L0,200Z" fill="rgba(90,36,60,0.4)"/>
      </svg>

      {/* Temple background */}
      <div className={styles.templeBg} aria-hidden="true">
        <svg viewBox="0 0 900 380" width="100%" height="100%">
          <defs>
            <linearGradient id="ts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f9d49b"/><stop offset="100%" stopColor="#c8824a"/>
            </linearGradient>
            <linearGradient id="tr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe5b4"/><stop offset="100%" stopColor="#d4753a"/>
            </linearGradient>
            <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe87a"/><stop offset="100%" stopColor="#d4a017"/>
            </linearGradient>
            <radialGradient id="tglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe87a" stopOpacity="0.5"/>
              <stop offset="100%" stopColor="#ffe87a" stopOpacity="0"/>
            </radialGradient>
          </defs>
          {/* Ground */}
          <rect x="0" y="310" width="900" height="70" fill="#c8a06a"/>
          <rect x="0" y="310" width="900" height="7" fill="#e8c47a"/>
          {Array.from({length:18},(_,i) => <rect key={i} x={i*52} y="317" width="50" height="30" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1"/>)}
          {/* Pradakshana oval path */}
          <ellipse cx="450" cy="326" rx="260" ry="18" fill="none" stroke="rgba(255,224,120,0.3)" strokeWidth="4" strokeDasharray="16 10"/>
          {/* Trees */}
          <rect x="62" y="230" width="14" height="86" fill="#6b4c2a"/>
          <circle cx="69" cy="212" r="38" fill="#3a6b3a"/>
          <circle cx="52" cy="226" r="26" fill="#2e5530"/>
          <circle cx="86" cy="226" r="26" fill="#2e5530"/>
          <rect x="822" y="230" width="14" height="86" fill="#6b4c2a"/>
          <circle cx="829" cy="212" r="38" fill="#3a6b3a"/>
          <circle cx="812" cy="226" r="26" fill="#2e5530"/>
          <circle cx="846" cy="226" r="26" fill="#2e5530"/>
          {/* Pillars */}
          {[150,210,270,540,600,660].map((px,i) => (
            <g key={i}>
              <rect x={px} y="204" width="22" height="114" fill="url(#ts)" stroke="#9a5030" strokeWidth="1.5"/>
              <rect x={px-4} y="198" width="30" height="12" rx="2" fill="url(#tr)"/>
            </g>
          ))}
          <rect x="134" y="184" width="180" height="16" rx="4" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.5"/>
          <rect x="528" y="184" width="180" height="16" rx="4" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.5"/>
          {/* Gopuram */}
          <rect x="336" y="204" width="228" height="116" fill="url(#ts)" stroke="#9a5030" strokeWidth="2"/>
          <polygon points="322,204 578,204 558,166 342,166" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.8"/>
          <polygon points="342,166 558,166 538,130 362,130" fill="url(#ts)" stroke="#9a5030" strokeWidth="1.8"/>
          <polygon points="362,130 538,130 516,96 384,96" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.8"/>
          <polygon points="384,96 516,96 494,66 406,66" fill="url(#ts)" stroke="#9a5030" strokeWidth="1.8"/>
          <polygon points="406,66 494,66 476,38 424,38" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.8"/>
          <path d="M428 38 Q450 12 472 38Z" fill="url(#tr)" stroke="#9a5030" strokeWidth="1.6"/>
          {[432,450,468].map((kx,i) => (
            <g key={i}>
              <line x1={kx} y1="36" x2={kx} y2="18" stroke="url(#tg)" strokeWidth="4" strokeLinecap="round"/>
              <circle cx={kx} cy="16" r="6" fill="url(#tg)"/>
              <circle cx={kx} cy="16" r="2.8" fill="#fffde0"/>
            </g>
          ))}
          <ellipse cx="450" cy="12" rx="80" ry="38" fill="url(#tglow)"/>
          {/* Arch */}
          <path d="M404 320 L404 258 Q450 228 496 258 L496 320Z" fill="#2e1a10"/>
          {/* Lamps */}
          {[380,420,460,500,540].map((lx,i) => (
            <g key={i} transform={`translate(${lx},304)`}>
              <path d="M-8,0 Q0,7 8,0Z" fill="#c47a30"/>
              <ellipse cx="0" cy="-6" rx="4" ry="7" fill="#fde047" className={styles.flame}/>
            </g>
          ))}
          {/* Temple name */}
          <rect x="336" y="324" width="228" height="20" rx="4" fill="#fde68a" stroke="#b8860b" strokeWidth="1.4"/>
          <text x="450" y="338" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#7c2d12" fontFamily="Georgia,serif">🕉 Narasimha Swami Temple</text>
        </svg>
      </div>

      {/* Courtyard */}
      <div className={styles.courtyard} aria-hidden="true">
        <div className={styles.stoneTrack}><div className={styles.stonePattern}/><div className={styles.stonePattern}/></div>
      </div>

      {/* Caption */}
      <div className={styles.caption}>🛕 Doing pradakshana around Narasimha Swami Temple together... 🙏🌸</div>

      {/* Couple — proper chibi characters walking */}
      <div className={styles.coupleGroup}>
        <div className={styles.heartBetween} aria-hidden="true">💕</div>
        <ChibiBoy
          pose="walk" expression={glance ? "loving" : "happy"}
          facing="right" className={styles.boySize} idPrefix="td-boy"
        />
        <ChibiGirl
          pose="walk" expression={glance ? "glance" : "happy"}
          facing="right" glanceAtBoy={glance}
          className={styles.girlSize} idPrefix="td-girl"
        />
      </div>

      {/* Falling petals */}
      <div className={styles.flowerLayer} aria-hidden="true">
        {[...PETALS,...extra].map(p => (
          <span key={p.id} className={styles.fallingFlower}
            style={{left:p.left,fontSize:p.size,animationDuration:`${p.dur}s`,animationDelay:`${p.delay}s`}}>
            {p.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
