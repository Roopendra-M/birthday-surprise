"use client";

import React from "react";
import styles from "./ChibiCouple.module.css";

/* ══════════════════════════════════════════════════
   Types
   ══════════════════════════════════════════════════ */
export type BoyPose = "walk" | "idle" | "offer" | "photo";
export type BoyExpression = "happy" | "loving" | "excited" | "shy";
export type GirlPose = "walk" | "idle" | "surprised" | "receive" | "laugh";
export type GirlExpression = "happy" | "glance" | "surprised" | "loving" | "naughty" | "laugh";

/* ══════════════════════════════════════════════════
   Colour palette — matches reference image exactly
   ══════════════════════════════════════════════════ */
const P = {
  outline:   "#2a1510",
  skin:      "#ffdcc8",
  skinDark:  "#f5b89a",
  blush:     "#ff8fab",
  boyHair:   "#1a0e08",
  boyHairHi: "#3d2218",
  suitBlack: "#1c1c24",
  suitHi:    "#2e2e3a",
  shirtRed:  "#7a1830",
  shirtHi:   "#9e2240",
  girlHair:  "#1a0c08",
  girlHairHi:"#3a2015",
  saree:     "#8b1a2e",
  sareeHi:   "#b52240",
  sareeShad: "#6a1020",
  gold:      "#d4a820",
  goldHi:    "#f5cc50",
  jasmine:   "#fffdf0",
} as const;

/* ══════════════════════════════════════════════════
   Shared <defs> — gradients used across both chars
   ══════════════════════════════════════════════════ */
