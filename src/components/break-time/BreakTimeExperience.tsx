"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import InteractiveMiniActivity, { type ActivityType } from "./InteractiveMiniActivity";
import DateVoucherCard, { type VoucherConfig } from "./DateVoucherCard";
import styles from "./BreakTimeExperience.module.css";

/* ════════════════════════════════════════════════════════
   TYPES
   ════════════════════════════════════════════════════════ */
type SceneId = "temple" | "pani" | "terrace";

interface Beat {
  img: string;
  dialog: string;
  speaker: "boy" | "girl" | "narrator";
  bg: string;
  effect: "hearts" | "petals" | "sparkles" | "stars" | "none";
  charPos: "left" | "center" | "right";
  charAnim: "idle" | "lean" | "laugh" | "bounce" | "enter-left" | "enter-right";
  bgShift?: number;
  activity?: ActivityType;
  showVoucher?: boolean;
}

/* ════════════════════════════════════════════════════════
   STORIES
   ════════════════════════════════════════════════════════ */
const TEMPLE: Beat[] = [
  { img:"/chibi/temple-walking.png",       bg:"/chibi/bg-temple.png", speaker:"narrator", effect:"petals",   charPos:"center", charAnim:"enter-left",  bgShift:0,   dialog:"Narasimha Swami Temple... golden sunset, petals drifting everywhere 🌸" },
  { img:"/chibi/temple-walking.png",       bg:"/chibi/bg-temple.png", speaker:"boy",      effect:"petals",   charPos:"left",   charAnim:"idle",        bgShift:-4,  dialog:"Ee temple chaala peaceful ga undi kada... 😊" },
  { img:"/chibi/temple-walking.png",       bg:"/chibi/bg-temple.png", speaker:"girl",     effect:"petals",   charPos:"left",   charAnim:"bounce",      bgShift:-4,  dialog:"Avunu! Nenu ikkade chinna chinna diyas petti prayer chestha! 🪔", activity:"temple_diyas" },
  { img:"/chibi/temple-pillar.png",        bg:"/chibi/bg-temple.png", speaker:"narrator", effect:"hearts",   charPos:"center", charAnim:"enter-right", bgShift:-8,  dialog:"Walking around the temple together... he quietly keeps looking at her 💕" },
  { img:"/chibi/temple-pillar.png",        bg:"/chibi/bg-temple.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"idle",        bgShift:-8,  dialog:"..." },
  { img:"/chibi/temple-pillar.png",        bg:"/chibi/bg-temple.png", speaker:"girl",     effect:"hearts",   charPos:"left",   charAnim:"bounce",      bgShift:-8,  dialog:"Enti? Ala chustunnav? 😏", activity:"temple_reply" },
  { img:"/chibi/temple-pillar.png",        bg:"/chibi/bg-temple.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"lean",        bgShift:-8,  dialog:"Na... nothing! Just... temple chala beautiful ga undi 😅" },
  { img:"/chibi/temple-pillar.png",        bg:"/chibi/bg-temple.png", speaker:"girl",     effect:"hearts",   charPos:"left",   charAnim:"laugh",       bgShift:-8,  dialog:"Ohh temple aa? 😂 Okay okay..." },
  { img:"/chibi/temple-holding-hands.png", bg:"/chibi/bg-temple.png", speaker:"narrator", effect:"petals",   charPos:"center", charAnim:"enter-left",  bgShift:-12, dialog:"Completing the pradakshana... he gently holds her hand without saying a word 🌸" },
  { img:"/chibi/temple-holding-hands.png", bg:"/chibi/bg-temple.png", speaker:"girl",     effect:"petals",   charPos:"center", charAnim:"idle",        bgShift:-12, dialog:"😊 ✨" },
  { img:"/chibi/temple-holding-hands.png", bg:"/chibi/bg-temple.png", speaker:"boy",      effect:"hearts",   charPos:"center", charAnim:"idle",        bgShift:-12, dialog:"Malli vellali ikkade... oka roju 🙏" },
  { img:"/chibi/temple-holding-hands.png", bg:"/chibi/bg-temple.png", speaker:"girl",     effect:"hearts",   charPos:"center", charAnim:"bounce",      bgShift:-12, dialog:"Tappakunda 💕", showVoucher:true },
];

const PANI: Beat[] = [
  { img:"/chibi/pani-arriving.png",  bg:"/chibi/bg-pani.png", speaker:"narrator", effect:"none",     charPos:"left",   charAnim:"enter-left",  bgShift:0,   dialog:"Evening street lo walk chestunte... 🌆" },
  { img:"/chibi/pani-arriving.png",  bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"none",     charPos:"left",   charAnim:"idle",        bgShift:0,   dialog:"Ee road lo anni saari walk chesam... ivi anni memories 😊" },
  { img:"/chibi/pani-arriving.png",  bg:"/chibi/bg-pani.png", speaker:"girl",     effect:"sparkles", charPos:"center", charAnim:"bounce",      bgShift:-5,  dialog:"AYYO!! PANI PURI STALL!! Poda poda!! 😍🏃" },
  { img:"/chibi/pani-arriving.png",  bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"sparkles", charPos:"left",   charAnim:"idle",        bgShift:-5,  dialog:"Wait wait— Nuvvu ila rush avutav 😨", activity:"pani_maker" },
  { img:"/chibi/pani-asking.png",    bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"lean",        bgShift:-8,  dialog:"Oka vishayam adugovanaa...? 😅" },
  { img:"/chibi/pani-asking.png",    bg:"/chibi/bg-pani.png", speaker:"girl",     effect:"hearts",   charPos:"left",   charAnim:"idle",        bgShift:-8,  dialog:"Adugu adugu, cheppu! 😊" },
  { img:"/chibi/pani-asking.png",    bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"lean",        bgShift:-8,  dialog:"Nenu... ee puri nee naaku pedathanaa? 🥺" },
  { img:"/chibi/pani-asking.png",    bg:"/chibi/bg-pani.png", speaker:"girl",     effect:"hearts",   charPos:"center", charAnim:"bounce",      bgShift:-8,  dialog:"😳 ... okay fine!! Pedite pedu! 😂", activity:"pani_bite" },
  { img:"/chibi/pani-feeding.png",   bg:"/chibi/bg-pani.png", speaker:"narrator", effect:"hearts",   charPos:"center", charAnim:"enter-right", bgShift:-12, dialog:"He carefully holds the puri toward her... both blushing 💕" },
  { img:"/chibi/pani-feeding.png",   bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"hearts",   charPos:"center", charAnim:"lean",        bgShift:-12, dialog:"Bagundaa? 😊" },
  { img:"/chibi/pani-reaction.png",  bg:"/chibi/bg-pani.png", speaker:"girl",     effect:"sparkles", charPos:"center", charAnim:"bounce",      bgShift:-6,  dialog:"SOOO GOOD!! 🤩 Meeru chestey inka tasty ga untundi!!" },
  { img:"/chibi/pani-reaction.png",  bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"laugh",       bgShift:-6,  dialog:"😂 Nuvvu ila untav ante naaku chaala ishtam! 💕" },
  { img:"/chibi/pani-reaction.png",  bg:"/chibi/bg-pani.png", speaker:"girl",     effect:"hearts",   charPos:"center", charAnim:"bounce",      bgShift:-6,  dialog:"Enti anta?! 😏 Cheppu cheppu!!" },
  { img:"/chibi/pani-reaction.png",  bg:"/chibi/bg-pani.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"idle",        bgShift:-6,  dialog:"... Malli vellali ikkade 😊", showVoucher:true },
];

const TERRACE: Beat[] = [
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"narrator", effect:"stars",    charPos:"center", charAnim:"enter-left",  bgShift:0,   dialog:"Late night terrace... city lights below, full moon above 🌙" },
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"girl",     effect:"stars",    charPos:"right",  charAnim:"idle",        bgShift:0,   dialog:"Ee moon today chala beautiful ga undi! ✨" },
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"stars",    charPos:"left",   charAnim:"idle",        bgShift:0,   dialog:"Avunu... 😊" },
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"girl",     effect:"stars",    charPos:"right",  charAnim:"idle",        bgShift:0,   dialog:"Meeru emi alochistunnaru? So silent ga unnaru 🤔" },
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"lean",        bgShift:-4,  dialog:"Ee scene forget avvadam kashtam ani chustunna 😊", activity:"terrace_stars" },
  { img:"/chibi/terrace-laughing.png", bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"sparkles", charPos:"center", charAnim:"enter-right", bgShift:-6,  dialog:"College lo first time nuvvu ila navvutav ante... naaku chala mundhu matladesevadini 😄" },
  { img:"/chibi/terrace-laughing.png", bg:"/chibi/bg-terrace.png", speaker:"girl",     effect:"sparkles", charPos:"right",  charAnim:"bounce",      bgShift:-6,  dialog:"STOP!! 😂😂 Ila untava neeku!!" },
  { img:"/chibi/terrace-laughing.png", bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"sparkles", charPos:"left",   charAnim:"laugh",       bgShift:-6,  dialog:"Serious ga cheptunna 😂" },
  { img:"/chibi/terrace-laughing.png", bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"hearts",   charPos:"left",   charAnim:"idle",        bgShift:-4,  dialog:"Ila eppudu navvutunte... 💕" },
  { img:"/chibi/terrace-sitting.png",  bg:"/chibi/bg-terrace.png", speaker:"narrator", effect:"stars",    charPos:"center", charAnim:"enter-left",  bgShift:-8,  dialog:"A long peaceful silence... just the two of them and the moon 🌙" },
  { img:"/chibi/terrace-lap.png",      bg:"/chibi/bg-terrace.png", speaker:"narrator", effect:"hearts",   charPos:"center", charAnim:"enter-left",  bgShift:-10, dialog:"He slowly rests his head on her lap... without a word 🥺" },
  { img:"/chibi/terrace-lap.png",      bg:"/chibi/bg-terrace.png", speaker:"girl",     effect:"hearts",   charPos:"center", charAnim:"idle",        bgShift:-10, dialog:"Paaduko... 😊" },
  { img:"/chibi/terrace-lap.png",      bg:"/chibi/bg-terrace.png", speaker:"boy",      effect:"hearts",   charPos:"center", charAnim:"idle",        bgShift:-10, dialog:"Nuvvu naa hair stroke cheyyadam... best feeling undi 🥺", activity:"terrace_stroke" },
  { img:"/chibi/terrace-lap.png",      bg:"/chibi/bg-terrace.png", speaker:"girl",     effect:"hearts",   charPos:"center", charAnim:"idle",        bgShift:-10, dialog:"Paaduko maa introvert... 💕" },
  { img:"/chibi/terrace-lap.png",      bg:"/chibi/bg-terrace.png", speaker:"narrator", effect:"stars",    charPos:"center", charAnim:"idle",        bgShift:-10, dialog:"Under the moonlight... this moment is forever 🌙💕", showVoucher:true },
];

