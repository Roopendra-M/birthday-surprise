"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

/* ═══════════════════════════════════════════════════════
   LYRICS — timed to Gaali Vaaluga (Aravinda Sametha)
   ═══════════════════════════════════════════════════════ */
interface LyricLine { start: number; end: number; te: string; en: string; }

const LYRICS: LyricLine[] = [
  { start:0,   end:7,   te:"",                                    en:"" },
  { start:7,   end:15,  te:"గాలి వాలుగా...",                     en:"Like a gentle breeze..." },
  { start:15,  end:23,  te:"నీ చేయి పట్టుకుంటా",               en:"I'll hold your hand" },
  { start:23,  end:31,  te:"కాలం ఆగిపోనా...",                   en:"Can time just stop..." },
  { start:31,  end:39,  te:"నీతోనే ఉంటాను",                     en:"I'll always be with you" },
  { start:39,  end:50,  te:"గాలి వాలుగా నీ మనసు తెలుసు",        en:"Like the breeze, I know your heart" },
  { start:50,  end:60,  te:"నీ పేరే నా ఊపిరి",                  en:"Your name is my breath" },
  { start:60,  end:70,  te:"నీ చూపే నా జవాబు",                  en:"Your glance is my answer" },
  { start:70,  end:80,  te:"నీ నవ్వు చాలు నాకు",               en:"Your smile is enough for me" },
  { start:80,  end:92,  te:"ఈ జన్మ నీదే...",                   en:"This life is yours..." },
  { start:92,  end:103, te:"నీతో ఉంటే చాలు",                   en:"Being with you is enough" },
  { start:103, end:114, te:"నీకోసం జీవిస్తా",                  en:"I live just for you" },
  { start:114, end:126, te:"గాలి వాలుగా...",                    en:"Like a gentle breeze..." },
  { start:126, end:137, te:"నీ మాట వింటా నేను",               en:"I'll listen to your words" },
  { start:137, end:148, te:"నీ దారిలో నడుస్తా",               en:"I'll walk your path" },
  { start:148, end:160, te:"నీ నవ్వు చూసి బతుకుతా",           en:"I live seeing your smile" },
  { start:160, end:172, te:"నీవే నా లోకం...",                  en:"You are my entire world..." },
  { start:172, end:183, te:"గాలి వాలుగా...",                   en:"Like a gentle breeze..." },
  { start:183, end:191, te:"నీకోసం ఎదురుచూస్తా",              en:"I'll wait for you, always" },
  { start:191, end:200, te:"నీతోనే ఉంటాను... ఎప్పటికీ 💕",    en:"I'll be with you... forever 💕" },
];

/* ═══════════════════════════════════════════════════════
   IMAGES — 14 cute drawings in story order
   ═══════════════════════════════════════════════════════ */
const SLIDES = [
  { src:"/song-images/img12-flowers-bench.jpg", caption:"Nuvvu naaku chaala special 💐",          msg:"For you, Mouni 🌸" },
  { src:"/song-images/img01-teddy.jpg",          caption:"Naa chinna gift ni accept chestuvaaa? 🧸", msg:"Always thinking of you 🥺" },
  { src:"/song-images/img03-icecream.jpg",       caption:"Chinna chinna moments chala miss avutunna 🍦", msg:"I miss our walks 🌆" },
  { src:"/song-images/img02-shoelace.jpg",       caption:"Nee kosam anni chestanu 🥺",             msg:"I'll always be there" },
  { src:"/song-images/img05-umbrella.jpg",       caption:"Nuvvu naa mundhu nuvvunte chalu ☂️",    msg:"You protect me too 💕" },
  { src:"/song-images/img11-hairclip.jpg",       caption:"Chinna chinna care... 🌸",               msg:"These little moments 🌸" },
  { src:"/song-images/img04-flowers-stairs.jpg", caption:"Nee daari lo nenu unnanu 🌺",            msg:"I'll follow wherever you go" },
  { src:"/song-images/img06-sitting-flower.jpg", caption:"Neetho undi chaalu... 🌼",               msg:"Just being with you is enough" },
  { src:"/song-images/img07-suitcase.jpg",       caption:"Ekkadiki vellinaa neetone 😄",           msg:"Take me with you everywhere 😄" },
  { src:"/song-images/img08-she-holds-face.jpg", caption:"Nee naughty smile chaala istam 😊",     msg:"That smile... 😍" },
  { src:"/song-images/img09-heart-hands.jpg",    caption:"Naa heart neekedhi 💕",                  msg:"My heart is yours 💕" },
  { src:"/song-images/img10-sitting-together.jpg",caption:"Ila eppudu ila untamu 🤍",             msg:"Like this... forever 🤍" },
  { src:"/song-images/img13-sofa-cuddle.jpg",    caption:"Neetho undadam best feeling undi 💕",   msg:"Best feeling in the world 💕" },
  { src:"/song-images/img12-walking.jpg",        caption:"Nuvvu naa little Delulu laane untav ❤️", msg:"Always, little Delulu ❤️" },
];