function Defs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-skin`} cx="40%" cy="35%" r="62%">
        <stop offset="0%" stopColor="#ffe8d8" />
        <stop offset="100%" stopColor={P.skinDark} />
      </radialGradient>
      <radialGradient id={`${id}-blush`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={P.blush} stopOpacity="0.72" />
        <stop offset="100%" stopColor={P.blush} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-bh`} x1="0%" y1="0%" x2="60%" y2="100%">
        <stop offset="0%" stopColor={P.boyHairHi} />
        <stop offset="100%" stopColor={P.boyHair} />
      </linearGradient>
      <linearGradient id={`${id}-gh`} x1="0%" y1="0%" x2="40%" y2="100%">
        <stop offset="0%" stopColor={P.girlHairHi} />
        <stop offset="100%" stopColor={P.girlHair} />
      </linearGradient>
      <linearGradient id={`${id}-suit`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={P.suitHi} />
        <stop offset="100%" stopColor={P.suitBlack} />
      </linearGradient>
      <linearGradient id={`${id}-shirt`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={P.shirtHi} />
        <stop offset="100%" stopColor={P.shirtRed} />
      </linearGradient>
      <linearGradient id={`${id}-saree`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={P.sareeHi} />
        <stop offset="60%" stopColor={P.saree} />
        <stop offset="100%" stopColor={P.sareeShad} />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={P.goldHi} />
        <stop offset="100%" stopColor={P.gold} />
      </linearGradient>
    </defs>
  );
}

/* ══════════════════════════════════════════════════
   BOY HEAD — matches reference: messy tousled hair,
   big round chibi face, rosy cheeks, cute eyes
   ══════════════════════════════════════════════════ */
function BoyHead({ id, expr }: { id: string; expr: BoyExpression }) {
  const happy = expr === "happy" || expr === "shy";
  return (
    <g>
      {/* Back hair mass */}
      <path d="M28 56 Q22 36 38 20 Q52 4 80 2 Q108 4 122 20 Q138 36 132 56 Q128 72 112 76 L48 76 Q32 72 28 56Z"
        fill={`url(#${id}-bh)`} stroke={P.outline} strokeWidth="1.8" />
      {/* Ears */}
      <ellipse cx="26" cy="62" rx="7" ry="9" fill={`url(#${id}-skin)`} stroke={P.outline} strokeWidth="1.6" />
      <ellipse cx="134" cy="62" rx="7" ry="9" fill={`url(#${id}-skin)`} stroke={P.outline} strokeWidth="1.6" />
      {/* Face — big round chibi */}
      <path d="M32 54 Q30 90 80 96 Q130 90 128 54 Q128 18 80 18 Q32 18 32 54Z"
        fill={`url(#${id}-skin)`} stroke={P.outline} strokeWidth="2" />
      {/* Big rosy oval blush cheeks — key feature */}
      <ellipse cx="52" cy="72" rx="16" ry="10" fill={`url(#${id}-blush)`} />
      <ellipse cx="108" cy="72" rx="16" ry="10" fill={`url(#${id}-blush)`} />
      {/* Eyes */}
      {happy ? (
        <>
          {/* Curved happy ^ ^ eyes */}
          <path d="M54 56 Q64 48 74 56" fill="none" stroke={P.outline} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M86 56 Q96 48 106 56" fill="none" stroke={P.outline} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Sparkly anime eyes */}
          <ellipse cx="64" cy="57" rx="9" ry="10" fill={P.outline} />
          <ellipse cx="64" cy="59" rx="6" ry="6.5" fill="#3d2010" />
          <circle cx="67" cy="53" r="3.2" fill="white" />
          <circle cx="60" cy="61" r="1.5" fill="white" opacity="0.8" />
          <ellipse cx="96" cy="57" rx="9" ry="10" fill={P.outline} />
          <ellipse cx="96" cy="59" rx="6" ry="6.5" fill="#3d2010" />
          <circle cx="99" cy="53" r="3.2" fill="white" />
          <circle cx="92" cy="61" r="1.5" fill="white" opacity="0.8" />
        </>
      )}
      {/* Tiny nose */}
      <circle cx="80" cy="68" r="1.8" fill={P.skinDark} />
      {/* Mouth */}
      {expr === "excited" ? (
        <path d="M70 78 Q80 88 90 78 Z" fill={P.shirtRed} stroke={P.outline} strokeWidth="1.6" />
      ) : (
        <path d="M70 78 Q80 85 90 78" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
      )}
      {/* Front tousled hair — matches reference image perfectly */}
      <path d={`
        M30 56
        Q28 28 48 14 Q58 4 70 10 Q72 2 80 4 Q88 2 90 10
        Q102 4 112 14 Q132 28 130 56
        Q124 36 114 30 Q116 44 106 50
        Q102 34 92 30 Q92 46 82 52
        Q76 34 68 32 Q66 46 58 50
        Q54 36 44 32 Q46 46 36 54 Z
      `}
        fill={`url(#${id}-bh)`} stroke={P.outline} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Hair highlight */}
      <path d="M50 22 Q66 14 80 16 M90 16 Q104 14 118 24"
        fill="none" stroke={P.boyHairHi} strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

/* ══════════════════════════════════════════════════
   GIRL HEAD — matches reference: long wavy dark hair,
   jasmine flowers, gold jhumka, cute face, gold necklace
   ══════════════════════════════════════════════════ */
function GirlHead({ id, expr, breeze = false }: { id: string; expr: GirlExpression; breeze?: boolean }) {
  return (
    <g>
      {/* Long wavy back hair — flows past waist in reference */}
      <g className={breeze ? styles.hairBreezeStrong : styles.hairBreeze}>
        <path d={`
          M30 52 Q16 90 22 136 Q16 170 36 186
          Q62 198 80 194 Q98 198 124 186
          Q144 170 138 136 Q146 90 130 52
          Q118 8 80 6 Q42 8 30 52Z
        `} fill={`url(#${id}-gh)`} stroke={P.outline} strokeWidth="2" />
        {/* Wavy side strands */}
        <path d="M22 100 Q12 126 20 158 M138 100 Q148 128 140 160"
          fill="none" stroke={P.girlHairHi} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        {/* Bottom curl tips */}
        <path d="M34 180 Q28 190 36 194 M56 190 Q52 198 60 196 M104 190 Q108 198 100 196 M126 180 Q132 190 124 194"
          fill="none" stroke={P.girlHair} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Gold jhumka earring left */}
      <g className={styles.jhumkaSway}>
        <circle cx="27" cy="72" r="4" fill={`url(#${id}-gold)`} stroke={P.outline} strokeWidth="1" />
        <path d="M22 80 L32 80 L29 73 L25 73Z" fill={`url(#${id}-gold)`} stroke={P.outline} strokeWidth="1" />
        <circle cx="24" cy="82" r="2" fill={P.jasmine} />
        <circle cx="27" cy="83" r="2" fill={P.jasmine} />
        <circle cx="30" cy="82" r="2" fill={P.jasmine} />
      </g>
      {/* Gold jhumka right */}
      <g className={styles.jhumkaSwayR}>
        <circle cx="133" cy="72" r="4" fill={`url(#${id}-gold)`} stroke={P.outline} strokeWidth="1" />
        <path d="M128 80 L138 80 L135 73 L131 73Z" fill={`url(#${id}-gold)`} stroke={P.outline} strokeWidth="1" />
        <circle cx="130" cy="82" r="2" fill={P.jasmine} />
        <circle cx="133" cy="83" r="2" fill={P.jasmine} />
        <circle cx="136" cy="82" r="2" fill={P.jasmine} />
      </g>

      {/* Face */}
      <path d="M32 52 Q30 92 80 96 Q130 92 128 52 Q128 18 80 18 Q32 18 32 52Z"
        fill={`url(#${id}-skin)`} stroke={P.outline} strokeWidth="2" />
      {/* Big rosy oval blush cheeks */}
      <ellipse cx="52" cy="70" rx="16" ry="10" fill={`url(#${id}-blush)`} />
      <ellipse cx="108" cy="70" rx="16" ry="10" fill={`url(#${id}-blush)`} />
      {/* Bindi */}
      <circle cx="80" cy="46" r="2.8" fill={P.saree} />

      {/* Eyes per expression */}
      {(expr === "happy" || expr === "laugh") ? (
        <>
          <path d="M53 54 Q63 46 73 54" fill="none" stroke={P.outline} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M87 54 Q97 46 107 54" fill="none" stroke={P.outline} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : expr === "surprised" ? (
        <>
          <ellipse cx="63" cy="55" rx="9.5" ry="11" fill={P.outline} />
          <ellipse cx="63" cy="57" rx="6.5" ry="7" fill="#3d1c10" />
          <circle cx="66.5" cy="51" r="3.5" fill="white" />
          <ellipse cx="97" cy="55" rx="9.5" ry="11" fill={P.outline} />
          <ellipse cx="97" cy="57" rx="6.5" ry="7" fill="#3d1c10" />
          <circle cx="100.5" cy="51" r="3.5" fill="white" />
        </>
      ) : expr === "naughty" ? (
        <>
          {/* Normal left, squinted right = cheeky look */}
          <ellipse cx="63" cy="55" rx="8" ry="9.5" fill={P.outline} />
          <circle cx="66" cy="51" r="3" fill="white" />
          <ellipse cx="97" cy="56" rx="8" ry="7.5" fill={P.outline} />
          <circle cx="100" cy="52" r="2.8" fill="white" />
          {/* Raised eyebrow */}
          <path d="M90 44 Q97 40 104 43" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Warm loving eyes */}
          <ellipse cx="63" cy="55" rx="8.5" ry="10" fill={P.outline} />
          <ellipse cx="62" cy="57" rx="5.5" ry="5.5" fill="#3d1c10" />
          <circle cx="65.5" cy="51" r="3" fill="white" />
          <circle cx="59" cy="58" r="1.5" fill="white" opacity="0.8" />
          <ellipse cx="97" cy="55" rx="8.5" ry="10" fill={P.outline} />
          <ellipse cx="96" cy="57" rx="5.5" ry="5.5" fill="#3d1c10" />
          <circle cx="99.5" cy="51" r="3" fill="white" />
          <circle cx="93" cy="58" r="1.5" fill="white" opacity="0.8" />
        </>
      )}

      {/* Nose */}
      <circle cx="80" cy="68" r="1.8" fill={P.skinDark} />

      {/* Mouth */}
      {expr === "surprised" ? (
        <ellipse cx="80" cy="80" rx="5.5" ry="6.5" fill={P.shirtRed} stroke={P.outline} strokeWidth="1.8" />
      ) : expr === "laugh" ? (
        <path d="M68 78 Q80 92 92 78 Z" fill={P.shirtRed} stroke={P.outline} strokeWidth="1.8" />
      ) : expr === "naughty" ? (
        <path d="M70 78 Q82 88 92 78" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d="M70 78 Q80 86 90 78" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
      )}

      {/* Front hair parting — wavy soft */}
      <path d={`
        M28 56
        Q28 22 54 10 Q66 4 80 8
        Q94 4 106 10 Q132 22 132 56
        Q124 36 110 28 Q96 22 80 26
        Q64 22 50 28 Q36 36 28 56Z
      `} fill={`url(#${id}-gh)`} stroke={P.outline} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Wavy framing wisps beside face */}
      <path d="M34 44 Q26 62 30 80" fill="none" stroke={P.girlHair} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M126 44 Q134 62 130 80" fill="none" stroke={P.girlHair} strokeWidth="4.5" strokeLinecap="round" />
      {/* Hair sheen */}
      <path d="M48 16 Q64 8 80 10 M92 10 Q108 8 122 18"
        fill="none" stroke={P.girlHairHi} strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

      {/* Jasmine gajra flower cluster — matches reference */}
      <g transform="translate(106, 36) rotate(22)">
        {[
          { cx: 0,  cy: -9,  r: 5.5 },
          { cx: 7,  cy: -3,  r: 5.2 },
          { cx: 9,  cy:  5,  r: 5.5 },
          { cx: 3,  cy: 12,  r: 5.0 },
          { cx:-4,  cy:  5,  r: 4.8 },
          { cx:-6,  cy: -4,  r: 5.0 },
        ].map((b, i) => (
          <g key={i}>
            <circle cx={b.cx} cy={b.cy} r={b.r} fill={P.jasmine} stroke="#d8b860" strokeWidth="1.1" />
            <circle cx={b.cx} cy={b.cy} r={b.r * 0.38} fill={`url(#${id}-gold)`} />
          </g>
        ))}
      </g>
    </g>
  );
}