const STORIES: Record<SceneId, Beat[]> = { temple: TEMPLE, pani: PANI, terrace: TERRACE };

const MUSIC: Record<SceneId, string> = {
  temple:  "/music/temple-date.mp3",
  pani:    "/music/pani-puri-date.mp3",
  terrace: "/music/terrace-night.mp3",
};

const MUSIC_TITLES: Record<SceneId, string> = {
  temple:  "🎵 Thirege Thirugudu — MAD",
  pani:    "🎵 Nee Naa Nani Nani",
  terrace: "🎵 Ee Hrudayam Okkasaari — Rang De",
};

const VOUCHERS: Record<SceneId, VoucherConfig> = {
  temple: {
    id: "temple",
    emoji: "🛕",
    title: "Temple Date Pass",
    promise: "One real giri pradakshana together at Narasimha Swami Temple — just the two of us, at sunset 🌅",
    secretReveal: "🪔 Your Real Date Promise",
    secretNote: "He'll light diyas with you & hold your hand the whole way 💕",
  },
  pani: {
    id: "pani",
    emoji: "🍜",
    title: "Pani Puri Date Pass",
    promise: "One evening at our favourite pani puri stall — he'll make and feed every single one 🥺",
    secretReveal: "🍜 Your Real Date Promise",
    secretNote: "Extra spicy, just the way you like it 😂💕",
  },
  terrace: {
    id: "terrace",
    emoji: "🌙",
    title: "Moonlit Terrace Pass",
    promise: "One late night terrace session — talking, laughing, and just being together under the stars 🌟",
    secretReveal: "🌙 Your Real Date Promise",
    secretNote: "He'll rest his head on your lap, you can stroke his hair 💕",
  },
};

