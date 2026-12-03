"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import styles from "./DateVoucherCard.module.css";

export interface VoucherConfig {
  id: "temple" | "pani" | "terrace";
  emoji: string;
  title: string;
  promise: string;
  secretReveal: string;
  secretNote: string;
}

interface DateVoucherCardProps {
  voucher: VoucherConfig;
  detailNote?: string;
  alreadyClaimed: boolean;
  onClaimed: (id: VoucherConfig["id"]) => void;
  onBackToDates: () => void;
  onContinueToGift: () => void;
}

async function fireVoucherConfetti() {
  try {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.55 },
      colors: ["#f97bb8", "#e91e78", "#fde047", "#a98eff", "#ffffff"],
      zIndex: 1200,
    });
  } catch {
    /* no-op */
  }
}

export default function DateVoucherCard({
  voucher,
  detailNote,
  alreadyClaimed,
  onClaimed,
  onBackToDates,
  onContinueToGift,
}: DateVoucherCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokeCountRef = useRef(0);

  const [scratched, setScratched] = useState(alreadyClaimed);
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(alreadyClaimed);

  /* Paint shimmering golden-pink foil onto scratch canvas */
  useEffect(() => {
    if (alreadyClaimed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = (canvas.width = canvas.offsetWidth || 380);
    const h = (canvas.height = canvas.offsetHeight || 112);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f9a8d4");
    grad.addColorStop(0.5, "#fde68a");
    grad.addColorStop(1, "#f472b6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    /* Decorative sparkles */
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc((i * 47 + 19) % w, (i * 31 + 17) % h, 3 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#831843";
    ctx.font = "700 16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ Scratch here to reveal your Date Pass ✨", w / 2, h / 2);
  }, [alreadyClaimed]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (scratched) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      strokeCountRef.current += 1;
      if (strokeCountRef.current >= 16) {
        setScratched(true);
      }
    },
    [scratched]
  );

  const handleClaim = useCallback(async () => {
    if (claiming || claimed) return;
    setClaiming(true);
    setScratched(true);

    try {
      const payload = `🎟️ Mouni claimed a Date Pass: ${voucher.emoji} ${voucher.title}${
        detailNote ? ` (${detailNote})` : ""
      }`;
      await fetch("/api/memories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: payload }),
      });
    } catch {
      /* Even offline, celebrate the claim */
    } finally {
      setClaiming(false);
      setClaimed(true);
      onClaimed(voucher.id);
      fireVoucherConfetti();
    }
  }, [claiming, claimed, voucher, detailNote, onClaimed]);

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${voucher.title} voucher`}
    >
      <motion.div
        className={styles.ticket}
        initial={{ opacity: 0, scale: 0.85, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <span className={styles.badge}>🎟️ Special Date Pass</span>
        <h2 className={styles.title}>
          {voucher.emoji} {voucher.title}
        </h2>
        <p className={styles.promise}>{voucher.promise}</p>

        {/* Scratch-off Reveal Box */}
        <div className={styles.scratchBox}>
          <div className={styles.revealContent}>
            <span className={styles.revealTitle}>{voucher.secretReveal}</span>
            <span className={styles.revealNote}>
              {detailNote ? `${voucher.secretNote} · ${detailNote}` : voucher.secretNote}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            className={`${styles.scratchCanvas} ${scratched ? styles.canvasDone : ""}`}
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
          />
        </div>

        {!scratched && (
          <div className={styles.scratchHintRow}>
            <span>Rub across the golden card above</span>
            <button
              type="button"
              className={styles.quickRevealBtn}
              onClick={() => setScratched(true)}
            >
              or tap to reveal
            </button>
          </div>
        )}

        <div className={styles.actions}>
          {!claimed ? (
            <button
              type="button"
              className={styles.claimBtn}
              onClick={handleClaim}
              disabled={claiming}
            >
              {claiming ? "Saving Date Pass..." : "Claim This Real Date With Me 💕"}
            </button>
          ) : (
            <div className={styles.claimedBanner}>
              ✅ Date Pass Claimed &amp; Sent to Roopendra! 💌
            </div>
          )}

          <div className={styles.subActions}>
            <button type="button" className={styles.secBtn} onClick={onBackToDates}>
              ← Try Another Date
            </button>
            <button type="button" className={styles.secBtn} onClick={onContinueToGift}>
              Continue to Gift → 🎁
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
