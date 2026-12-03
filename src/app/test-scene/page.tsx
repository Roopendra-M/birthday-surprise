"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Story beats for Pani Puri scene ───────────────────── */
interface Beat {
  id: number;
  boyImg: string | null;
  girlImg: string | null;
  boyPos: "left" | "right" | "center-left" | "off-left";
  girlPos: "right" | "left" | "center-right" | "off-right";
  boyAnim: "walk-in" | "idle" | "lean" | "laugh" | "hidden";
  girlAnim: "walk-in" | "idle" | "excited" | "laugh" | "eat" | "hidden";
  dialog: string;
  speaker: "boy" | "girl" | "narrator";
  bg: string;
  effect: "hearts" | "sparkles" | "none";
  bgShift: number; // parallax shift %
}

const BEATS: Beat[] = [
  {
    id: 0,
    boyImg: "/chibi/pani-arriving.png",
    girlImg: null,
    boyPos: "left", girlPos: "off-right",
    boyAnim: "walk-in", girlAnim: "hidden",
    dialog: "Evening street lo walk chestunte... 🌆",
    speaker: "narrator",
    bg: "/chibi/bg-pani.png",
    effect: "none", bgShift: 0,
  },
  {
    id: 1,
    boyImg: "/chibi/pani-arriving.png",
    girlImg: null,
    boyPos: "left", girlPos: "off-right",
    boyAnim: "idle", girlAnim: "hidden",
    dialog: "Ee road lo anni saari walk chesam kada... 😊",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "none", bgShift: 0,
  },
  {
    id: 2,
    boyImg: "/chibi/pani-arriving.png",
    girlImg: null,
    boyPos: "center-left", girlPos: "center-right",
    boyAnim: "idle", girlAnim: "walk-in",
    dialog: "Ayyo!! PANI PURI!! Poda poda!! 😍🏃",
    speaker: "girl",
    bg: "/chibi/bg-pani.png",
    effect: "sparkles", bgShift: -5,
  },
  {
    id: 3,
    boyImg: "/chibi/pani-arriving.png",
    girlImg: null,
    boyPos: "left", girlPos: "off-right",
    boyAnim: "idle", girlAnim: "excited",
    dialog: "Wait wait wait— Nuvvu ila rush avutav 😨",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "sparkles", bgShift: -5,
  },
  {
    id: 4,
    boyImg: "/chibi/pani-asking.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "lean", girlAnim: "idle",
    dialog: "Oka vishayam adugovanaa...? 😅",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -8,
  },
  {
    id: 5,
    boyImg: "/chibi/pani-asking.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "idle", girlAnim: "idle",
    dialog: "Adugu adugu, cheppu! 😊",
    speaker: "girl",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -8,
  },
  {
    id: 6,
    boyImg: "/chibi/pani-asking.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "lean", girlAnim: "idle",
    dialog: "Nenu... ee puri nee naaku pedatana? 🥺",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -8,
  },
  {
    id: 7,
    boyImg: "/chibi/pani-asking.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "idle", girlAnim: "excited",
    dialog: "😳 ... okay fine!! Pedite pedu! 😂",
    speaker: "girl",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -8,
  },
  {
    id: 8,
    boyImg: "/chibi/pani-feeding.png",
    girlImg: null,
    boyPos: "center-left", girlPos: "center-right",
    boyAnim: "lean", girlAnim: "eat",
    dialog: "He carefully holds the puri toward her... 💕",
    speaker: "narrator",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -12,
  },
  {
    id: 9,
    boyImg: "/chibi/pani-feeding.png",
    girlImg: null,
    boyPos: "center-left", girlPos: "center-right",
    boyAnim: "idle", girlAnim: "eat",
    dialog: "Bagundaa? 😊",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -12,
  },
  {
    id: 10,
    boyImg: "/chibi/pani-reaction.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "laugh", girlAnim: "laugh",
    dialog: "SOOO GOOD!! 🤩 Meeru chestey inka tasty ga untundi!!",
    speaker: "girl",
    bg: "/chibi/bg-pani.png",
    effect: "sparkles", bgShift: -6,
  },
  {
    id: 11,
    boyImg: "/chibi/pani-reaction.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "laugh", girlAnim: "laugh",
    dialog: "😂 Nuvvu ila untav ante naaku chaala istam! 💕",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -6,
  },
  {
    id: 12,
    boyImg: "/chibi/pani-reaction.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "idle", girlAnim: "excited",
    dialog: "Enti anta?! 😏 Cheppu cheppu!!",
    speaker: "girl",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -6,
  },
  {
    id: 13,
    boyImg: "/chibi/pani-reaction.png",
    girlImg: null,
    boyPos: "left", girlPos: "right",
    boyAnim: "idle", girlAnim: "idle",
    dialog: "... Malli radam idhey stall ki 😊",
    speaker: "boy",
    bg: "/chibi/bg-pani.png",
    effect: "hearts", bgShift: -6,
  },
];

