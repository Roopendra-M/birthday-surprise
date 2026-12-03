"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import styles from "./SceneMusicPlayer.module.css";

export type DateSceneId = "temple" | "chocolate" | "lap";

interface SceneTrackConfig {
  src: string;
  title: string;
  artist: string;
  movie: string;
  youtubeHint: string;
  melodyNotes: number[];
  tempoMs: number;
  wave: OscillatorType;
}

const SCENE_TRACKS: Record<DateSceneId, SceneTrackConfig> = {
  temple: {
    src: "/music/temple-date.mp3",
    title: "Thirege Thirugudu Gudi Chutti",
    artist: "Hesham Abdul Wahab",
    movie: "MAD (2023)",
    youtubeHint: "Search: 'Thirege Thirugudu MAD Telugu' on YouTube → download MP3 → place as public/music/temple-date.mp3",
    melodyNotes: [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63],
    tempoMs: 500,
    wave: "sine",
  },
  chocolate: {
    src: "/music/pani-puri-date.mp3",
    title: "Priyathama Neevachata Kusalama",
    artist: "S. P. Balasubrahmanyam",
    movie: "Akkada Ammayi Ikkada Abbayi (1996)",
    youtubeHint: "Search: 'Priyathama Neevachata Kusalama' on YouTube → download MP3 → place as public/music/pani-puri-date.mp3",
    melodyNotes: [392.0, 440.0, 493.88, 523.25, 587.33, 523.25, 493.88, 440.0],
    tempoMs: 420,
    wave: "triangle",
  },
  lap: {
    src: "/music/terrace-night.mp3",
    title: "Ee Hrudayam Okkasaari",
    artist: "Sid Sriram",
    movie: "Rang De (2021)",
    youtubeHint: "Search: 'Ee Hrudayam Okkasaari Rang De' on YouTube → download MP3 → place as public/music/terrace-night.mp3",
    melodyNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 349.23, 329.63],
    tempoMs: 680,
    wave: "sine",
  },
};