/* ═══════════════════════════════════════════════════════
   DATE CHOICES — shown after song ends / skip
   ═══════════════════════════════════════════════════════ */
const DATE_OPTIONS = [
  {
    id:"temple",
    emoji:"🛕",
    label:"Temple Date",
    desc:"Saree tho, pancha tho — Narasimha Swami Temple lo pradakshana 🙏",
    bg:"linear-gradient(145deg,#fffbeb,#fde68a,#ffe4e6)",
    border:"rgba(251,191,36,0.6)",
  },
  {
    id:"pani",
    emoji:"🍜",
    label:"Pani Puri Date",
    desc:"Evening street lo — he feeds you every single puri 🥺💕",
    bg:"linear-gradient(145deg,#faf5ff,#ede9fe,#fce7f3)",
    border:"rgba(167,139,250,0.6)",
  },
  {
    id:"terrace",
    emoji:"🌙",
    label:"Something Else...",
    desc:"Moonlit terrace — talking, laughing, lap nap under the stars 💕",
    bg:"linear-gradient(145deg,#0f0a24,#1a0a2e,#2d1b4e)",
    border:"rgba(129,140,248,0.7)",
    light:true,
  },
];

/* ═══════════════════════════════════════════════════════
   FLOATING HEARTS
   ═══════════════════════════════════════════════════════ */
