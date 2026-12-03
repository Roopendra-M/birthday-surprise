"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChibiBoy, ChibiGirl, SeatedLapCouple } from "./ChibiCouple";
import styles from "./RomanticLapScene.module.css";

type Phase = "sit" | "talk" | "lap";
const CAPTIONS: Record<Phase, string> = {
  sit:  "🌙 On the terrace together under the stars...",
  talk: "💬 Talking about everything and nothing... ✨",
  lap:  "🌙 He slowly rests his head on her lap... 💕",
};

export default function RomanticLapScene() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("sit");
  const [showContinue, setShowContinue] = useState(false);
  const [talkBubble, setTalkBubble] = useState(0);
  const [hearts, setHearts] = useState<{id:number;x:number;y:number}[]>([]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("talk"), 4000);
    const t2 = setTimeout(() => setPhase("lap"), 9000);
    const t3 = setTimeout(() => setShowContinue(true), 24000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  /* Rotate talk bubbles */
  useEffect(() => {
    if (phase !== "talk") return;
    const id = setInterval(() => setTalkBubble(v => (v+1)%4), 2200);
    return () => clearInterval(id);
  }, [phase]);

  const handleTap = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHearts(h => [...h.slice(-10), {id:Date.now(), x, y}]);
  }, []);

  const talkLines = [
    "Nuvvu chaala cute ga unnav 😊",
    "Meeru eppudu icchadamaga... 🌙",
    "Ee night chaalaa peaceful ga undi ✨",
    "Ninna cheppina joke abjupadi 😄",
  ];

  return (
    <div className={styles.stage} onClick={handleTap}
      role="region" aria-label="Romantic terrace night scene">

      {/* Moon */}
      <div className={styles.moon} aria-hidden="true"/>
      <div className={styles.moonHalo} aria-hidden="true"/>

      {/* Stars */}
      <div className={styles.starsWrap} aria-hidden="true">
        {Array.from({length:38},(_,i) => (
          <div key={i} className={styles.star} style={{
            top:`${(i*7+2)%68}%`, left:`${(i*11+4)%94}%`,
            width:`${1.4+(i%3)*0.9}px`, height:`${1.4+(i%3)*0.9}px`,
            animationDelay:`${(i*0.28)%3}s`, animationDuration:`${2+(i%4)*0.7}s`,
          }}/>
        ))}
      </div>

      {/* City skyline */}
      <svg viewBox="0 0 900 240" className={styles.citySvg} aria-hidden="true">
        {[
          {x:0, w:70,h:110,c:"#12082e"},{x:80,w:50,h:150,c:"#0c0620"},
          {x:140,w:85,h:95,c:"#160a38"},{x:235,w:55,h:170,c:"#0c0620"},
          {x:300,w:75,h:120,c:"#12082e"},{x:385,w:50,h:195,c:"#080418"},
          {x:445,w:70,h:130,c:"#12082e"},{x:525,w:60,h:160,c:"#0c0620"},
          {x:595,w:80,h:100,c:"#160a38"},{x:685,w:55,h:180,c:"#080418"},
          {x:750,w:65,h:140,c:"#12082e"},{x:825,w:75,h:115,c:"#0c0620"},
        ].map((b,i) => (
          <g key={i}>
            <rect x={b.x} y={240-b.h} width={b.w} height={b.h} fill={b.c}/>
            {Array.from({length:Math.floor(b.h/30)},(_,r) =>
              Array.from({length:Math.floor(b.w/16)},(_,c) => (
                <rect key={`${r}-${c}`} x={b.x+4+c*16} y={240-b.h+8+r*28}
                  width="9" height="12" rx="2"
                  fill={Math.random()>0.5?"#ffe87a":"#1a0e40"} opacity="0.9"/>
              ))
            )}
          </g>
        ))}
        {/* Terrace railing */}
        <rect x="0" y="210" width="900" height="30" fill="#1e1008"/>
        <rect x="0" y="210" width="900" height="6" fill="#2e1810"/>
        {Array.from({length:16},(_,i) => <rect key={i} x={i*60+8} y="186" width="8" height="24" rx="3" fill="#1e1008"/>)}
        <rect x="0" y="184" width="900" height="8" rx="3" fill="#2e1810"/>
        {/* Fairy lights */}
        <path d="M0 182 Q225 172 450 182 T900 182" fill="none" stroke="#555" strokeWidth="1.5"/>
        {Array.from({length:22},(_,i) => (
          <circle key={i} cx={i*42+10} cy={182+Math.sin(i*0.9)*4} r="4.5"
            fill={["#ffe87a","#ff8fab","#c084fc","#7ec8e3","#fbbf24"][i%5]} opacity="0.95"/>
        ))}
        {/* Potted plants */}
        {[55,185,700,830].map((px,i) => (
          <g key={i}>
            <rect x={px-10} y="196" width="22" height="16" rx="3" fill="#8b4513"/>
            <circle cx={px+1} cy="192" r="14" fill="#2d5a1b"/>
            <circle cx={px-5} cy="194" r="10" fill="#245218"/>
            <circle cx={px+7} cy="195" r="10" fill="#245218"/>
          </g>
        ))}
      </svg>

      {/* Caption */}
      <div className={styles.caption}>{CAPTIONS[phase]}</div>

      {/* ══ SIT / TALK PHASE — chibi characters sitting side by side ══ */}
      <AnimatePresence>
        {(phase === "sit" || phase === "talk") && (
          <motion.div key="sit" className={styles.sitWrap}
            initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
            transition={{duration:0.6}}>

            {/* Heart floating between them */}
            <div className={styles.sitHeart} aria-hidden="true">💕</div>

            {/* Talk bubbles */}
            {phase === "talk" && (
              <div className={styles.talkBubble}>
                {talkLines[talkBubble]}
              </div>
            )}

            <ChibiBoy
              pose="idle" expression={phase==="talk"?"loving":"happy"}
              facing="right" className={styles.sitBoySize} idPrefix="tc-boy"
            />
            <ChibiGirl
              pose="idle" expression={phase==="talk"?"glance":"happy"}
              facing="left" glanceAtBoy={phase==="talk"}
              className={styles.sitGirlSize} idPrefix="tc-girl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ LAP PHASE ══ */}
      <AnimatePresence>
        {phase === "lap" && (
          <motion.div key="lap" className={styles.lapWrap}
            initial={{opacity:0,scale:0.9,y:14}}
            animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0}}
            transition={{duration:0.75,ease:[0.34,1.56,0.64,1]}}>
            <SeatedLapCouple className={styles.lapSvgSize} idPrefix="lap-sc"/>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fireflies */}
      <div className={styles.firefliesWrap} aria-hidden="true">
        {[{t:"52%",l:"16%",d:4.2},{t:"46%",l:"74%",d:4.9},{t:"64%",l:"82%",d:3.8},{t:"60%",l:"10%",d:4.5},{t:"38%",l:"56%",d:5.1}].map((f,i) => (
          <div key={i} className={styles.firefly}
            style={{top:f.t,left:f.l,animationDuration:`${f.d}s`,animationDelay:`${i*0.8}s`}}/>
        ))}
      </div>

      {/* Click sparkles */}
      <div className={styles.sparkleLayer} aria-hidden="true">
        {hearts.map(s => (
          <span key={s.id} className={styles.clickSparkle} style={{left:`${s.x}%`,top:`${s.y}%`}}>✨</span>
        ))}
      </div>

      {/* Continue button */}
      <AnimatePresence>
        {showContinue && phase === "lap" && (
          <motion.div className={styles.continueWrap}
            initial={{opacity:0,y:20,scale:0.88}}
            animate={{opacity:1,y:0,scale:1}}
            transition={{duration:0.6,ease:[0.34,1.56,0.64,1]}}>
            <motion.button className={styles.continueBtn}
              onClick={() => router.push("/gift")}
              whileHover={{scale:1.06}} whileTap={{scale:0.95}}>
              <span className={styles.shimmer} aria-hidden="true"/>
              Continue to Your Gift&nbsp;→&nbsp;🎁
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