export default function SceneMusicPlayer({ sceneId }: { sceneId: DateSceneId }) {
  const track = SCENE_TRACKS[sceneId];

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const noteIdxRef = useRef(0);
  const customUrlRef = useRef<string | null>(null);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [usingFallback, setUsingFallback] = useState(false);
  const [customUrl, setCustomUrl] = useState<string | null>(null);
  const [customName, setCustomName] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const stopAllAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
      gainRef.current = null;
    }
  }, []);

  const startFallbackSynth = useCallback(
    (cfg: SceneTrackConfig, vol: number, isMuted: boolean) => {
      if (synthTimerRef.current) clearInterval(synthTimerRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : vol * 0.14;
      masterGain.connect(ctx.destination);
      ctxRef.current = ctx;
      gainRef.current = masterGain;
      noteIdxRef.current = 0;

      const playNote = () => {
        if (!ctxRef.current || !gainRef.current) return;
        if (ctxRef.current.state === "suspended") ctxRef.current.resume().catch(() => {});
        const osc = ctxRef.current.createOscillator();
        const noteGain = ctxRef.current.createGain();
        const freq = cfg.melodyNotes[noteIdxRef.current % cfg.melodyNotes.length];
        noteIdxRef.current += 1;
        osc.type = cfg.wave;
        osc.frequency.setValueAtTime(freq, ctxRef.current.currentTime);
        const now = ctxRef.current.currentTime;
        const dur = cfg.tempoMs / 1000;
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.7, now + 0.06);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.9);
        osc.connect(noteGain);
        noteGain.connect(gainRef.current);
        osc.start(now);
        osc.stop(now + dur);
      };

      playNote();
      synthTimerRef.current = setInterval(playNote, cfg.tempoMs);
    },
    []
  );

  useEffect(() => {
    window.__musicPlayer?.pause();
  }, [sceneId]);

  useEffect(() => {
    stopAllAudio();
    const sourceUrl = customUrl ?? track.src;
    const audio = new Audio(sourceUrl);
    audio.loop = true;
    audio.volume = volume;
    audio.muted = muted;
    audioRef.current = audio;
    let cancelled = false;

    const handleError = () => {
      if (cancelled) return;
      setUsingFallback(true);
      setPlaying(true);
      startFallbackSynth(track, volume, muted);
    };

    const handlePlay = () => {
      if (cancelled) return;
      setUsingFallback(false);
      setPlaying(true);
    };

    audio.addEventListener("error", handleError);
    audio.addEventListener("play", handlePlay);
    audio.play().catch(() => {
      if (cancelled) return;
      if (audio.error) handleError();
      else setPlaying(false);
    });

    return () => {
      cancelled = true;
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("play", handlePlay);
      stopAllAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneId, customUrl, stopAllAudio, startFallbackSynth]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
    if (gainRef.current) gainRef.current.gain.value = muted ? 0 : volume * 0.14;
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (customUrlRef.current) URL.revokeObjectURL(customUrlRef.current);
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (usingFallback) {
      if (playing) {
        if (synthTimerRef.current) { clearInterval(synthTimerRef.current); synthTimerRef.current = null; }
        setPlaying(false);
      } else {
        startFallbackSynth(track, volume, muted);
        setPlaying(true);
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
  }, [playing, usingFallback, startFallbackSynth, track, volume, muted]);

  const handleFilePick = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customUrlRef.current) URL.revokeObjectURL(customUrlRef.current);
    const objUrl = URL.createObjectURL(file);
    customUrlRef.current = objUrl;
    setCustomUrl(objUrl);
    setCustomName(file.name);
    setUsingFallback(false);
  }, []);

  return (
    <div className={styles.bar} role="region" aria-label="Scene music controls">
      <div className={styles.left}>
        <button type="button" className={styles.playBtn} onClick={togglePlay}
          aria-label={playing ? "Pause" : "Play"}>
          {playing ? "⏸" : "▶"}
        </button>

        <div className={styles.eq} aria-hidden="true">
          {[0, 0.16, 0.32, 0.1].map((d, i) => (
            <span key={i} className={`${styles.eqBar} ${playing && !muted ? styles.eqBarActive : ""}`}
              style={{ animationDelay: `${d}s` }} />
          ))}
        </div>

        <div className={styles.meta}>
          {customName ? (
            <span className={styles.title}>🎵 {customName}</span>
          ) : (
            <>
              <span className={styles.title}>🎵 {track.title}</span>
              <span className={styles.sub}>
                {track.artist} · {track.movie}
                {usingFallback && " · 🎶 built-in melody"}
              </span>
            </>
          )}
        </div>

        {/* Hint toggle */}
        {usingFallback && !customName && (
          <button
            type="button"
            className={styles.hintBtn}
            onClick={() => setShowHint(h => !h)}
            title="How to add this song"
          >
            ℹ️
          </button>
        )}
      </div>

      <div className={styles.right}>
        <button type="button" className={styles.iconBtn}
          onClick={() => setMuted(m => !m)}
          aria-label={muted ? "Unmute" : "Mute"}>
          {muted || volume === 0 ? "🔇" : volume < 0.4 ? "🔉" : "🔊"}
        </button>

        <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume}
          onChange={e => { const v = parseFloat(e.target.value); setVolume(v); if (v > 0 && muted) setMuted(false); }}
          className={styles.slider} aria-label="Volume" />

        <label className={styles.uploadLabel} title="Pick an MP3 from your device">
          🎵 Add Song
          <input type="file" accept="audio/*" onChange={handleFilePick} className={styles.hiddenInput} />
        </label>
      </div>

      {/* Song hint tooltip */}
      {showHint && (
        <div className={styles.hintBox}>
          <strong>Add the song:</strong><br />
          {track.youtubeHint}
        </div>
      )}
    </div>
  );
}