const EFFECTS: Record<Beat["effect"], string[]> = {
  hearts:   ["💕","💖","❤️","💗","💞"],
  petals:   ["🌸","🌺","🌼","🪷","🌸"],
  sparkles: ["✨","⭐","💫","🌟","✨"],
  stars:    ["⭐","🌟","💫","✨","⭐"],
  none:     [],
};

const SCENE_INFO = [
  { id:"temple"  as SceneId, emoji:"🛕", label:"Temple Date",    desc:"Pradakshana at Narasimha Swami Temple 🙏" },
  { id:"pani"    as SceneId, emoji:"🍜", label:"Pani Puri Date", desc:"Evening street food adventure 😍"         },
  { id:"terrace" as SceneId, emoji:"🌙", label:"Something Else", desc:"Moonlit terrace night together 💕"        },
];

/* ════════════════════════════════════════════════════════
   MUSIC HOOK
   ════════════════════════════════════════════════════════ */
function useSceneAudio(src: string) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [vol, setVol] = useState(0.6);

  useEffect(() => {
    window.__musicPlayer?.pause();
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = vol;
    ref.current = audio;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    return () => {
      audio.pause();
      audio.src = "";
      window.__musicPlayer?.resume();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (ref.current) ref.current.volume = muted ? 0 : vol;
  }, [vol, muted]);

  const toggle = useCallback(() => {
    if (!ref.current) return;
    if (playing) { ref.current.pause(); setPlaying(false); }
    else { ref.current.play().then(() => setPlaying(true)).catch(() => {}); }
  }, [playing]);

  return { playing, toggle, muted, setMuted, vol, setVol };
}

