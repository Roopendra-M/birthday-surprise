import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Take a Little Break Together 🌸",
  description: "Choose a cute romantic animated date together.",
};

/* Preload all chibi images so they're instant when story starts */
const CHIBI_IMAGES = [
  "/chibi/couple-standing.png",
  "/chibi/temple-walking.png",
  "/chibi/temple-pillar.png",
  "/chibi/temple-holding-hands.png",
  "/chibi/pani-arriving.png",
  "/chibi/pani-asking.png",
  "/chibi/pani-feeding.png",
  "/chibi/pani-reaction.png",
  "/chibi/terrace-sitting.png",
  "/chibi/terrace-laughing.png",
  "/chibi/terrace-lap.png",
  "/chibi/bg-temple.png",
  "/chibi/bg-pani.png",
  "/chibi/bg-terrace.png",
];

export default function BreakTimeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Preload all story images for instant display */}
      {CHIBI_IMAGES.map(src => (
        <link key={src} rel="preload" as="image" href={src} />
      ))}
      {children}
    </>
  );
}
