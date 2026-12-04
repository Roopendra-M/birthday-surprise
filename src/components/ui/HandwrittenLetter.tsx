"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import styles from "./HandwrittenLetter.module.css";

/* ── Default letter text ─────────────────────────────────── */
const DEFAULT_LETTER = `Hi Mouni 🤍...

Firstly, thanks for everything. Nenu konchem boring, introvert type... ekkuva mandi tho easy ga mingle avvanu, naa feelings kuda proper ga express cheyyalenu 😅. Kaani nenu ala unna kuda, nuvvu naatho matladav. Sometimes, I genuinely felt like maybe I'm something special to you.

Ee madhya nuvvu chaala gurthosthunnav. Em special reason kuda ledu... just ala, random ga edho oka time lo mana conversations gurthosthayi. Mana daggara unna aa small moments anni miss avuthunna.

Bangalore lo manam ala walks ki vellam kadha... nuvvu, nenu ala walk chesthu edho random topics maatladukunevallam. Honestly, adi naaku chaala special 🌃. Appudu avi normal moments la anipinchayi, but ippudu gurthu cheskunte chaala baaga anipisthundi.

Starting lo manam daily maatladukunevallam kadha... aa phase kuda chaala miss avuthunna.

And one more thing... nenu ninnu chaala saarlu ibbandhi pettanu. Daaniki really sorry 🙃. Ninnu hurt cheyyalani or ibbandhi pettalani eppudu intention kaadu. Konni sarlu naa feelings ni ela handle cheyyalo, ela cheppalo naake teliyaka ala jarigipoyindi.

Nen ninnu ignore chesthunna ani eppudu anukoku. Konni sarlu nene silent aipotha, anthe.

Honestly, I always wanted to be with you. Kaani life lo konni things mana control lo undavu kadha.

Nuvvu naa life lo eppatiki naa little Delulu ❤️ laane untav 😅.
Konni people ni mana life lo kaligi undakapoyina, mana mind lo special place lo unchukuntam kadha. 🤍

Nuvvu eppudu ilane chinna pillala allari chesthu, happy ga undu 😂. And please, ninnu nuvvu eppudu restrict cheskoku. Neeku nachinattu undu, neeku nachina things cheyyi.

Mana madhya em jarigina, manam kalisi spend chesina aa small moments naaku eppudu special gaane untayi.

Take care, Mouni. 🤍
Always be happy.`;

/* ── Polaroid data ───────────────────────────────────────── */
const PHOTOS = [
  { src: "/photos/file_0000000022a071faa1310622e4732cd2.png", caption: "Our memories 💕", rot: -4 },
  { src: "/photos/SAVE_20260311_174458.jpg", caption: "Together always ❤️", rot: 3 },
  { src: "/photos/IMG_20260307_204136.jpg", caption: "Night vibes 🌙", rot: -2 },
];

const TYPEWRITER_SPEED = 22; // ms per character

/* ── Date option pop-up data ─────────────────────────────── */
interface DateOption {
  id: "temple" | "pani" | "terrace";
  emoji: string;
  label: string;
  description: string;
  gradient: string;
  borderColor: string;
  labelColor?: string;
  descColor?: string;
}

const DATE_OPTIONS: DateOption[] = [
  {
    id: "temple",
    emoji: "🛕",
    label: "Temple Date",
    description: "Saree tho, pancha tho — Narasimha Swami Temple lo pradakshana together 🙏🌸",
    gradient: "linear-gradient(155deg,#fffbeb 0%,#fde68a 22%,#ffe4e6 100%)",
    borderColor: "rgba(251,191,36,0.6)",
  },
  {
    id: "pani",
    emoji: "🍜",
    label: "Pani Puri Date",
    description: "Evening street lo pani puri stall — he'll feed you every single one 🥺💕",
    gradient: "linear-gradient(155deg,#faf5ff 0%,#ede9fe 48%,#fce7f3 100%)",
    borderColor: "rgba(167,139,250,0.6)",
  },
  {
    id: "terrace",
    emoji: "🌙",
    label: "Something Else...",
    description: "Moonlit terrace night — talking, laughing, then he rests his head on your lap 💕",
    gradient: "linear-gradient(155deg,#0f0a24 0%,#1a0a2e 50%,#2d1b4e 100%)",
    borderColor: "rgba(129,140,248,0.7)",
    labelColor: "#c4b5fd",
    descColor: "#a78bfa",
  },
];