/* ══════════════════════════════════════════════════
   ChibiBoy — black suit + burgundy shirt, matches ref
   ══════════════════════════════════════════════════ */
export function ChibiBoy({
  pose = "idle", expression = "happy", facing = "right",
  holdingChocolate = false, holdingPuri = false,
  className = "", idPrefix = "boy",
}: {
  pose?: BoyPose; expression?: BoyExpression; facing?: "left" | "right";
  holdingChocolate?: boolean; holdingPuri?: boolean;
  className?: string; idPrefix?: string;
}) {
  const isWalk   = pose === "walk";
  const isOffer  = pose === "offer";
  const isPhoto  = pose === "photo";

  return (
    <div className={`${styles.characterWrap} ${className}`}>
      <svg viewBox="0 0 160 220" className={styles.characterSvg} role="img" aria-label="Chibi boy in black suit">
        <Defs id={idPrefix} />
        {/* Ground shadow */}
        <ellipse cx="80" cy="210" rx="38" ry="7" fill="rgba(30,10,20,0.14)" />

        <g transform={facing === "left" ? "translate(160,0) scale(-1,1)" : undefined}>
          <g className={isWalk ? styles.walkBody : styles.idleBody}>

            {/* ── Left Leg ── */}
            <g className={isWalk ? styles.walkLegL : undefined} style={{transformOrigin:"68px 158px"}}>
              <rect x="60" y="156" width="18" height="46" rx="8" fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="1.8" />
              {/* Shiny black shoe */}
              <path d="M55 198 Q55 212 72 212 Q84 212 83 203 Q81 197 70 197Z"
                fill="#141418" stroke={P.outline} strokeWidth="1.8" />
              <ellipse cx="71" cy="202" rx="6" ry="2.2" fill="white" opacity="0.3" />
            </g>

            {/* ── Right Leg ── */}
            <g className={isWalk ? styles.walkLegR : undefined} style={{transformOrigin:"92px 158px"}}>
              <rect x="82" y="156" width="18" height="46" rx="8" fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="1.8" />
              <path d="M78 198 Q78 212 95 212 Q107 212 106 203 Q104 197 93 197Z"
                fill="#141418" stroke={P.outline} strokeWidth="1.8" />
              <ellipse cx="94" cy="202" rx="6" ry="2.2" fill="white" opacity="0.3" />
            </g>

            {/* ── Torso: Black Suit ── */}
            {/* Neck */}
            <rect x="72" y="96" width="16" height="16" rx="7" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
            {/* Suit body */}
            <path d="M44 110 Q80 103 116 110 L118 160 Q80 166 42 160Z"
              fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="2" />
            {/* Burgundy shirt V showing */}
            <polygon points="68,107 92,107 80,138" fill={`url(#${idPrefix}-shirt)`} stroke={P.outline} strokeWidth="1.4" />
            {/* Collar */}
            <polygon points="68,106 78,114 72,118" fill={P.shirtHi} />
            <polygon points="92,106 82,114 88,118" fill={P.shirtHi} />
            {/* Suit lapels */}
            <path d="M67,108 L60,124 L76,138 L68,108Z" fill={P.suitHi} stroke={P.outline} strokeWidth="1.2" />
            <path d="M93,108 L100,124 L84,138 L92,108Z" fill={P.suitHi} stroke={P.outline} strokeWidth="1.2" />
            {/* Belt */}
            <rect x="43" y="152" width="74" height="7" rx="2" fill="#0e0e14" />
            <rect x="74" y="151" width="12" height="9" rx="2" fill="#b8bec8" stroke={P.outline} strokeWidth="1.2" />
            {/* Suit button */}
            <circle cx="80" cy="142" r="2.5" fill="#3a3a4a" />

            {/* ── Left Arm ── */}
            <g className={isWalk ? styles.walkArmL : undefined} style={{transformOrigin:"46px 112px"}}>
              <path d="M46 112 Q32 132 34 152" fill="none" stroke={`url(#${idPrefix}-suit)`} strokeWidth="16" strokeLinecap="round" />
              <path d="M46 112 Q32 132 34 152" fill="none" stroke={P.outline} strokeWidth="1.8" strokeLinecap="round" opacity="0.18" />
              <circle cx="34" cy="148" r="5.5" fill={P.shirtRed} />
              <circle cx="34" cy="154" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
            </g>

            {/* ── Right Arm — changes with pose ── */}
            {isPhoto ? (
              /* Holding camera up */
              <g style={{transformOrigin:"114px 112px"}}>
                <path d="M114 112 Q128 102 136 96" fill="none" stroke={`url(#${idPrefix}-suit)`} strokeWidth="16" strokeLinecap="round" />
                <circle cx="134" cy="150" r="5.5" fill={P.shirtRed} />
                <circle cx="136" cy="96" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
                {/* Camera body */}
                <rect x="136" y="82" width="32" height="22" rx="4" fill="#1a1a1a" stroke="#444" strokeWidth="1.5" />
                <circle cx="150" cy="93" r="8" fill="#222" stroke="#555" strokeWidth="1.2" />
                <circle cx="150" cy="93" r="5" fill="#2a2a40" />
                <circle cx="150" cy="93" r="2.5" fill="#111" />
                <circle cx="147" cy="90" r="1.5" fill="rgba(255,255,255,0.4)" />
                <rect x="138" y="82" width="8" height="5" rx="1" fill="#c00" />
              </g>
            ) : isOffer ? (
              /* Reaching out to offer */
              <g className={styles.offerArmR} style={{transformOrigin:"114px 112px"}}>
                <path d="M114 112 Q136 110 148 104" fill="none" stroke={`url(#${idPrefix}-suit)`} strokeWidth="16" strokeLinecap="round" />
                <circle cx="144" cy="106" r="5.5" fill={P.shirtRed} />
                <circle cx="150" cy="104" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
                {holdingPuri && (
                  <g transform="translate(158,96)">
                    <circle cx="0" cy="0" r="11" fill="#c67c26" stroke="#7a4810" strokeWidth="1.5"/>
                    <circle cx="0" cy="-2" r="4" fill="#5a2f08"/>
                    <circle cx="0" cy="-2" r="3" fill="#4a7c35" opacity="0.9"/>
                    <ellipse cx="5" cy="8" rx="2.5" ry="3.5" fill="#7ec8e3" opacity="0.7"/>
                  </g>
                )}
                {holdingChocolate && (
                  <g transform="translate(158,92) rotate(18)">
                    <rect x="-10" y="-16" width="20" height="32" rx="3" fill="#5b21b6" stroke="#3b0764" strokeWidth="1.3"/>
                    <rect x="-8" y="-14" width="7" height="28" rx="2" fill="#7c3aed" opacity="0.6"/>
                    <rect x="-7" y="-20" width="14" height="6" rx="1" fill="#4c1d0d" stroke="#2d1007" strokeWidth="1"/>
                    <rect x="-9" y="-5" width="16" height="6" rx="1.5" transform="rotate(-12)" fill="#fde047" opacity="0.9"/>
                  </g>
                )}
              </g>
            ) : (
              /* Normal walk/idle right arm */
              <g className={isWalk ? styles.walkArmR : undefined} style={{transformOrigin:"114px 112px"}}>
                <path d="M114 112 Q128 132 126 152" fill="none" stroke={`url(#${idPrefix}-suit)`} strokeWidth="16" strokeLinecap="round" />
                <path d="M114 112 Q128 132 126 152" fill="none" stroke={P.outline} strokeWidth="1.8" strokeLinecap="round" opacity="0.18" />
                <circle cx="126" cy="148" r="5.5" fill={P.shirtRed} />
                <circle cx="126" cy="154" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
              </g>
            )}

            {/* ── Head ── */}
            <g className={styles.headNodSmile} style={{transformOrigin:"80px 88px"}}>
              <BoyHead id={idPrefix} expr={expression} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   ChibiGirl — deep red saree + gold border,
   long wavy hair + jasmine, gold jhumka + necklace
   ══════════════════════════════════════════════════ */
export function ChibiGirl({
  pose = "idle", expression = "happy", facing = "left",
  holdingChocolate = false, holdingPuri = false,
  glanceAtBoy = false, className = "", idPrefix = "girl",
}: {
  pose?: GirlPose; expression?: GirlExpression; facing?: "left" | "right";
  holdingChocolate?: boolean; holdingPuri?: boolean;
  glanceAtBoy?: boolean; className?: string; idPrefix?: string;
}) {
  const isWalk    = pose === "walk";
  const isReceive = pose === "receive";

  const headClass = expression === "surprised" ? styles.headSurprised
    : glanceAtBoy ? styles.headGlanceBoy
    : styles.headNodSmile;

  return (
    <div className={`${styles.characterWrap} ${className}`}>
      <svg viewBox="0 0 160 240" className={styles.characterSvg} role="img" aria-label="Chibi girl in red saree">
        <Defs id={idPrefix} />
        <ellipse cx="80" cy="228" rx="36" ry="7" fill="rgba(80,20,30,0.14)" />

        <g transform={facing === "right" ? "translate(160,0) scale(-1,1)" : undefined}>
          <g className={isWalk ? styles.girlWalkBody : styles.idleBody}>

            {/* ── Feet peeking below saree ── */}
            <g className={isWalk ? styles.girlWalkFootL : undefined} style={{transformOrigin:"68px 206px"}}>
              <ellipse cx="68" cy="216" rx="11" ry="6" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.6" />
              <path d="M59 217 Q68 213 77 217" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <g className={isWalk ? styles.girlWalkFootR : undefined} style={{transformOrigin:"92px 206px"}}>
              <ellipse cx="92" cy="216" rx="11" ry="6" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.6" />
              <path d="M83 217 Q92 213 101 217" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
            </g>

            {/* ── Left Arm ── */}
            <g className={isReceive ? styles.receiveArmL : isWalk ? styles.walkArmL : undefined} style={{transformOrigin:"46px 118px"}}>
              <path
                d={isReceive ? "M46 118 Q28 122 18 116" : "M46 118 Q34 136 36 154"}
                fill="none" stroke={`url(#${idPrefix}-skin)`} strokeWidth="12" strokeLinecap="round" />
              {/* Blouse sleeve */}
              <path d="M42 110 Q52 109 54 122 L40 125Z" fill={P.saree} stroke={P.outline} strokeWidth="1.6" />
              {/* Gold bangle */}
              <circle cx={isReceive ? 22 : 36} cy={isReceive ? 118 : 148}
                r="5.5" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.4" />
              {/* Hand */}
              <circle cx={isReceive ? 16 : 36} cy={isReceive ? 116 : 155}
                r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
              {holdingPuri && (
                <g transform={`translate(${isReceive ? 10 : 30},${isReceive ? 104 : 143})`}>
                  <circle cx="0" cy="0" r="10" fill="#c67c26" stroke="#7a4810" strokeWidth="1.4"/>
                  <circle cx="0" cy="-2" r="3.5" fill="#5a2f08"/>
                  <circle cx="0" cy="-2" r="2.6" fill="#4a7c35" opacity="0.9"/>
                </g>
              )}
              {holdingChocolate && (
                <g transform={`translate(${isReceive ? 10 : 30},${isReceive ? 104 : 143}) rotate(-16)`}>
                  <rect x="-10" y="-16" width="20" height="32" rx="3" fill="#5b21b6" stroke="#3b0764" strokeWidth="1.3"/>
                  <rect x="-7" y="-20" width="14" height="6" rx="1" fill="#4c1d0d" stroke="#2d1007" strokeWidth="1"/>
                  <rect x="-9" y="-5" width="16" height="6" rx="1.5" transform="rotate(-12)" fill="#fde047" opacity="0.9"/>
                </g>
              )}
            </g>

            {/* ── Neck + Gold Necklace ── */}
            <rect x="72" y="96" width="16" height="16" rx="7" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
            <path d="M68 108 Q80 116 92 108" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="3" strokeLinecap="round" />

            {/* ── Saree Skirt ── */}
            <g className={isWalk ? styles.girlSareeSway : undefined} style={{transformOrigin:"80px 136px"}}>
              <path d="M44 136 Q80 130 116 136 L124 212 Q80 222 36 212Z"
                fill={`url(#${idPrefix}-saree)`} stroke={P.outline} strokeWidth="2" strokeLinejoin="round" />
              {/* Pleats */}
              <path d="M62 140 L58 212 M80 139 L80 213 M98 140 L102 212"
                fill="none" stroke={P.sareeShad} strokeWidth="1.4" opacity="0.6" />
              {/* Gold Zari border bottom */}
              <path d="M38 200 Q80 210 122 200 L124 212 Q80 222 36 212Z"
                fill={`url(#${idPrefix}-gold)`} stroke={P.outline} strokeWidth="1.4" />
              <path d="M42 205 Q80 215 118 205"
                fill="none" stroke={P.sareeShad} strokeWidth="1.1" strokeDasharray="3 4" />
            </g>

            {/* ── Maroon Blouse ── */}
            <path d="M44 110 Q80 103 116 110 L118 140 Q80 146 42 140Z"
              fill={P.saree} stroke={P.outline} strokeWidth="1.8" />

            {/* ── Pallu drape diagonally ── */}
            <path d="M110 108 L122 148 L52 136 L44 120 Q66 116 110 108Z"
              fill={`url(#${idPrefix}-saree)`} stroke={P.outline} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Gold zari edge on pallu */}
            <path d="M108 108 L52 134" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="4.5" strokeLinecap="round" />
            {/* Floating pallu tail */}
            <path d="M116 136 Q132 158 128 190 Q118 192 112 174Z"
              fill={`url(#${idPrefix}-saree)`} stroke={P.outline} strokeWidth="1.6" />
            <path d="M128 184 Q120 188 112 173"
              fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="3.5" strokeLinecap="round" />

            {/* ── Right Arm ── */}
            <g className={isWalk ? styles.walkArmR : undefined} style={{transformOrigin:"114px 118px"}}>
              <path d="M114 118 Q126 136 124 154" fill="none" stroke={`url(#${idPrefix}-skin)`} strokeWidth="12" strokeLinecap="round" />
              <path d="M110 110 Q118 110 122 122 L108 125Z" fill={P.saree} stroke={P.outline} strokeWidth="1.6" />
              <circle cx="124" cy="148" r="5.5" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.4" />
              <circle cx="124" cy="155" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
            </g>

            {/* ── Head ── */}
            <g className={headClass} style={{transformOrigin:"80px 88px"}}>
              <GirlHead id={idPrefix} expr={expression} breeze={isWalk} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   SeatedLapCouple — lap scene with same characters
   ══════════════════════════════════════════════════ */
export function SeatedLapCouple({ className = "", idPrefix = "lap" }: { className?: string; idPrefix?: string }) {
  return (
    <div className={`${styles.characterWrap} ${className}`}>
      <svg viewBox="0 0 400 260" className={styles.characterSvg} role="img" aria-label="Boy resting head on girl's lap">
        <Defs id={idPrefix} />

        {/* Soft cozy blanket */}
        <ellipse cx="200" cy="246" rx="160" ry="22" fill="rgba(180,100,120,0.18)" stroke="rgba(220,150,160,0.3)" strokeWidth="1.5" />

        {/* ════ SEATED GIRL (left side) ════ */}
        <g transform="translate(0,10)">
          {/* Back hair with gentle sway */}
          <g className={styles.hairBreezeStrong} style={{transformOrigin:"90px 50px"}}>
            <path d={`
              M36 62 Q20 108 28 152 Q22 180 46 196
              Q68 206 90 202 Q112 206 134 196
              Q158 180 152 152 Q160 108 144 62
              Q132 14 90 12 Q48 14 36 62Z
            `} fill={`url(#${idPrefix}-gh)`} stroke={P.outline} strokeWidth="1.8" />
            {/* Curl tips */}
            <path d="M28 148 Q20 162 28 170 M152 148 Q160 164 152 172 M44 188 Q38 196 46 198 M136 188 Q142 196 134 198"
              fill="none" stroke={P.girlHair} strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* Seated saree lap */}
          <path d="M54 162 Q90 156 126 162 Q138 180 134 212 Q90 222 46 212 Q42 190 54 162Z"
            fill={`url(#${idPrefix}-saree)`} stroke={P.outline} strokeWidth="2" />
          <path d="M46 202 Q90 214 134 202 Q136 212 134 212 Q90 222 46 212Z"
            fill={`url(#${idPrefix}-gold)`} stroke={P.outline} strokeWidth="1.2" />

          {/* Blouse & pallu */}
          <path d="M56 120 Q90 114 124 120 L126 166 Q90 172 54 166Z" fill={P.saree} stroke={P.outline} strokeWidth="1.8" />
          <path d="M118 118 L128 160 L60 150 L54 134 Q76 128 118 118Z" fill={`url(#${idPrefix}-saree)`} stroke={P.outline} strokeWidth="1.6" />
          <path d="M116 118 L62 148" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="4" strokeLinecap="round" />

          {/* Neck */}
          <rect x="82" y="106" width="16" height="15" rx="7" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
          <path d="M78 119 Q90 127 102 119" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.6" strokeLinecap="round" />

          {/* Left arm resting on lap */}
          <path d="M56 128 Q44 152 50 174" fill="none" stroke={`url(#${idPrefix}-skin)`} strokeWidth="11" strokeLinecap="round" />
          <path d="M52 120 Q60 120 62 132 L50 135Z" fill={P.saree} stroke={P.outline} strokeWidth="1.6" />
          <circle cx="50" cy="176" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />

          {/* ── Stroking right arm ── */}
          <g className={styles.girlStrokeArm} style={{transformOrigin:"124px 132px"}}>
            <path d="M124 132 Q138 144 148 150" fill="none" stroke={`url(#${idPrefix}-skin)`} strokeWidth="11" strokeLinecap="round" />
            <path d="M120 124 Q128 124 132 136 L118 139Z" fill={P.saree} stroke={P.outline} strokeWidth="1.6" />
            <circle cx="146" cy="152" r="5" fill="none" stroke={`url(#${idPrefix}-gold)`} strokeWidth="2.2" />
            <g className={styles.girlStrokeHand} style={{transformOrigin:"154px 156px"}}>
              <circle cx="154" cy="158" r="8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
              <ellipse cx="154" cy="151" rx="3.5" ry="3" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.4" />
              <ellipse cx="161" cy="150" rx="3.5" ry="3" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.4" />
              <ellipse cx="167" cy="154" rx="3" ry="2.8" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.4" />
            </g>
          </g>

          {/* Girl head — loving tilt down */}
          <g className={styles.headLapLoving} style={{transformOrigin:"112px 106px"}}>
            {/* Jhumka */}
            <circle cx="44" cy="80" r="3.8" fill={`url(#${idPrefix}-gold)`} stroke={P.outline} strokeWidth="1" />
            <path d="M40 88 L48 88 L46 81 L42 81Z" fill={`url(#${idPrefix}-gold)`} stroke={P.outline} strokeWidth="1" />
            <circle cx="41" cy="90" r="2" fill={P.jasmine} />
            <circle cx="44" cy="91" r="2" fill={P.jasmine} />
            <circle cx="47" cy="90" r="2" fill={P.jasmine} />
            {/* Face */}
            <path d="M48 60 Q46 100 90 104 Q134 100 132 60 Q132 24 90 24 Q48 24 48 60Z"
              fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="2" />
            <ellipse cx="66" cy="78" rx="16" ry="10" fill={`url(#${idPrefix}-blush)`} />
            <ellipse cx="114" cy="78" rx="16" ry="10" fill={`url(#${idPrefix}-blush)`} />
            <circle cx="90" cy="52" r="2.8" fill={P.saree} />
            {/* Soft downward loving eyes */}
            <path d="M68 64 Q78 58 86 64" fill="none" stroke={P.outline} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M94 64 Q102 58 112 64" fill="none" stroke={P.outline} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="90" cy="74" r="1.8" fill={P.skinDark} />
            <path d="M78 82 Q90 90 102 82" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
            {/* Front hair */}
            <path d="M46 62 Q46 26 72 14 Q82 10 90 16 Q98 10 108 14 Q134 26 134 62 Q126 38 110 30 Q98 24 90 28 Q82 24 70 30 Q54 38 46 62Z"
              fill={`url(#${idPrefix}-gh)`} stroke={P.outline} strokeWidth="1.8" />
            <path d="M52 48 Q44 66 48 82" fill="none" stroke={P.girlHair} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M128 48 Q136 66 132 82" fill="none" stroke={P.girlHair} strokeWidth="4.5" strokeLinecap="round" />
            {/* Jasmine gajra */}
            <g transform="translate(118, 38) rotate(22)">
              {[{cx:0,cy:-8,r:5},{cx:7,cy:-2,r:4.8},{cx:8,cy:5,r:5},{cx:2,cy:11,r:4.6},{cx:-5,cy:4,r:4.5}].map((b,i)=>(
                <g key={i}>
                  <circle cx={b.cx} cy={b.cy} r={b.r} fill={P.jasmine} stroke="#d8b860" strokeWidth="1.1" />
                  <circle cx={b.cx} cy={b.cy} r={b.r*0.38} fill={`url(#${idPrefix}-gold)`} />
                </g>
              ))}
            </g>
          </g>
        </g>

        {/* ════ LYING CHIBI BOY ════ */}
        <g className={styles.boySettleLap} style={{transformOrigin:"240px 190px"}}>
          {/* Legs stretched right */}
          <path d="M218 180 L318 190 Q328 192 326 206 L216 204Z"
            fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="2" />
          <path d="M222 200 L310 208 Q318 210 316 222 L220 218Z"
            fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="2" />
          <ellipse cx="322" cy="197" rx="14" ry="9" transform="rotate(14 322 197)" fill="#141418" stroke={P.outline} strokeWidth="2" />
          <ellipse cx="314" cy="216" rx="14" ry="9" transform="rotate(11 314 216)" fill="#141418" stroke={P.outline} strokeWidth="2" />

          {/* Torso */}
          <g className={styles.boySleepChest} style={{transformOrigin:"258px 190px"}}>
            <path d="M176 174 Q214 168 242 180 L236 214 Q200 218 172 208Z"
              fill={`url(#${idPrefix}-suit)`} stroke={P.outline} strokeWidth="2" />
            <polygon points="180,178 198,173 199,194" fill={P.shirtRed} stroke={P.outline} strokeWidth="1.5" />
            <path d="M204 182 Q220 194 232 200" fill="none" stroke={`url(#${idPrefix}-suit)`} strokeWidth="14" strokeLinecap="round" />
            <circle cx="234" cy="202" r="7" fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="1.8" />
          </g>

          {/* Head on lap — tilted sleeping */}
          <g transform="translate(144, 158) rotate(-82) scale(0.9)">
            <g className={styles.boySleepHair}>
              <path d="M-42 -16 Q-50 -38 -32 -56 Q-20 -74 10 -76 Q42 -76 56 -54 Q70 -38 60 -14 Q56 4 40 8 L-20 8 Q-36 2 -42 -16Z"
                fill={`url(#${idPrefix}-bh)`} stroke={P.outline} strokeWidth="2" />
            </g>
            <path d="M-32 -24 Q-34 18 10 22 Q54 18 52 -24 Q52 -60 10 -60 Q-32 -60 -32 -24Z"
              fill={`url(#${idPrefix}-skin)`} stroke={P.outline} strokeWidth="2.2" />
            <ellipse cx="-14" cy="-4" rx="13" ry="8" fill={`url(#${idPrefix}-blush)`} />
            <ellipse cx="34" cy="-4" rx="13" ry="8" fill={`url(#${idPrefix}-blush)`} />
            {/* Sleeping closed eyes */}
            <path d="M-18 -16 Q-9 -10 -1 -16" fill="none" stroke={P.outline} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M20 -16 Q29 -10 38 -16" fill="none" stroke={P.outline} strokeWidth="2.8" strokeLinecap="round" />
            {/* Peaceful smile */}
            <path d="M4 2 Q11 8 18 2" fill="none" stroke={P.outline} strokeWidth="2.4" strokeLinecap="round" />
            {/* Front tousled hair */}
            <g className={styles.boySleepHair}>
              <path d="M-38 -22 Q-42 -56 -18 -70 Q-6 -82 10 -74 Q24 -86 36 -72 Q52 -78 60 -56 Q66 -40 58 -18 Q50 -40 38 -44 Q40 -28 30 -24 Q26 -44 14 -46 Q14 -26 4 -22 Q-2 -40 -14 -44 Q-16 -26 -24 -22 Q-28 -38 -38 -22Z"
                fill={`url(#${idPrefix}-bh)`} stroke={P.outline} strokeWidth="2" strokeLinejoin="round" />
            </g>
          </g>

          {/* Zzz bubbles */}
          <text x="150" y="110" fontSize="15" fontWeight="700" fill="#e91e78"
            className={styles.sleepZ} style={{fontFamily:"var(--font-baloo)"}}>z</text>
          <text x="166" y="96" fontSize="20" fontWeight="700" fill="#a855f7"
            className={styles.sleepZ} style={{animationDelay:"1.2s",fontFamily:"var(--font-baloo)"}}>Z</text>
        </g>
      </svg>
    </div>
  );
}

/* Legacy export for DairyMilkBar used in old code */
export function DairyMilkBar({ x=0, y=0, scale=1, rotate=0 }:{ x?:number; y?:number; scale?:number; rotate?:number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate}) scale(${scale})`}>
      <rect x="-12" y="-20" width="24" height="38" rx="4" fill="#5b21b6" stroke="#3b0764" strokeWidth="1.5"/>
      <rect x="-10" y="-18" width="8" height="34" rx="2" fill="#7c3aed" opacity="0.6"/>
      <rect x="-8" y="-24" width="16" height="6" rx="1" fill="#4c1d0d" stroke="#2d1007" strokeWidth="1"/>
      <rect x="-9" y="-5" width="18" height="6" rx="2" transform="rotate(-12)" fill="#fde047" opacity="0.9"/>
    </g>
  );
}
