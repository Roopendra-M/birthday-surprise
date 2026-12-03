"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import styles from "./InteractiveMiniActivity.module.css";

export type ActivityType =
  | "temple_diyas"
  | "temple_reply"
  | "pani_maker"
  | "pani_bite"
  | "terrace_stars"
  | "terrace_stroke";

interface MiniActivityProps {
  type: ActivityType;
  onComplete: (resultText?: string) => void;
}

/* Gentle Web Audio chime feedback on interaction */
function playSoftChime(freq = 660) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
    setTimeout(() => ctx.close().catch(() => {}), 550);
  } catch {
    /* no-op */
  }
}

const DIYA_WISHES = [
  { id: 0, label: "For your smile ✨" },
  { id: 1, label: "For calm walks 🙏" },
  { id: 2, label: "For endless joy 💕" },
];

const TERRACE_STARS = [
  { id: 0, memory: "Bangalore night walks 🌃" },
  { id: 1, memory: "Our daily starting talks 💭" },
  { id: 2, memory: "Your cute laugh 😂💕" },
  { id: 3, memory: "Special place forever 🤍" },
];

export default function InteractiveMiniActivity({ type, onComplete }: MiniActivityProps) {
  const [litDiyas, setLitDiyas] = useState<boolean[]>([false, false, false]);
  const [spice, setSpice] = useState<string>("✨ Perfect Mix");
  const [puriStep, setPuriStep] = useState(0);
  const [litStars, setLitStars] = useState<boolean[]>([false, false, false, false]);
  const [strokeCount, setStrokeCount] = useState(0);

  const handleLightDiya = useCallback((idx: number) => {
    playSoftChime(587 + idx * 90);
    setLitDiyas((prev) => prev.map((v, i) => (i === idx ? true : v)));
  }, []);

  const handlePuriStep = useCallback(() => {
    playSoftChime(523 + puriStep * 110);
    setPuriStep((s) => Math.min(3, s + 1));
  }, [puriStep]);

  const handleStarTap = useCallback((idx: number) => {
    playSoftChime(659 + idx * 80);
    setLitStars((prev) => prev.map((v, i) => (i === idx ? true : v)));
  }, []);

  const handleStroke = useCallback(() => {
    playSoftChime(440 + strokeCount * 45);
    setStrokeCount((c) => c + 1);
  }, [strokeCount]);

  /* ── 1. Temple Date: Light 3 Diyas ──────────────────────── */
  if (type === "temple_diyas") {
    const allLit = litDiyas.every(Boolean);
    return (
      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        <div className={styles.heading}>Light 3 Diyas Together at the Temple 🪔</div>
        <p className={styles.sub}>Tap each diya to light it and make a little wish</p>

        <div className={styles.diyaRow}>
          {DIYA_WISHES.map((d, i) => (
            <button
              key={d.id}
              type="button"
              className={`${styles.diyaCard} ${litDiyas[i] ? styles.diyaLit : ""}`}
              onClick={() => handleLightDiya(i)}
            >
              <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
                {litDiyas[i] && (
                  <ellipse
                    cx="20"
                    cy="12"
                    rx="5"
                    ry="9"
                    fill="#fde047"
                    className={styles.diyaFlameGlow}
                  />
                )}
                <path d="M8 24 Q20 35 32 24 Z" fill="#b45309" stroke="#fde68a" strokeWidth="1.5" />
                <ellipse cx="20" cy="24" rx="12" ry="3.5" fill="#d97706" />
              </svg>
              <span className={styles.diyaLabel}>
                {litDiyas[i] ? d.label : "Tap to light ✨"}
              </span>
            </button>
          ))}
        </div>

        {allLit && (
          <motion.button
            type="button"
            className={styles.actionBtn}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => onComplete("3 Temple Diyas Lit 🪔")}
          >
            Walk Together Around Temple → 🌸
          </motion.button>
        )}
      </motion.div>
    );
  }

  /* ── 2. Temple Date: Tease Reply ────────────────────────── */
  if (type === "temple_reply") {
    return (
      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.heading}>He got caught staring at you! 😳</div>
        <p className={styles.sub}>What do you say back to him?</p>
        <div className={styles.choiceRow}>
          <button
            type="button"
            className={styles.choicePill}
            onClick={() => {
              playSoftChime(660);
              onComplete("Ohhh temple aa? 😂");
            }}
          >
            &ldquo;Ohhh temple aa? 😂 Okay okay...&rdquo;
          </button>
          <button
            type="button"
            className={styles.choicePill}
            onClick={() => {
              playSoftChime(740);
              onComplete("You're cute when you blush 😳💕");
            }}
          >
            &ldquo;You&apos;re cute when you lie 😳💕&rdquo;
          </button>
        </div>
      </motion.div>
    );
  }

  /* ── 3. Pani Puri Date: Make Your Plate ─────────────────── */
  if (type === "pani_maker") {
    const stepLabels = [
      "1️⃣ Tap to Crack Crispy Puri 🥟",
      "2️⃣ Tap to Add Potato Masala 🥔",
      "3️⃣ Tap to Dip in Mint Pani 🌿",
    ];
    return (
      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.heading}>Prepare Your Pani Puri! 🍜✨</div>
        <p className={styles.sub}>Pick your spice level, then tap to make it:</p>

        <div className={styles.choiceRow}>
          {["🌶️ Extra Spicy", "🍯 Sweet & Tangy", "✨ Perfect Mix"].map((opt) => (
            <button
              key={opt}
              type="button"
              className={`${styles.choicePill} ${spice === opt ? styles.choicePillActive : ""}`}
              onClick={() => {
                playSoftChime(540);
                setSpice(opt);
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className={styles.puriSteps}>
          <span>{puriStep >= 1 ? "✅ Puri" : "○ Puri"}</span>
          <span>→</span>
          <span>{puriStep >= 2 ? "✅ Masala" : "○ Masala"}</span>
          <span>→</span>
          <span>{puriStep >= 3 ? "✅ Mint Pani" : "○ Mint Pani"}</span>
        </div>

        {puriStep < 3 ? (
          <motion.button
            type="button"
            className={styles.puriBuildBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handlePuriStep}
          >
            {stepLabels[puriStep]}
          </motion.button>
        ) : (
          <motion.button
            type="button"
            className={styles.actionBtn}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => onComplete(`${spice} Pani Puri`)}
          >
            Plate Ready! Let Him Serve You → 🥺
          </motion.button>
        )}
      </motion.div>
    );
  }

  /* ── 4. Pani Puri Date: Open Wide Bite ──────────────────── */
  if (type === "pani_bite") {
    return (
      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.heading}>He&apos;s nervous holding it out to you 🥺</div>
        <div className={styles.choiceRow}>
          <motion.button
            type="button"
            className={styles.actionBtn}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              playSoftChime(784);
              onComplete("Took a happy bite! 😍");
            }}
          >
            Open Wide &amp; Take a Bite! 😋💕
          </motion.button>
        </div>
      </motion.div>
    );
  }

  /* ── 5. Terrace Date: Tap 4 Stars ───────────────────────── */
  if (type === "terrace_stars") {
    const allLit = litStars.every(Boolean);
    return (
      <motion.div
        className={`${styles.panel} ${styles.panelDark}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.heading}>Tap the 4 Glowing Stars Above Us ⭐</div>
        <p className={styles.sub}>Each star holds a little thought I keep in my heart</p>

        <div className={styles.starGrid}>
          {TERRACE_STARS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              className={`${styles.starBtn} ${litStars[idx] ? styles.starBtnLit : ""}`}
              onClick={() => handleStarTap(idx)}
            >
              <span>{litStars[idx] ? "🌟" : "⭐"}</span>
              <span>{litStars[idx] ? st.memory : `Tap Star ${idx + 1}`}</span>
            </button>
          ))}
        </div>

        {allLit && (
          <motion.button
            type="button"
            className={styles.actionBtn}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => onComplete("Lit 4 Memory Stars ⭐")}
          >
            Keep Talking Under the Moon → 🌙
          </motion.button>
        )}
      </motion.div>
    );
  }

  /* ── 6. Terrace Date: Gently Stroke His Hair ────────────── */
  return (
    <motion.div
      className={`${styles.panel} ${styles.panelDark}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className={styles.heading}>He&apos;s resting peacefully on your lap 🌙</div>
      <p className={styles.sub}>
        {strokeCount === 0
          ? "Tap gently to run your fingers through his hair..."
          : strokeCount === 1
          ? "He smiles softly with closed eyes... 🥺"
          : strokeCount === 2
          ? "Calm breathing under the moonlight... 💕"
          : "He feels completely safe & peaceful with you 🤍"}
      </p>

      {strokeCount < 3 ? (
        <motion.button
          type="button"
          className={styles.actionBtn}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleStroke}
        >
          🤍 Stroke His Hair Gently ({strokeCount}/3)
        </motion.button>
      ) : (
        <motion.button
          type="button"
          className={styles.actionBtn}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => onComplete("Peaceful Moonlit Rest 🌙")}
        >
          Reveal Your Real Date Pass → 🎟️
        </motion.button>
      )}
    </motion.div>
  );
}