export default function HandwrittenLetter() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [fullText] = useState(DEFAULT_LETTER);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(DEFAULT_LETTER);
  const [done, setDone] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef = useRef(0);

  /* ── Typewriter effect ─────────────────────────────────── */
  const startTypewriter = useCallback((src: string) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    indexRef.current = 0;
    setText("");
    setDone(false);

    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      setText(src.slice(0, indexRef.current));
      if (indexRef.current >= src.length) {
        clearInterval(intervalRef.current!);
        setDone(true);
      }
    }, TYPEWRITER_SPEED);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    startTypewriter(fullText);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [fullText, startTypewriter]);

  /* ── Toggle edit mode ──────────────────────────────────── */
  const toggleEdit = () => {
    if (editing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setText("");
      setDone(false);
      setTimeout(() => startTypewriter(editText), 50);
    }
    setEditing((e) => !e);
  };

  /* ── Skip typewriter on click ──────────────────────────── */
  const skipTypewriter = () => {
    if (done || editing) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setText(editText);
    setDone(true);
  };

  /* ── Navigate to scene ─────────────────────────────────── */
  const goToScene = useCallback((id: DateOption["id"]) => {
    router.push(`/break-time?scene=${id}`);
  }, [router]);

  return (
    <>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* ── Paper sheet ── */}
        <div className={styles.paper} onClick={skipTypewriter} style={{ cursor: done ? "default" : "pointer" }}>

          {/* Edit / Done button */}
          <button className={styles.editBtn} onClick={(e) => { e.stopPropagation(); toggleEdit(); }}>
            {editing ? "✓ Done" : "✏️ Edit"}
          </button>

          {/* Flower & heart stickers */}
          <span className={styles.sticker} style={{ top: -18, left: 18, fontSize: 28 }}>🌸</span>
          <span className={styles.sticker} style={{ top: -14, right: 52, fontSize: 22 }}>🌺</span>
          <span className={styles.sticker} style={{ bottom: 12, left: -8, fontSize: 20 }}>🌼</span>
          <span className={styles.sticker} style={{ top: 60, left: 14, fontSize: 16 }}>💕</span>
          <span className={styles.sticker} style={{ top: 130, left: 10, fontSize: 14 }}>❤️</span>
          <span className={styles.sticker} style={{ bottom: 60, right: 12, fontSize: 18 }}>💖</span>
          <span className={styles.sticker} style={{ top: 20, right: 12, fontSize: 15 }}>✨</span>

          {/* Letter content */}
          {editing ? (
            <textarea
              className={styles.textarea}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              aria-label="Edit your letter"
              spellCheck
            />
          ) : (
            <div className={styles.letterText} aria-live="polite">
              {text}
              {!done && <span className={styles.cursor} aria-hidden="true" />}
            </div>
          )}
        </div>

        {/* ── Polaroid images ── */}
        <div className={styles.polaroidRow}>
          {PHOTOS.map((p, i) => (
            <motion.div
              key={i}
              className={styles.polaroid}
              style={{ rotate: p.rot }}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
            >
              <div className={styles.tape} style={{ transform: `translateX(-50%) rotate(${-p.rot + 2}deg)` }} />
              <div className={styles.polaroidPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption} className={styles.polaroidImg} />
              </div>
              <div className={styles.polaroidCaption}>{p.caption}</div>
            </motion.div>
          ))}
        </div>

        {/* ── Signature ── */}
        <div className={styles.signatureBlock}>
          <span className={styles.signatureYours}>Yours</span>
          <span className={styles.signatureName}>Roopendra</span>
        </div>

        {/* ── Continue button — goes to song first ── */}
        <AnimatePresence>
          {done && !editing && (
            <motion.button
              className={styles.continueBtn}
              onClick={() => router.push("/song")}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <span className={styles.continueBtnShimmer} aria-hidden="true" />
              Continue 💌
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ══════════════════════════════════════════════════════
          FULL-SCREEN MODAL — Enhanced Romantic Date Choice
          ══════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
            role="dialog"
            aria-modal="true"
            aria-label="Choose a date activity"
          >
            <motion.div
              className={styles.modalCard}
              initial={{ opacity: 0, scale: 0.78, y: 56 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 28 }}
              transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {/* Close button */}
              <button className={styles.modalClose} onClick={() => setShowModal(false)} aria-label="Close">×</button>

              {/* Floating deco hearts */}
              {["💕","🌸","✨","💖","🌺","💫"].map((e, i) => (
                <span key={i} className={styles.modalDecorHeart}
                  style={{
                    top: i < 3 ? `${8 + i * 6}%` : undefined,
                    bottom: i >= 3 ? `${8 + (i-3) * 6}%` : undefined,
                    left: i % 2 === 0 ? `${5 + i * 2}%` : undefined,
                    right: i % 2 !== 0 ? `${5 + i * 2}%` : undefined,
                    animationDelay: `${i * 0.4}s`,
                  }}
                  aria-hidden="true">{e}</span>
              ))}

              {/* Chibi couple image in modal */}
              <motion.div
                className={styles.modalChibiWrap}
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/chibi/couple-standing.png"
                  alt="Us 💕"
                  className={styles.modalChibiImg}
                />
              </motion.div>

              {/* Heading */}
              <motion.div
                className={styles.modalHeadBlock}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.4 }}
              >
                <span className={styles.modalEmoji}>🥺</span>
                <h2 className={styles.modalTitle}>I think you&apos;re tired now...</h2>
                <p className={styles.modalSub}>
                  Alasyam aipoindi... oka chinna break teesukundama?
                  <br />
                  <span className={styles.modalSubLight}>Ekkadi ki velladdam? 💕</span>
                </p>
              </motion.div>

              {/* Three date option cards */}
              <div className={styles.modalOptionsGrid}>
                {DATE_OPTIONS.map((opt, idx) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    className={styles.modalOptionCard}
                    style={{ background: opt.gradient, borderColor: opt.borderColor }}
                    onClick={() => goToScene(opt.id)}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.32 + idx * 0.1, duration: 0.42 }}
                    whileHover={{ y: -7, scale: 1.05, boxShadow: "0 20px 48px rgba(107,32,70,0.22)" }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={opt.label}
                  >
                    <span className={styles.modalOptionShimmer} aria-hidden="true" />
                    <span className={styles.modalOptionEmoji} style={{ animationDelay: `${idx * 0.4}s` }} aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span className={styles.modalOptionLabel} style={opt.labelColor ? { color: opt.labelColor } : undefined}>
                      {opt.label}
                    </span>
                    <p className={styles.modalOptionDesc} style={opt.descColor ? { color: opt.descColor } : undefined}>
                      {opt.description}
                    </p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
