"use client";
import { useState, useEffect } from "react";
import { ChibiBoy, ChibiGirl } from "./ChibiCouple";
import styles from "./ChocolateDateScene.module.css";

type Beat = "walk" | "see" | "feed" | "happy";

const CAPTIONS: Record<Beat, string> = {
  walk:  "🌆 Evening stroll together...",
  see:   "😍 Ooh! Pani puri stall! She drags him over!",
  feed:  "🥺 He fills one and gently feeds her...",
  happy: "😂 She loved it! Both laughing together! 💕",
};

interface FloatHeart { id: number; left: string; emoji: string; }

export default function ChocolateDateScene() {
  const [beat, setBeat] = useState<Beat>("walk");
  const [hearts, setHearts] = useState<FloatHeart[]>([]);

  useEffect(() => {
    const run = () => {
      setBeat("walk");
      const t1 = setTimeout(() => setBeat("see"),  3200);
      const t2 = setTimeout(() => setBeat("feed"), 6800);
      const t3 = setTimeout(() => setBeat("happy"),10400);
      return [t1,t2,t3];
    };
    let timers = run();
    const loop = setInterval(() => { timers.forEach(clearTimeout); timers = run(); }, 15000);
    return () => { clearInterval(loop); timers.forEach(clearTimeout); };
  }, []);

  useEffect(() => {
    if (beat !== "happy") return;
    const id = setInterval(() => {
      setHearts(h => [...h.slice(-8), {
        id: Date.now(),
        left: `${38 + Math.random()*24}%`,
        emoji: ["💕","💖","❤️","💗"][Math.floor(Math.random()*4)],
      }]);
    }, 650);
    return () => clearInterval(id);
  }, [beat]);

  return (
    <div className={styles.stage} role="region" aria-label="Pani puri date scene">

      {/* Evening sky — handled by CSS */}

      {/* Stars in evening sky */}
      <div className={styles.starsWrap} aria-hidden="true">
        {Array.from({length:16},(_,i) => (
          <div key={i} className={styles.star} style={{
            top:`${(i*7+3)%44}%`, left:`${(i*13+5)%92}%`,
            width:`${1.5+(i%3)}px`, height:`${1.5+(i%3)}px`,
            animationDelay:`${(i*0.35)%2.8}s`,
          }}/>
        ))}
      </div>

      {/* Street scene */}
      <svg viewBox="0 0 900 280" className={styles.bgSvg} aria-hidden="true">
        {/* Buildings */}
        {[
          {x:0,  w:80, h:140,c:"#2a1a4e"},{x:90, w:55, h:180,c:"#1e1240"},
          {x:155,w:95, h:120,c:"#341a58"},{x:620,w:90, h:150,c:"#2a1a4e"},
          {x:720,w:65, h:190,c:"#1e1240"},{x:795,w:55, h:135,c:"#341a58"},
        ].map((b,i) => (
          <g key={i}>
            <rect x={b.x} y={280-b.h} width={b.w} height={b.h} fill={b.c} rx="2"/>
            {Array.from({length:Math.floor(b.h/36)},(_,r) =>
              Array.from({length:Math.floor(b.w/20)},(_,c) => (
                <rect key={`${r}-${c}`} x={b.x+5+c*20} y={280-b.h+10+r*34}
                  width="10" height="14" rx="2"
                  fill={Math.random()>0.35 ? "#ffe87a" : "#1a1240"} opacity="0.9"/>
              ))
            )}
          </g>
        ))}
        {/* Road */}
        <rect x="0" y="248" width="900" height="32" fill="#5a3c22"/>
        <rect x="0" y="248" width="900" height="5" fill="#7a5832"/>
        {Array.from({length:12},(_,i) => <rect key={i} x={i*78+10} y="262" width="48" height="4" rx="2" fill="rgba(255,255,220,0.2)"/>)}
        {/* Street lamps */}
        {[110, 430, 740].map((lx,i) => (
          <g key={i}>
            <rect x={lx} y="148" width="7" height="102" rx="3" fill="#5a4030"/>
            <path d={`M${lx+3.5} 148 Q${lx+28} 130 ${lx+40} 148`} fill="none" stroke="#5a4030" strokeWidth="6" strokeLinecap="round"/>
            <circle cx={lx+40} cy="148" r="14" fill="rgba(255,232,80,0.3)"/>
            <circle cx={lx+40} cy="148" r="6" fill="#fffde0"/>
          </g>
        ))}
        {/* ═══ Pani Puri Stall ═══ */}
        <g transform="translate(300,60)">
          <rect x="20" y="130" width="260" height="118" rx="8" fill="#e67e22" stroke="#8b4513" strokeWidth="2.5"/>
          <path d="M0 130 L280 130 L260 90 L20 90Z" fill="#c0392b" stroke="#7a1a0a" strokeWidth="2"/>
          <path d="M8 90 L272 90" stroke="#f8d7da" strokeWidth="3" strokeDasharray="10 7"/>
          {/* String lights */}
          {[0,1,2,3,4,5,6].map(i => (
            <g key={i}>
              <line x1={16+i*42} y1="90" x2={20+i*42} y2="104" stroke="#888" strokeWidth="1"/>
              <circle cx={20+i*42} cy="106" r="6" fill={["#ffd700","#ff6b6b","#48dbfb","#ff9ff3","#ffd700","#7bed9f","#ff6b6b"][i]} opacity="0.95"/>
            </g>
          ))}
          {/* Sign */}
          <rect x="60" y="100" width="180" height="22" rx="4" fill="#fde68a" stroke="#c8900a" strokeWidth="1.5"/>
          <text x="150" y="115" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#7c2d12" fontFamily="Georgia,serif">🍜 Pani Puri - 10/-</text>
          {/* Puri tray */}
          <ellipse cx="150" cy="136" rx="72" ry="16" fill="#d4a060" stroke="#8b4513" strokeWidth="2"/>
          {Array.from({length:12},(_,i) => (
            <g key={i} transform={`translate(${84+(i%6)*18},${130+Math.floor(i/6)*12})`}>
              <circle cx="0" cy="0" r="9" fill="#c67c26" stroke="#7a4810" strokeWidth="1.2"/>
              <circle cx="0" cy="-2" r="3" fill="#5a2f08"/>
              <circle cx="0" cy="-2" r="2.2" fill="#4a7c35" opacity="0.9"/>
            </g>
          ))}
          {/* Water pots */}
          <ellipse cx="58" cy="176" rx="24" ry="28" fill="#2980b9" stroke="#1a5276" strokeWidth="2"/>
          <ellipse cx="58" cy="156" rx="16" ry="8" fill="#3498db" opacity="0.8"/>
          <ellipse cx="242" cy="176" rx="24" ry="28" fill="#27ae60" stroke="#1e8449" strokeWidth="2"/>
          <ellipse cx="242" cy="156" rx="16" ry="8" fill="#2ecc71" opacity="0.8"/>
          {/* Cart wheels */}
          <circle cx="68" cy="240" r="22" fill="#5d4037" stroke="#3e2723" strokeWidth="3"/>
          <circle cx="68" cy="240" r="12" fill="#795548"/>
          <circle cx="232" cy="240" r="22" fill="#5d4037" stroke="#3e2723" strokeWidth="3"/>
          <circle cx="232" cy="240" r="12" fill="#795548"/>
        </g>
      </svg>

      {/* Caption */}
      <div className={styles.caption}>{CAPTIONS[beat]}</div>

      {/* Speech bubbles */}
      {beat === "see" && (
        <div className={styles.bubble} style={{right:"12%",top:"12%"}}>
          😍 Pani Puri!!
        </div>
      )}
      {beat === "feed" && (
        <div className={styles.bubble} style={{left:"10%",top:"12%"}}>
          🥺 Say aaa~
        </div>
      )}
      {beat === "happy" && (
        <div className={styles.bubble} style={{left:"50%",top:"10%",transform:"translateX(-50%)"}}>
          😋💕 Sooo yummy!
        </div>
      )}

      {/* ══ Couple ══ */}
      <div className={`${styles.coupleGroup} ${beat==="feed"||beat==="happy"?styles.coupleNear:""}`}>
        <ChibiBoy
          pose={beat==="walk"?"walk": beat==="feed"?"offer":"idle"}
          expression={beat==="happy"?"excited": beat==="feed"?"loving":"happy"}
          facing="right"
          holdingPuri={beat==="feed"}
          className={`${styles.boySize} ${beat==="feed"?styles.boyLean:""}`}
          idPrefix="pp-boy"
        />
        <ChibiGirl
          pose={beat==="walk"?"walk": beat==="see"?"surprised": beat==="happy"?"receive":"idle"}
          expression={beat==="see"?"surprised": beat==="feed"?"glance": beat==="happy"?"laugh":"happy"}
          facing="left"
          holdingPuri={beat==="happy"}
          glanceAtBoy={beat==="feed"||beat==="happy"}
          className={`${styles.girlSize} ${beat==="happy"?styles.girlLean:""}`}
          idPrefix="pp-girl"
        />
      </div>

      {/* Rising hearts */}
      <div className={styles.heartsLayer} aria-hidden="true">
        {hearts.map(h => (
          <span key={h.id} className={styles.risingHeart} style={{left:h.left,fontSize:"22px"}}>{h.emoji}</span>
        ))}
      </div>
    </div>
  );
}