function Hearts() {
  return (
    <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:4}}>
      {Array.from({length:10},(_,i)=>(
        <motion.span key={i}
          style={{
            position:"absolute", bottom:"-5%",
            left:`${4+i*9.5}%`,
            fontSize:`${14+(i%3)*7}px`,
          }}
          animate={{ y:[0,-(280+i*25)], opacity:[0,0.85,0.85,0] }}
          transition={{ duration:5+i*0.5, delay:i*0.8, repeat:Infinity, ease:"easeOut" }}>
          {["💕","❤️","💖","💗","🌸","✨"][i%6]}
        </motion.span>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function SongPage() {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement|null>(null);
  const rafRef   = useRef<number>(0);

  const [phase,       setPhase]      = useState<"intro"|"playing"|"ended">("intro");
  const [playing,     setPlaying]    = useState(false);
  const [currentTime, setCurrentTime]= useState(0);
  const [duration,    setDuration]   = useState(195);
  const [slideIdx,    setSlideIdx]   = useState(0);
  const [lyricIdx,    setLyricIdx]   = useState(0);

  /* RAf tick */
  const tick = useCallback(()=>{
    const a = audioRef.current;
    if(!a) return;
    const t = a.currentTime;
    setCurrentTime(t);
    setSlideIdx(Math.min(SLIDES.length-1, Math.floor(t/(a.duration||195)*SLIDES.length)));
    const li = LYRICS.findIndex(l=>t>=l.start && t<l.end);
    if(li>=0) setLyricIdx(li);
    rafRef.current = requestAnimationFrame(tick);
  },[]);

  /* Start */
  const startSong = useCallback(async()=>{
    window.__musicPlayer?.pause();
    const a = new Audio("/music/gaali-vaaluga.mp3");
    a.loop = false;
    audioRef.current = a;
    a.addEventListener("loadedmetadata",()=>setDuration(a.duration));
    a.addEventListener("ended",()=>{
      setPlaying(false);
      cancelAnimationFrame(rafRef.current);
      setPhase("ended");
    });
    try{
      await a.play();
      setPlaying(true);
      setPhase("playing");
      rafRef.current = requestAnimationFrame(tick);
    } catch { setPhase("playing"); }
  },[tick]);

  const togglePlay = useCallback(()=>{
    const a = audioRef.current;
    if(!a) return;
    if(playing){ a.pause(); setPlaying(false); cancelAnimationFrame(rafRef.current); }
    else { a.play().then(()=>{ setPlaying(true); rafRef.current=requestAnimationFrame(tick); }); }
  },[playing,tick]);

  const skipToEnd = useCallback(()=>{
    if(audioRef.current){ audioRef.current.pause(); }
    cancelAnimationFrame(rafRef.current);
    setPlaying(false);
    setPhase("ended");
  },[]);

  useEffect(()=>()=>{
    cancelAnimationFrame(rafRef.current);
    if(audioRef.current){ audioRef.current.pause(); audioRef.current.src=""; }
    window.__musicPlayer?.resume();
  },[]);

  const progress  = currentTime/(duration||195);
  const curLyric  = LYRICS[lyricIdx];
  const curSlide  = SLIDES[slideIdx];
  const minSec    = `${Math.floor(currentTime/60)}:${String(Math.floor(currentTime%60)).padStart(2,"0")}`;
  const durSec    = `${Math.floor(duration/60)}:${String(Math.floor(duration%60)).padStart(2,"0")}`;

  /* ══════════════════ INTRO SCREEN ══════════════════ */
  if(phase==="intro") return (
    <div style={{
      position:"fixed",inset:0,zIndex:9999,
      background:"linear-gradient(160deg,#fff0f8 0%,#ffe8f5 45%,#f3e8ff 100%)",
      display:"flex",flexDirection:"column",alignItems:"center",
      justifyContent:"center",gap:"1.6rem",padding:"1.5rem",
      fontFamily:"var(--font-baloo),sans-serif",
      overflow:"hidden",
    }}>
      {/* Soft blobs */}
      <div style={{position:"absolute",top:"-80px",left:"-80px",width:"320px",height:"320px",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(249,123,184,0.22),transparent 70%)",filter:"blur(40px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"-80px",right:"-80px",width:"360px",height:"360px",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(169,142,255,0.18),transparent 70%)",filter:"blur(40px)",pointerEvents:"none"}}/>

      {/* Animated couple image */}
      <motion.div
        initial={{opacity:0,scale:0.82,y:24}}
        animate={{opacity:1,scale:1,y:0}}
        transition={{duration:0.75,ease:[0.34,1.56,0.64,1]}}>
        <motion.div animate={{y:[0,-12,0]}} transition={{duration:3.6,repeat:Infinity,ease:"easeInOut"}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/song-images/img09-heart-hands.jpg" alt="Us 💕"
            style={{
              width:"clamp(200px,52vw,300px)", height:"auto",
              borderRadius:"1.8rem",
              boxShadow:"0 24px 64px rgba(180,40,100,0.22),0 0 0 3px rgba(249,123,184,0.25)",
              background:"white",
            }}/>
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div style={{textAlign:"center",zIndex:2}}
        initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.3}}>
        <p style={{margin:"0 0 0.3rem",fontFamily:"var(--font-patrick),cursive",
          fontSize:"0.95rem",color:"#b05080",letterSpacing:"0.04em"}}>
          🎵 Aravinda Sametha · Junior NTR
        </p>
        <h1 style={{margin:"0 0 0.3rem",fontSize:"clamp(2rem,6vw,3rem)",fontWeight:800,
          color:"#5a1030",lineHeight:1.1}}>
          గాలి వాలుగా
        </h1>
        <p style={{margin:0,fontFamily:"var(--font-patrick),cursive",
          fontSize:"1rem",color:"#9d4060"}}>
          Oka special song... nee kosam 💕
        </p>
      </motion.div>

      {/* Play button */}
      <motion.div style={{position:"relative",zIndex:2}}
        initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
        transition={{delay:0.5,type:"spring",stiffness:60}}>

        {/* Orbiting hearts */}
        {["💕","🌸","✨","💖"].map((e,i)=>(
          <motion.span key={i} style={{
            position:"absolute",fontSize:"1.3rem",pointerEvents:"none",
            top:i<2?"-30px":"auto", bottom:i>=2?"-30px":"auto",
            left:i%2===0?`${-20+i*8}px`:"auto",
            right:i%2!==0?`${-20+i*8}px`:"auto",
          }}
            animate={{y:[0,-10,0],rotate:[-5,5,-5]}}
            transition={{duration:2.4+i*0.3,repeat:Infinity,delay:i*0.4}}>
            {e}
          </motion.span>
        ))}

        <motion.button onClick={startSong}
          whileHover={{scale:1.08}} whileTap={{scale:0.95}}
          style={{
            position:"relative",display:"flex",alignItems:"center",
            gap:"0.6rem",padding:"1rem 2.6rem",
            border:"none",borderRadius:"999px",
            background:"linear-gradient(135deg,#f97bb8,#e91e78)",
            color:"white",fontSize:"1.15rem",fontWeight:800,
            cursor:"pointer",fontFamily:"var(--font-baloo),sans-serif",
            boxShadow:"0 8px 32px rgba(233,30,120,0.5)",overflow:"hidden",
          }}>
          <motion.span style={{
            position:"absolute",inset:0,
            background:"linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.35) 50%,transparent 70%)",
            backgroundSize:"200% 100%",
          }}
            animate={{backgroundPosition:["-200% center","200% center"]}}
            transition={{duration:2.2,repeat:Infinity,ease:"linear"}}/>
          ▶&nbsp;&nbsp;Play Song 🎵
        </motion.button>
      </motion.div>

      <motion.p style={{fontFamily:"var(--font-patrick),cursive",
        fontSize:"0.82rem",color:"#c0809a",zIndex:2}}
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.8}}>
        🔊 Volume up chesuko 💕
      </motion.p>
    </div>
  );

  /* ══════════════════ ENDED → DATE CHOICE ══════════════════ */
  if(phase==="ended") return (
    <div style={{
      position:"fixed",inset:0,zIndex:9999,overflow:"hidden",
      background:"linear-gradient(160deg,#fff0f8 0%,#ffe8f5 45%,#f3e8ff 100%)",
      fontFamily:"var(--font-baloo),sans-serif",
      display:"flex",flexDirection:"column",alignItems:"center",
      justifyContent:"center",padding:"1.5rem",gap:"1.4rem",
    }}>
      {/* Background blobs */}
      <div style={{position:"absolute",top:"-100px",left:"-100px",width:"380px",height:"380px",
        borderRadius:"50%",background:"radial-gradient(circle,rgba(249,123,184,0.2),transparent 70%)",
        filter:"blur(50px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"-100px",right:"-100px",width:"420px",height:"420px",
        borderRadius:"50%",background:"radial-gradient(circle,rgba(169,142,255,0.16),transparent 70%)",
        filter:"blur(50px)",pointerEvents:"none"}}/>

      {/* Floating hearts */}
      {["💕","💖","🌸","❤️","✨","💗"].map((e,i)=>(
        <motion.span key={i} style={{
          position:"absolute",fontSize:`${1+i%2*0.4}rem`,pointerEvents:"none",
          top:`${10+i*13}%`,
          left:i%2===0?`${3+i*4}%`:"auto",
          right:i%2!==0?`${3+i*4}%`:"auto",
        }}
          animate={{y:[0,-14,0],opacity:[0.5,1,0.5]}}
          transition={{duration:3+i*0.4,repeat:Infinity,delay:i*0.5}}>
          {e}
        </motion.span>
      ))}

      {/* Couple image */}
      <motion.div
        initial={{opacity:0,scale:0.85,y:16}}
        animate={{opacity:1,scale:1,y:0}}
        transition={{duration:0.65,ease:[0.34,1.56,0.64,1]}}>
        <motion.div animate={{y:[0,-10,0]}} transition={{duration:3.4,repeat:Infinity,ease:"easeInOut"}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/song-images/img12-flowers-bench.jpg" alt=""
            style={{
              width:"clamp(140px,36vw,210px)",height:"auto",
              borderRadius:"1.5rem",objectFit:"cover",
              boxShadow:"0 16px 48px rgba(180,40,100,0.22)",
              border:"2.5px solid rgba(249,123,184,0.3)",
              background:"white",
            }}/>
        </motion.div>
      </motion.div>

      {/* Message */}
      <motion.div style={{textAlign:"center",zIndex:2}}
        initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:0.2}}>
        <p style={{margin:"0 0 0.2rem",fontSize:"2rem"}}>🥺</p>
        <h2 style={{margin:"0 0 0.3rem",fontSize:"clamp(1.3rem,4vw,1.8rem)",
          fontWeight:800,color:"#5a1030"}}>
          Ee song nee kosam... 💕
        </h2>
        <p style={{margin:0,fontFamily:"var(--font-patrick),cursive",
          fontSize:"clamp(0.95rem,2.3vw,1.1rem)",color:"#8f325a",lineHeight:1.5}}>
          Oka chinna break teesukundama?<br/>
          <span style={{color:"#b05080",fontSize:"0.9em"}}>Ekkadi ki velladdam? 🌸</span>
        </p>
      </motion.div>

      {/* Date choice cards */}
      <div style={{
        width:"100%",maxWidth:"680px",
        display:"grid",gridTemplateColumns:"repeat(3,1fr)",
        gap:"0.85rem",zIndex:2,
      }}>
        {DATE_OPTIONS.map((opt,idx)=>(
          <motion.button key={opt.id}
            onClick={()=>router.push(`/break-time?scene=${opt.id}`)}
            initial={{opacity:0,y:22}} animate={{opacity:1,y:0}}
            transition={{delay:0.3+idx*0.12}}
            whileHover={{y:-7,scale:1.05,boxShadow:"0 20px 48px rgba(107,32,70,0.22)"}}
            whileTap={{scale:0.97}}
            style={{
              display:"flex",flexDirection:"column",alignItems:"center",gap:"0.4rem",
              padding:"1.2rem 0.75rem",border:`1.5px solid ${opt.border}`,
              borderRadius:"1.4rem",background:opt.bg,
              cursor:"pointer",textAlign:"center",
              boxShadow:"0 8px 24px rgba(107,32,70,0.1)",
              fontFamily:"var(--font-baloo),sans-serif",
              position:"relative",overflow:"hidden",
            }}>
            {/* shimmer */}
            <motion.span style={{
              position:"absolute",inset:0,
              background:"linear-gradient(110deg,transparent 30%,rgba(255,255,255,0.4) 50%,transparent 70%)",
              backgroundSize:"200% 100%",
            }}
              animate={{backgroundPosition:["-200% center","200% center"]}}
              transition={{duration:3.2,repeat:Infinity,ease:"linear"}}/>
            <motion.span style={{fontSize:"2.2rem",lineHeight:1}}
              animate={{y:[0,-6,0],rotate:[-3,3,-3]}}
              transition={{duration:2.8+idx*0.3,repeat:Infinity,delay:idx*0.4}}>
              {opt.emoji}
            </motion.span>
            <span style={{
              fontSize:"0.95rem",fontWeight:800,
              color:opt.light?"#c4b5fd":"var(--pink-text)",
            }}>{opt.label}</span>
            <p style={{
              margin:0,fontSize:"0.72rem",lineHeight:1.4,
              color:opt.light?"#a78bfa":"var(--pink-text-muted)",
            }}>{opt.desc}</p>
          </motion.button>
        ))}
      </div>

      {/* Skip straight to gift */}
      <motion.button
        onClick={()=>router.push("/gift")}
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7}}
        whileHover={{scale:1.04}} whileTap={{scale:0.96}}
        style={{
          position:"relative",padding:"0.75rem 2rem",
          border:"none",borderRadius:"999px",
          background:"linear-gradient(135deg,#f97bb8,#e91e78)",
          color:"white",fontSize:"0.9rem",fontWeight:800,
          cursor:"pointer",fontFamily:"var(--font-baloo),sans-serif",
          boxShadow:"0 6px 24px rgba(233,30,120,0.4)",
          overflow:"hidden",zIndex:2,
        }}>
        <motion.span style={{
          position:"absolute",inset:0,
          background:"linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.35) 50%,transparent 70%)",
          backgroundSize:"200% 100%",
        }}
          animate={{backgroundPosition:["-200% center","200% center"]}}
          transition={{duration:2.2,repeat:Infinity,ease:"linear"}}/>
        Skip to Gift → 🎁
      </motion.button>
    </div>
  );

  /* ══════════════════ PLAYING SCREEN ══════════════════ */
  return (
    <div style={{
      position:"fixed",inset:0,zIndex:9999,overflow:"hidden",
      background:"#fdf5f9",
      fontFamily:"var(--font-baloo),sans-serif",
      display:"flex",flexDirection:"column",
    }}>
      {/* Blurred bg */}
      <AnimatePresence mode="wait">
        <motion.div key={slideIdx}
          initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
          transition={{duration:1.4}}
          style={{
            position:"absolute",inset:0,zIndex:0,
            backgroundImage:`url(${curSlide.src})`,
            backgroundSize:"cover",backgroundPosition:"center",
            filter:"blur(32px) brightness(1.08) saturate(0.55)",
            transform:"scale(1.1)",
          }}/>
      </AnimatePresence>
      {/* Overlay */}
      <div style={{
        position:"absolute",inset:0,zIndex:1,
        background:"linear-gradient(to bottom,rgba(255,240,250,0.52) 0%,rgba(255,255,255,0.28) 40%,rgba(255,228,245,0.68) 100%)",
      }}/>

      <Hearts/>

      {/* Top bar */}
      <div style={{
        position:"relative",zIndex:10,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0.85rem 1.3rem",
        background:"linear-gradient(to bottom,rgba(255,240,250,0.9),transparent)",
      }}>
        <button onClick={()=>{if(audioRef.current)audioRef.current.pause(); router.back();}} style={{
          background:"rgba(255,255,255,0.78)",border:"1px solid rgba(249,123,184,0.4)",
          borderRadius:"999px",padding:"0.38rem 0.9rem",
          fontFamily:"var(--font-baloo),sans-serif",fontWeight:700,
          color:"#7a2048",cursor:"pointer",fontSize:"0.82rem",backdropFilter:"blur(8px)",
        }}>← Back</button>

        <div style={{textAlign:"center"}}>
          <p style={{margin:0,fontSize:"0.7rem",color:"#b05080",fontFamily:"var(--font-patrick),cursive"}}>
            🎵 Aravinda Sametha
          </p>
          <p style={{margin:0,fontWeight:800,fontSize:"1.05rem",color:"#5a1030"}}>
            గాలి వాలుగా
          </p>
        </div>

        <div style={{display:"flex",gap:"0.4rem"}}>
          <button onClick={togglePlay} style={{
            background:"rgba(255,255,255,0.78)",border:"1px solid rgba(249,123,184,0.4)",
            borderRadius:"999px",width:"36px",height:"36px",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:"0.95rem",cursor:"pointer",color:"#e91e78",backdropFilter:"blur(8px)",
          }}>{playing?"⏸":"▶"}</button>
          <button onClick={skipToEnd} style={{
            background:"rgba(255,255,255,0.78)",border:"1px solid rgba(249,123,184,0.4)",
            borderRadius:"999px",padding:"0 0.7rem",height:"36px",
            fontFamily:"var(--font-baloo),sans-serif",fontWeight:700,
            fontSize:"0.72rem",color:"#9d4060",cursor:"pointer",backdropFilter:"blur(8px)",
          }}>Skip →</button>
        </div>
      </div>

      {/* Main image */}
      <div style={{
        position:"relative",zIndex:5,flex:1,
        display:"flex",alignItems:"center",justifyContent:"center",
        padding:"0.4rem 1.4rem",
      }}>
        <AnimatePresence mode="wait">
          <motion.div key={slideIdx}
            initial={{opacity:0,scale:0.88,y:20}}
            animate={{opacity:1,scale:1,y:0}}
            exit={{opacity:0,scale:0.92,y:-14}}
            transition={{duration:0.75,ease:[0.34,1.56,0.64,1]}}
            style={{textAlign:"center",width:"100%"}}>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={curSlide.src} alt=""
              style={{
                maxWidth:"clamp(220px,58vw,380px)",
                maxHeight:"50vh",
                objectFit:"contain",
                borderRadius:"1.6rem",
                boxShadow:"0 24px 64px rgba(180,40,100,0.24),0 0 0 3px rgba(249,123,184,0.22)",
                background:"white",
              }}/>

            {/* Caption */}
            <motion.p
              key={`c-${slideIdx}`}
              initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.35}}
              style={{
                marginTop:"0.9rem",
                fontFamily:"var(--font-patrick),cursive",
                fontSize:"clamp(0.9rem,2.1vw,1.05rem)",
                color:"#7a2048",
                background:"rgba(255,255,255,0.78)",
                backdropFilter:"blur(8px)",
                padding:"0.38rem 1.1rem",
                borderRadius:"999px",
                display:"inline-block",
                border:"1px solid rgba(249,123,184,0.3)",
              }}>
              {curSlide.caption}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lyrics */}
      <div style={{
        position:"relative",zIndex:6,
        padding:"0 1rem 0.5rem",
        textAlign:"center",minHeight:"80px",
        display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",gap:"0.25rem",
      }}>
        <AnimatePresence mode="wait">
          {curLyric && curLyric.te && (
            <motion.div key={`l-${lyricIdx}`}
              initial={{opacity:0,y:12,scale:0.95}}
              animate={{opacity:1,y:0,scale:1}}
              exit={{opacity:0,y:-8}}
              transition={{duration:0.38}}>
              <p style={{
                margin:0,
                fontFamily:"var(--font-baloo),sans-serif",
                fontSize:"clamp(1.2rem,3.4vw,1.6rem)",
                fontWeight:800,color:"#4a0e28",
                textShadow:"0 2px 16px rgba(255,255,255,0.95)",
                lineHeight:1.3,
              }}>{curLyric.te}</p>
              {curLyric.en && (
                <p style={{
                  margin:"0.18rem 0 0",
                  fontFamily:"var(--font-patrick),cursive",
                  fontSize:"clamp(0.78rem,1.9vw,0.92rem)",
                  color:"#9d4060",opacity:0.78,
                }}>{curLyric.en}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div style={{position:"relative",zIndex:6,padding:"0 1.4rem 0.6rem"}}>
        <div style={{height:"5px",background:"rgba(180,80,120,0.2)",borderRadius:"999px",overflow:"hidden"}}>
          <div style={{
            height:"100%",
            background:"linear-gradient(90deg,#f97bb8,#e91e78)",
            borderRadius:"999px",
            width:`${progress*100}%`,
            transition:"width 0.5s linear",
          }}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:"0.28rem"}}>
          <span style={{fontSize:"0.7rem",color:"#b08090"}}>{minSec}</span>
          <span style={{fontSize:"0.7rem",color:"#b08090"}}>{durSec}</span>
        </div>
      </div>

      {/* Slide dots */}
      <div style={{
        position:"relative",zIndex:6,
        display:"flex",justifyContent:"center",gap:"5px",
        padding:"0 1rem 0.9rem",
      }}>
        {SLIDES.map((_,i)=>(
          <div key={i} style={{
            width:i===slideIdx?"18px":"6px",height:"6px",
            borderRadius:"999px",
            background:i===slideIdx?"#e91e78":"rgba(180,80,120,0.3)",
            transition:"all 0.4s ease",
          }}/>
        ))}
      </div>
    </div>
  );
}