/* ════════════════════════════════════════════════════════
   PARTICLES HOOK
   ════════════════════════════════════════════════════════ */
interface Particle { id: number; x: number; e: string; dur: number; size: number; }

function useParticles(effect: Beat["effect"]) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setParticles([]);
    if (effect === "none") return;
    const emojis = EFFECTS[effect];
    timerRef.current = setInterval(() => {
      setParticles(p => [...p.slice(-18), {
        id: Date.now() + Math.random(),
        x: 5 + Math.random() * 90,
        e: emojis[Math.floor(Math.random() * emojis.length)],
        dur: 2.4 + Math.random() * 2,
        size: 16 + Math.floor(Math.random() * 12),
      }]);
    }, 400);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [effect]);

  return particles;
}

/* ════════════════════════════════════════════════════════
   CHAR HELPERS
   ════════════════════════════════════════════════════════ */
function charStyle(pos: Beat["charPos"]): React.CSSProperties {
  if (pos === "left")  return { left: "5%",  right: "auto", transform: "none" };
  if (pos === "right") return { right: "5%", left: "auto",  transform: "none" };
  return { left: "50%", right: "auto", transform: "translateX(-50%)" };
}
function charInitial(anim: Beat["charAnim"]) {
  if (anim === "enter-left")  return { opacity: 0, x: -160, scale: 0.85 };
  if (anim === "enter-right") return { opacity: 0, x:  160, scale: 0.85 };
  return { opacity: 0, scale: 0.9 };
}
function charAnimate(anim: Beat["charAnim"]) {
  if (anim === "lean") return { opacity: 1, x: 20, scale: 1.03 };
  return { opacity: 1, x: 0, scale: 1 };
}

/* ════════════════════════════════════════════════════════
   SELECTION SCREEN
   ════════════════════════════════════════════════════════ */
function SelectScreen({ onSelect, visited }: {
  onSelect: (s: SceneId) => void;
  visited: Set<SceneId>;
}) {
  const router = useRouter();
  return (
    <motion.div className={styles.selWrap}
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.5 }}>

      <motion.div className={styles.selHero}
        initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
        transition={{ delay:0.1, duration:0.6, type:"spring" as const, stiffness:60 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chibi/couple-standing.png" alt="" className={styles.selHeroImg}/>
        <div className={styles.selHeroHearts}>
          {["💕","💖","❤️"].map((h,i)=>(
            <span key={i} className={styles.selHeroHeart} style={{animationDelay:`${i*0.4}s`}}>{h}</span>
          ))}
        </div>
      </motion.div>

      <motion.div className={styles.selTextBlock}
        initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
        transition={{ delay:0.25 }}>
        <h1 className={styles.selTitle}>I think you&apos;re tired now... 🥺</h1>
        <p className={styles.selSub}>
          Let&apos;s take a little break together!<br/>
          <span className={styles.selSubLight}>Where do you want to go?</span>
        </p>
      </motion.div>

      <div className={styles.selCards}>
        {SCENE_INFO.map((s,i) => (
          <motion.button key={s.id} className={styles.selCard}
            onClick={() => onSelect(s.id)}
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
            transition={{ delay:0.35 + i*0.12 }}
            whileHover={{ y:-8, scale:1.04 }}
            whileTap={{ scale:0.96 }}>
            <span className={styles.selCardEmoji}>{s.emoji}</span>
            <span className={styles.selCardLabel}>{s.label}</span>
            <span className={styles.selCardDesc}>{s.desc}</span>
            {visited.has(s.id) && <span className={styles.selCardWatched}>Watched 💕</span>}
          </motion.button>
        ))}
      </div>

      <motion.button className={styles.selSkip}
        onClick={() => router.push("/gift")}
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}
        whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}>
        <span className={styles.selSkipShimmer}/>
        Skip to Gift → 🎁
      </motion.button>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   STORY SCREEN — full screen visual novel
   ════════════════════════════════════════════════════════ */
