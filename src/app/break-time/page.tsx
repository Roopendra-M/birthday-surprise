import { Suspense } from "react";
import BackgroundEffects from "@/components/effects/BackgroundEffects";
import BreakTimeExperience from "@/components/break-time/BreakTimeExperience";
import styles from "./break-time.module.css";

/* Preload music files so they start instantly */
const MUSIC_FILES = [
  "/music/temple-date.mp3",
  "/music/pani-puri-date.mp3",
  "/music/terrace-night.mp3",
];

export default function BreakTimePage() {
  return (
    <div className={styles.page}>
      {/* Preload music */}
      {MUSIC_FILES.map(src => (
        <link key={src} rel="preload" as="audio" href={src} />
      ))}

      <BackgroundEffects />
      <div className={styles.radialGlow} aria-hidden="true" />
      <div className={styles.blobTL} aria-hidden="true" />
      <div className={styles.blobBR} aria-hidden="true" />

      <main className={styles.main} id="main-content">
        <Suspense fallback={null}>
          <BreakTimeExperience />
        </Suspense>
      </main>
    </div>
  );
}