/* ─── Particle config ───────────────────────────────────── */
const HEART_EMOJIS = ["💕","💖","❤️","💗","💞"];
const SPARKLE_EMOJIS = ["✨","⭐","💫","🌟","🎇"];

export default function TestScene() {
  const [beat, setBeat] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [typing, setTyping] = useState(false);
  const [particles, setParticles] = useState<{id:number; x:number; e:string; dur:number}[]>([]);
  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const particleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const current = BEATS[beat];

  /* ── Typewriter ── */
  useEffect(() => {
    if (typingRef.current) clearInterval(typingRef.current);
    setDisplayText("");
    setTyping(true);
    let i = 0;
    const text = current.dialog;
    typingRef.current = setInterval(() => {
      i++;
      setDisplayText(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(typingRef.current!);
        setTyping(false);
      }
    }, 32);
    return () => { if (typingRef.current) clearInterval(typingRef.current); };
  }, [beat, current.dialog]);

  /* ── Particles ── */
  useEffect(() => {
    if (current.effect === "none") { setParticles([]); return; }
    if (particleRef.current) clearInterval(particleRef.current);
    const emojis = current.effect === "hearts" ? HEART_EMOJIS : SPARKLE_EMOJIS;
    particleRef.current = setInterval(() => {
      setParticles(p => [...p.slice(-16), {
        id: Date.now(),
        x: 10 + Math.random() * 80,
        e: emojis[Math.floor(Math.random() * emojis.length)],
        dur: 2.5 + Math.random() * 2,
      }]);
    }, 500);
    return () => { if (particleRef.current) clearInterval(particleRef.current); };
  }, [beat, current.effect]);

  /* ── Advance ── */
  const advance = useCallback(() => {
    if (typing) {
      if (typingRef.current) clearInterval(typingRef.current);
      setDisplayText(current.dialog);
      setTyping(false);
      return;
    }
    if (beat < BEATS.length - 1) setBeat(b => b + 1);
  }, [typing, beat, current.dialog]);

  /* ── Keyboard support ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "ArrowRight" || e.key === "Enter") advance();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance]);

  /* ── Character position helpers ── */
  const boyStyle = (): React.CSSProperties => {
    const positions: Record<Beat["boyPos"], string> = {
      "left": "12%", "center-left": "22%", "right": "55%", "off-left": "-20%",
    };
    return { left: positions[current.boyPos] };
  };

  const girlStyle = (): React.CSSProperties => {
    const positions: Record<Beat["girlPos"], string> = {
      "right": "auto", "left": "12%", "center-right": "auto", "off-right": "auto",
    };
    const rights: Record<Beat["girlPos"], string> = {
      "right": "10%", "left": "auto", "center-right": "18%", "off-right": "-20%",
    };
    return { left: positions[current.girlPos], right: rights[current.girlPos] };
  };

  /* ── Animation variants for characters ── */
  const getCharAnimate = (anim: Beat["boyAnim"] | Beat["girlAnim"], side: "left"|"right") => {
    if (anim === "lean")  return { opacity: 1, x: side === "left" ? 24 : -24, scale: 1.04 };
    if (anim === "eat")   return { opacity: 1, x: side === "right" ? -20 : 0, scale: 1.02 };
    return { opacity: 1, x: 0, scale: 1 };
  };
  const getCharInitial = (side: "left"|"right") =>
    ({ opacity: 0, x: side === "left" ? -120 : 120, scale: 0.85 });

  /* ── CSS animation class for living feel ── */
  const getAnimClass = (anim: string) => {
    if (anim === "idle") return "anim-idle";
    if (anim === "walk-in") return "anim-walkin";
    if (anim === "lean") return "anim-lean";
    if (anim === "laugh") return "anim-laugh";
    if (anim === "excited") return "anim-excited";
    if (anim === "eat") return "anim-eat";
    return "";
  };

  const isLast = beat === BEATS.length - 1 && !typing;

  return (
    <>
      {/* Global animation keyframes */}
      <style>{`
        @keyframes idleBob    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes leanIn     { 0%,100%{transform:translateX(0) rotate(0deg)} 50%{transform:translateX(8px) rotate(2deg)} }
        @keyframes laughShake { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-3deg)} 75%{transform:rotate(3deg)} }
        @keyframes excitedBounce { 0%,100%{transform:translateY(0) scale(1)} 30%{transform:translateY(-14px) scale(1.06)} 60%{transform:translateY(-6px) scale(1.03)} }
        @keyframes eatLean    { 0%,100%{transform:translateX(0)} 50%{transform:translateX(-10px) rotate(-3deg)} }
        @keyframes walkInBob  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes particleRise { 0%{transform:translateY(0) scale(0.7);opacity:0} 20%{opacity:1} 100%{transform:translateY(-220px) scale(1.3);opacity:0} }
        @keyframes bgKen      { 0%{transform:scale(1) translateX(0)} 100%{transform:scale(1.06) translateX(-2%)} }
        @keyframes dialogSlideUp { 0%{transform:translateY(30px);opacity:0} 100%{transform:translateY(0);opacity:1} }
        @keyframes namePop    { 0%{transform:scale(0.7);opacity:0} 100%{transform:scale(1);opacity:1} }
        @keyframes cursorBlink{ 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes tapPulse   { 0%,100%{opacity:0.5;transform:translateX(0)} 50%{opacity:1;transform:translateX(4px)} }
        @keyframes continuePop{ 0%{transform:scale(0.8);opacity:0} 100%{transform:scale(1);opacity:1} }
        @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes progressFill{ 0%{width:0%} 100%{width:100%} }

        .anim-idle    { animation: idleBob 2.6s ease-in-out infinite; }
        .anim-walkin  { animation: walkInBob 0.7s ease-in-out infinite; }
        .anim-lean    { animation: leanIn 2s ease-in-out infinite; }
        .anim-laugh   { animation: laughShake 0.5s ease-in-out infinite; }
        .anim-excited { animation: excitedBounce 0.9s ease-in-out infinite; }
        .anim-eat     { animation: eatLean 1.4s ease-in-out infinite; }
      `}</style>

      <div
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "#0a0510", overflow: "hidden",
          fontFamily: "var(--font-baloo), sans-serif",
          cursor: "pointer",
        }}
        onClick={advance}
      >
        {/* ── BACKGROUND with parallax ── */}
        <AnimatePresence mode="wait">
          <motion.div key={current.bg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{ position: "absolute", inset: 0, overflow: "hidden" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.bg} alt=""
              style={{
                width: "108%", height: "108%",
                objectFit: "cover", objectPosition: "center",
                position: "absolute",
                left: `${current.bgShift}%`,
                top: "-4%",
                transition: "left 1.2s ease",
                animation: "bgKen 20s ease-in-out infinite alternate",
              }}
              aria-hidden="true"
            />
            {/* gradient overlay */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.72) 100%)",
            }}/>
          </motion.div>
        </AnimatePresence>

        {/* ── PARTICLES ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3, overflow: "hidden" }}>
          <AnimatePresence>
            {particles.map(p => (
              <motion.span key={p.id}
                initial={{ opacity: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 1, 0], y: -220, scale: [0.6, 1.2, 1.3, 0.8] }}
                transition={{ duration: p.dur, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  bottom: "28%",
                  left: `${p.x}%`,
                  fontSize: "22px",
                  pointerEvents: "none",
                }}
              >
                {p.e}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* ── TOP HUD ── */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0.75rem 1.2rem",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)",
        }}>
          {/* Back button */}
          <button
            onClick={(e) => { e.stopPropagation(); window.location.href = "/break-time"; }}
            style={{
              padding: "0.4rem 1rem", borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.3)",
              background: "rgba(0,0,0,0.4)", color: "white",
              fontSize: "0.85rem", fontWeight: 700, cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            ← Back
          </button>

          {/* Scene title */}
          <div style={{
            padding: "0.3rem 0.9rem", borderRadius: "999px",
            background: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.9)",
            fontSize: "0.82rem", fontWeight: 700,
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(249,123,184,0.3)",
          }}>
            🍜 Pani Puri Date
          </div>

          {/* Progress bar */}
          <div style={{
            width: "clamp(80px,14vw,140px)", height: "5px",
            background: "rgba(255,255,255,0.15)", borderRadius: "999px", overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${((beat + 1) / BEATS.length) * 100}%`,
              background: "linear-gradient(90deg, #f97bb8, #e91e78)",
              borderRadius: "999px",
              transition: "width 0.4s ease",
            }}/>
          </div>
        </div>

        {/* ── CHARACTER — single image with full animation ── */}
        <AnimatePresence mode="wait">
          {current.boyImg && (
            <motion.div
              key={`${beat}-char`}
              initial={getCharInitial("left")}
              animate={getCharAnimate(current.boyAnim, "left")}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring" as const, stiffness: 70, damping: 16 }}
              style={{
                position: "absolute",
                bottom: "clamp(160px, 22vh, 220px)",
                width: "clamp(260px, 50vw, 520px)",
                maxWidth: "60vw",
                ...boyStyle(),
                zIndex: 5,
                pointerEvents: "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.boyImg}
                alt=""
                className={getAnimClass(current.boyAnim)}
                style={{
                  width: "100%", height: "auto",
                  objectFit: "contain",
                  filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.5))",
                  transformOrigin: "bottom center",
                }}
                aria-hidden="true"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── DIALOG BOX ── */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 8,
        }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={beat}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                margin: "0 auto",
                width: "min(900px, 100%)",
                background: "linear-gradient(135deg, rgba(8,3,22,0.96) 0%, rgba(18,6,42,0.97) 100%)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderTop: "1.5px solid rgba(249,123,184,0.4)",
                borderLeft: "1.5px solid rgba(249,123,184,0.2)",
                borderRight: "1.5px solid rgba(249,123,184,0.2)",
                borderRadius: "1.5rem 1.5rem 0 0",
                padding: "clamp(1rem,3vw,1.4rem) clamp(1.1rem,4vw,1.8rem) clamp(1.1rem,3vw,1.5rem)",
                minHeight: "clamp(140px, 20vh, 180px)",
                display: "flex", flexDirection: "column", gap: "0.5rem",
              }}
            >
              {/* Speaker name badge */}
              {current.speaker !== "narrator" && (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  style={{
                    display: "inline-block",
                    width: "fit-content",
                    padding: "0.2rem 0.9rem",
                    borderRadius: "999px",
                    fontSize: "0.88rem",
                    fontWeight: 800,
                    ...(current.speaker === "boy"
                      ? { background: "rgba(96,165,250,0.18)", color: "#93c5fd", border: "1px solid rgba(96,165,250,0.4)" }
                      : { background: "rgba(249,123,184,0.18)", color: "#fbcfe8", border: "1px solid rgba(249,123,184,0.4)" }
                    ),
                  }}
                >
                  {current.speaker === "boy" ? "Roopendra 💙" : "Mouni 💕"}
                </motion.div>
              )}

              {/* Dialog text */}
              <p style={{
                fontFamily: "var(--font-patrick), cursive",
                fontSize: "clamp(1.08rem, 2.5vw, 1.32rem)",
                color: current.speaker === "narrator" ? "rgba(210,190,255,0.92)" : "rgba(255,255,255,0.97)",
                fontStyle: current.speaker === "narrator" ? "italic" : "normal",
                lineHeight: 1.6,
                margin: 0, flex: 1,
                minHeight: "2.4em",
              }}>
                {displayText}
                {typing && (
                  <span style={{
                    display: "inline-block", color: "#f97bb8",
                    animation: "cursorBlink 0.8s step-end infinite",
                    fontWeight: 400,
                  }}>|</span>
                )}
              </p>

              {/* Bottom hint */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: "2rem" }}>
                {/* Beat counter */}
                <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.3)" }}>
                  {beat + 1} / {BEATS.length}
                </span>

                {isLast ? (
                  <motion.button
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={(e) => { e.stopPropagation(); window.location.href = "/gift"; }}
                    style={{
                      position: "relative",
                      padding: "0.68rem 1.7rem",
                      borderRadius: "999px", border: "none",
                      background: "linear-gradient(135deg, #f97bb8, #e91e78)",
                      color: "white", fontSize: "0.95rem", fontWeight: 800,
                      cursor: "pointer", overflow: "hidden",
                      boxShadow: "0 6px 24px rgba(233,30,120,0.5)",
                    }}
                  >
                    <span style={{
                      position: "absolute", inset: 0,
                      background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 2.2s linear infinite",
                    }}/>
                    Continue to Your Gift → 🎁
                  </motion.button>
                ) : !typing ? (
                  <span style={{
                    fontSize: "0.78rem", fontWeight: 700,
                    color: "rgba(249,123,184,0.65)",
                    animation: "tapPulse 1.6s ease-in-out infinite",
                  }}>
                    tap to continue ▶
                  </span>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