function StoryScreen({ sceneId, onBack }: { sceneId: SceneId; onBack: () => void }) {
  const router = useRouter();
  const beats  = STORIES[sceneId];

  const [beat, setBeat]               = useState(0);
  const [text, setText]               = useState("");
  const [typing, setTyping]           = useState(false);
  const [showActivity, setShowActivity] = useState(false);
  const [activityResult, setActivityResult] = useState<string | undefined>();
  const [showVoucher, setShowVoucher] = useState(false);
  const [claimedVouchers, setClaimedVouchers] = useState<Set<SceneId>>(new Set());

  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const current   = beats[beat];
  const particles = useParticles(current.effect);
  const { playing, toggle, muted, setMuted, vol, setVol } = useSceneAudio(MUSIC[sceneId]);
  const isLast = beat === beats.length - 1;

  /* Typewriter */
  useEffect(() => {
    if (typingRef.current) clearInterval(typingRef.current);
    setText("");
    setTyping(true);
    let i = 0;
    const t = current.dialog;
    typingRef.current = setInterval(() => {
      i++;
      setText(t.slice(0, i));
      if (i >= t.length) { clearInterval(typingRef.current!); setTyping(false); }
    }, 30);
    return () => { if (typingRef.current) clearInterval(typingRef.current); };
  }, [beat, current.dialog]);

  /* Advance */
  const advance = useCallback(() => {
    if (showActivity || showVoucher) return;
    if (typing) {
      if (typingRef.current) clearInterval(typingRef.current);
      setText(current.dialog);
      setTyping(false);
      return;
    }
    // Show activity before moving on (only if not already completed)
    if (current.activity && !activityResult) {
      setShowActivity(true);
      return;
    }
    if (!isLast) {
      setActivityResult(undefined);
      setBeat(b => b + 1);
    }
  }, [showActivity, showVoucher, typing, current, isLast, activityResult]);

  /* Keyboard */
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (["Space","ArrowRight","Enter"].includes(e.code)) { e.preventDefault(); advance(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [advance]);

  const sceneInfo = SCENE_INFO.find(s => s.id === sceneId)!;

  return (
    <>
      <style>{`
        @keyframes idleBob    { 0%,100%{transform:translateY(0)}    50%{transform:translateY(-10px)} }
        @keyframes leanAnim   { 0%,100%{transform:translateX(0) rotate(0)}   50%{transform:translateX(14px) rotate(2.5deg)} }
        @keyframes laughAnim  { 0%,100%{transform:rotate(0)}  20%{transform:rotate(-3.5deg)} 50%{transform:rotate(3.5deg)} 80%{transform:rotate(-2deg)} }
        @keyframes bounceAnim { 0%,100%{transform:translateY(0) scale(1)}  35%{transform:translateY(-18px) scale(1.07)} 65%{transform:translateY(-7px) scale(1.03)} }
        @keyframes bgKen      { 0%{transform:scale(1) translateX(0)}  100%{transform:scale(1.07) translateX(-2%)} }
        @keyframes curBlink   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes tapPulse   { 0%,100%{opacity:0.4;transform:translateX(0)} 50%{opacity:1;transform:translateX(5px)} }
        @keyframes shimAnim   { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes heartSel   { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-12px) scale(1.2)} }
        @keyframes cardEmoji  { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-8px) rotate(4deg)} }
        @keyframes eqBounce   { 0%{height:4px} 100%{height:16px} }
        .char-idle       { animation: idleBob    2.6s ease-in-out infinite; transform-origin: bottom center; }
        .char-lean       { animation: leanAnim   2.0s ease-in-out infinite; transform-origin: bottom center; }
        .char-laugh      { animation: laughAnim  0.5s ease-in-out infinite; transform-origin: bottom center; }
        .char-bounce     { animation: bounceAnim 0.85s ease-in-out infinite; transform-origin: bottom center; }
        .char-enter-left { animation: idleBob    2.6s ease-in-out infinite; transform-origin: bottom center; }
        .char-enter-right{ animation: idleBob    2.6s ease-in-out infinite; transform-origin: bottom center; }
      `}</style>

      <div className={styles.storyRoot} onClick={advance}>

        {/* BG */}
        <AnimatePresence mode="wait">
          <motion.div key={current.bg + (current.bgShift ?? 0)}
            className={styles.storyBgWrap}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            transition={{ duration:0.7 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.bg} alt=""
              className={styles.storyBgImg}
              style={{ left:`${current.bgShift ?? 0}%`, animation:"bgKen 24s ease-in-out infinite alternate" }}
              aria-hidden="true"/>
            <div className={styles.storyBgOverlay}/>
          </motion.div>
        </AnimatePresence>

        {/* Particles */}
        <div className={styles.particleLayer} aria-hidden="true">
          <AnimatePresence>
            {particles.map(p => (
              <motion.span key={p.id}
                initial={{ opacity:0, y:0 }}
                animate={{ opacity:[0,1,1,0], y:-260 }}
                transition={{ duration:p.dur, ease:"easeOut" }}
                style={{ position:"absolute", bottom:"30%", left:`${p.x}%`, fontSize:p.size, pointerEvents:"none" }}>
                {p.e}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Top bar */}
        <div className={styles.storyTop}>
          <button className={styles.storyBackBtn}
            onClick={(e) => { e.stopPropagation(); onBack(); }}>
            ← Back
          </button>
          <div className={styles.storyProgressWrap}>
            <div className={styles.storyProgressTrack}>
              <div className={styles.storyProgressFill}
                style={{ width:`${((beat+1)/beats.length)*100}%` }}/>
            </div>
            <span className={styles.storyProgressText}>{beat+1}/{beats.length}</span>
          </div>
          <div className={styles.storySceneTag}>
            {sceneInfo.emoji} {sceneInfo.label}
          </div>
        </div>

        {/* Character */}
        <AnimatePresence mode="wait">
          <motion.div key={`${beat}-${current.img}`}
            className={styles.storyChar}
            style={charStyle(current.charPos)}
            initial={charInitial(current.charAnim)}
            animate={charAnimate(current.charAnim)}
            exit={{ opacity:0, scale:0.88 }}
            transition={{ type:"spring" as const, stiffness:65, damping:15 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.img} alt=""
              className={`char-${current.charAnim}`}
              style={{ width:"100%", height:"auto", filter:"drop-shadow(0 24px 60px rgba(0,0,0,0.55))", transformOrigin:"bottom center" }}
              aria-hidden="true"/>
          </motion.div>
        </AnimatePresence>

        {/* Music bar */}
        <div className={styles.musicBar} onClick={e => e.stopPropagation()}>
          <button className={styles.musicPlayBtn} onClick={toggle} aria-label={playing?"Pause":"Play"}>
            {playing ? "⏸" : "▶"}
          </button>
          <div className={styles.musicEq} aria-hidden="true">
            {[0,0.15,0.3,0.1].map((d,i)=>(
              <span key={i} className={`${styles.musicEqBar} ${playing && !muted ? styles.musicEqActive : ""}`}
                style={{ animationDelay:`${d}s` }}/>
            ))}
          </div>
          <span className={styles.musicTitle}>{MUSIC_TITLES[sceneId]}</span>
          <button className={styles.musicMuteBtn} onClick={() => setMuted(m => !m)} aria-label={muted?"Unmute":"Mute"}>
            {muted ? "🔇" : "🔊"}
          </button>
          <input type="range" min={0} max={1} step={0.05}
            value={muted ? 0 : vol}
            className={styles.musicSlider}
            aria-label="Volume"
            onChange={e => { setVol(parseFloat(e.target.value)); if (parseFloat(e.target.value) > 0) setMuted(false); }}
          />
        </div>

        {/* Dialog zone */}
        <div className={styles.dialogZone}>

          {/* Mini Activity */}
          <AnimatePresence>
            {showActivity && current.activity && (
              <motion.div key="activity" className={styles.activityWrap}
                initial={{ opacity:0, y:24, scale:0.95 }}
                animate={{ opacity:1, y:0, scale:1 }}
                exit={{ opacity:0, y:12 }}
                transition={{ duration:0.4, ease:[0.34,1.56,0.64,1] }}
                onClick={e => e.stopPropagation()}>
                <InteractiveMiniActivity
                  type={current.activity}
                  onComplete={(result) => {
                    setActivityResult(result);
                    setShowActivity(false);
                    setBeat(b => b + 1);
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dialog box */}
          <AnimatePresence mode="wait">
            {!showActivity && (
              <motion.div key={beat} className={styles.dialogBox}
                initial={{ y:28, opacity:0 }} animate={{ y:0, opacity:1 }}
                exit={{ y:-8, opacity:0 }} transition={{ duration:0.28 }}>

                {current.speaker !== "narrator" && (
                  <motion.div
                    initial={{ scale:0.65, opacity:0 }}
                    animate={{ scale:1, opacity:1 }}
                    transition={{ delay:0.08 }}
                    className={`${styles.speakerBadge} ${current.speaker==="boy" ? styles.speakerBoy : styles.speakerGirl}`}>
                    {current.speaker === "boy" ? "Roopendra 💙" : "Mouni 💕"}
                  </motion.div>
                )}

                <p className={`${styles.dialogText} ${current.speaker==="narrator" ? styles.narratorText : ""}`}>
                  {text}
                  {typing && <span className={styles.typeCursor}>|</span>}
                </p>

                <div className={styles.dialogFooter}>
                  {isLast && !typing && current.showVoucher ? (
                    <motion.button className={styles.continueBtn}
                      initial={{ opacity:0, scale:0.82 }}
                      animate={{ opacity:1, scale:1 }}
                      transition={{ delay:0.5 }}
                      onClick={(e) => { e.stopPropagation(); setShowVoucher(true); }}>
                      <span className={styles.continueBtnShimmer}/>
                      Reveal Your Date Pass → 🎟️
                    </motion.button>
                  ) : isLast && !typing && !current.showVoucher ? (
                    <motion.button className={styles.continueBtn}
                      initial={{ opacity:0, scale:0.82 }}
                      animate={{ opacity:1, scale:1 }}
                      transition={{ delay:0.5, type:"spring" as const, stiffness:60 }}
                      onClick={(e) => { e.stopPropagation(); router.push("/gift"); }}>
                      <span className={styles.continueBtnShimmer}/>
                      Continue to Your Gift → 🎁
                    </motion.button>
                  ) : !typing && !current.activity ? (
                    <span className={styles.tapHint}>tap to continue ▶</span>
                  ) : !typing && current.activity && !activityResult ? (
                    <span className={styles.tapHint}>tap to play mini game ✨</span>
                  ) : !typing ? (
                    <span className={styles.tapHint}>tap to continue ▶</span>
                  ) : null}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scratch Voucher */}
        <AnimatePresence>
          {showVoucher && (
            <DateVoucherCard
              voucher={VOUCHERS[sceneId]}
              detailNote={activityResult}
              alreadyClaimed={claimedVouchers.has(sceneId)}
              onClaimed={(id) => setClaimedVouchers(c => new Set([...c, id]))}
              onBackToDates={() => { setShowVoucher(false); onBack(); }}
              onContinueToGift={() => router.push("/gift")}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ════════════════════════════════════════════════════════
   ROOT EXPORT
   ════════════════════════════════════════════════════════ */
export default function BreakTimeExperience() {
  const searchParams = useSearchParams();
  const [activeScene, setActiveScene] = useState<SceneId | null>(null);
  const [visited, setVisited] = useState<Set<SceneId>>(new Set());

  useEffect(() => {
    const p = searchParams.get("scene");
    const valid: SceneId[] = ["temple","pani","terrace"];
    if (p && valid.includes(p as SceneId)) {
      setActiveScene(p as SceneId);
      setVisited(v => new Set([...v, p as SceneId]));
    }
  }, [searchParams]);

  const selectScene = useCallback((id: SceneId) => {
    setActiveScene(id);
    setVisited(v => new Set([...v, id]));
  }, []);

  const goBack = useCallback(() => setActiveScene(null), []);

  if (activeScene) return <StoryScreen sceneId={activeScene} onBack={goBack}/>;
  return <SelectScreen onSelect={selectScene} visited={visited}/>;
}
