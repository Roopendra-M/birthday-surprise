"use client";

import dynamic from "next/dynamic";

const MusicPlayer = dynamic(
  () => import("@/components/ui/MusicPlayer"),
  { ssr: false }
);

const CursorEffects = dynamic(
  () => import("@/components/effects/CursorEffects"),
  { ssr: false }
);

const VisitorTracker = dynamic(
  () => import("@/components/effects/VisitorTracker"),
  { ssr: false }
);

export default function GlobalEffects() {
  return (
    <>
      <MusicPlayer />
      <CursorEffects />
      <VisitorTracker />
    </>
  );
}
