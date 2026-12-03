# 💕 Birthday Surprise Website — Complete Context & Interactive Animated Scenes Spec

## 1. Project Overview
- **Project**: `surprise-website` (Next.js 16 App Router, React 19, TypeScript, Framer Motion, GSAP, Tailwind CSS v4 + CSS Modules)
- **Root Directory**: `f:\Bithday_Wishes\surprise-website`
- **Occasion & Personalization**: A romantic, interactive birthday surprise website crafted by **Roopendra** for **Mouni** (*"little Delulu"*), celebrating their special memories (Bangalore night walks, daily talks, shared moments).
- **Visual Design System**:
  - **Palette** (`src/styles/tokens.css`): Pastel pink (`#fff5f9`, `#f97bb8`, `#e91e78`), rose (`#ff9cbd`, `#f94282`), lavender (`#ddd1ff`, `#a98eff`), warm peach/gold (`#fff3e8`, `#ffb870`, `#ffe066`).
  - **Surfaces**: Frosted glassmorphism (`rgba(255, 255, 255, 0.55)`, `backdrop-filter: blur(20px)`, pink-tinted borders & glows).
  - **Typography** (`src/app/layout.tsx`): `Baloo 2` (`--font-baloo` for headings/buttons), `Patrick Hand` (`--font-patrick` for handwritten notes), `Poppins` (`--font-poppins` for body text).
  - **Global Effects** (`src/components/effects/GlobalEffects.tsx`):
    - `MusicPlayer` (`src/components/ui/MusicPlayer.tsx`): Floating FAB music player with playlist support and `window.__musicPlayer?.pause() / .resume()` global API.
    - `CursorEffects` (`src/components/effects/CursorEffects.tsx`): Custom pink cursor, sparkle trail, floating hearts, click ripples (auto-disabled on touch devices).

---

## 2. Complete User Journey & Route Map

1. `/` (`src/app/page.tsx`) — **Hero Landing**: Animated greeting *"I made something special for you ❤️"* with floating chibi illustration and Start button.
2. `/password` (`src/app/password/page.tsx`) — **Secret Password Gate**: Glassmorphism lock card (`PasswordCard.tsx`) with shake-on-wrong and unlock animation.
3. `/surprise` (`src/app/surprise/page.tsx`) — **Playful Yes/No**: `YesNoCard.tsx` with dodging NO button, growing YES button, puppy reactions, and heart burst.
4. `/reveal` (`src/app/reveal/page.tsx`) — **GSAP Loading Screen**: Swinging puppy (`PuppySwing`), rotating cute messages, animated progress bar.
5. `/envelope` (`src/app/envelope/page.tsx`) — **3D Wax-Seal Envelope**: Interactive envelope opening with 3D flap, wax seal break, sparkles, and confetti.
6. `/letter` (`src/app/letter/page.tsx`) — **Handwritten Letter**: `HandwrittenLetter.tsx` featuring Roopendra's typewriter letter to Mouni, 3 taped Polaroids, and signature.
7. **`/break-time`** (`src/app/break-time/page.tsx`) — **Interactive Cartoon Break Time**: Appears right after she reads the letter via a sudden pop-up modal. Features 3 continuous, interactive animated cartoon date scenes before continuing to the gift. Scenes: 🛕 Temple Date (Narasimha Swami Temple pradakshana, he in white veshti/pancha, she in saree), 🍜 Pani Puri Date (he feeds her pani puri at a street stall), 🌙 Something Else / Moonlit Night Walk (night walk → sit → lap scene with Continue to Gift button).
8. `/gift` (`src/app/gift/page.tsx`) — **3D Gift Box**: Animated unwrapping with bow spin-off, lid pop, particle burst, and confetti.
9. `/memory-theater` (`src/app/memory-theater/page.tsx`) — **Memory Theater**: Sequential video player (`Video1.mp4`–`Video4.mp4`) that pauses `window.__musicPlayer` during playback.
10. `/gallery` (`src/app/gallery/page.tsx`) — **Memory Gallery**: 7 polaroid photos with swipe/keyboard nav, editable captions, and lightbox modal.
11. `/feelings` (`src/app/feelings/page.tsx`) — **Share Your Feelings**: Handwritten response card submitting to `/api/memories` (Resend email + local `data/memories.json`).
12. `/ending` (`src/app/ending/page.tsx`) — **Grand Finale**: Recurring confetti, Replay, Share, and `Download Memories` ZIP generator (`memories.html`, `letter.html`, and embedded photos).

---

## 3. Character Design Reference (Consistent Across All 3 Animated Scenes)

Based on the chibi anime couple reference style:
- **Art Style**: Soft, cute chibi/anime proportions (~2.5 heads tall), warm dark espresso-brown outlines (`#361f1a`), warm peach skin with rosy oval blush cheeks, sparkling anime eyes / happy curved `^ ^` eyes.
- **Boy (Roopendra Chibi)**:
  - Messy, fluffy dark espresso-brown/black anime hair with layered bangs.
  - Tailored **black suit blazer** over a **deep burgundy/maroon collared shirt**, black trousers, black belt with silver buckle, shiny black dress shoes.
- **Girl (Mouni Chibi)**:
  - Long, flowing, wavy dark brown hair reaching past her waist, decorated with **white & cream jasmine / gajra hair flowers**.
  - **Gold jhumka earrings** and delicate gold necklace.
  - Rich **deep maroon/crimson silk saree** with ornate **gold zari border** along the pallu and bottom pleats, with matching maroon blouse.

---

## 4. Feature Specification: 3 Romantic Animated Scenes

# Create 3 Romantic Animated Scenes Using HTML, CSS and JavaScript

I am building a romantic website to surprise someone special.

I want to add an interactive section in the middle of my existing website. This section should feel like a cute animated cartoon movie.

IMPORTANT:
- Do NOT generate MP4 videos.
- Do NOT create static image slideshows.
- Do NOT use prerecorded videos.
- Build everything directly using HTML, CSS, JavaScript and animations.
- Characters and objects should move continuously using CSS animations, JavaScript, SVG or Canvas.
- The result must be interactive and responsive.

## 1. Break Time Selection Screen

After she reads my letter or watches the introductory content, display:

"I think you're tired now... 🥺
Let's take a little break together.
What would you like to do?"

Show three beautiful animated buttons:

1. 🛕 Temple Date
2. 🍫 Chocolate Date
3. 🌸 Something Else

When she selects an option, transition smoothly into the corresponding animated scene.

## 2. Temple Date Animation

Create a cute anime/chibi boy and girl walking together around an Indian temple.

Animations:
- Both characters should continuously walk.
- Their legs and hands should move naturally.
- The girl occasionally looks at the boy.
- The boy smiles at her.
- Temple background with beautiful architecture.
- Flowers falling from the sky.
- Gentle clouds and background movement.
- Add a peaceful sunset atmosphere.

Play the Telugu song from MAD that I mentioned earlier: "Thirege Thirugudu Gudi Chutti Thirigina."

## 3. Chocolate Date Animation

Use exactly the same boy and girl.

Scene:
- Both are walking together in a beautiful garden.
- Suddenly chocolates start falling from the sky.
- Chocolates should rotate while falling.
- The girl looks surprised.
- The boy picks up a chocolate and gives it to her.
- The girl accepts it happily.
- Both smile at each other.

Add:
- Floating hearts.
- Chocolate rain.
- Cute sparkles.
- Smooth character animations.

Use purple-wrapped Dairy Milk-style chocolates.

Play a cheerful Telugu romantic song.

## 4. Something Else – Romantic Lap Animation

Use the same boy and girl.

Scene:
- Both are sitting in a beautiful garden.
- The boy slowly rests his head on the girl's lap.
- He closes his eyes and falls asleep.
- The girl gently moves her hand through his hair.
- Her hand should have a natural repeated stroking motion.
- Her hair moves gently with the breeze.
- Flowers and petals float in the background.
- Add warm sunset lighting and floating hearts.

Play a soft Telugu romantic song.

## 5. Character Consistency

This is extremely important.

Use the same boy and girl in all three scenes:
- Same faces.
- Same hairstyles.
- Same clothes.
- Same body proportions.
- Same chibi/anime art style.

Do not create three different couples.

You can create the characters using SVG, CSS illustrations, Canvas, or generated transparent character assets with animated CSS layers.

## 6. Technical Requirements

- Use HTML, CSS and JavaScript.
- Create separate components/functions for all three scenes.
- Use CSS keyframe animations for continuous movement.
- Use JavaScript for interactions and scene transitions.
- Make the animations smooth and lightweight.
- Support desktop and mobile screens.
- Add background music for each scene, with play/pause controls.
- Music should change according to the selected date.
- Stop the previous scene's music when switching scenes.
- Add a button to return to the three choices.
- Integrate this section into my existing website without damaging existing features or design.

## Final Expected Result

I want the experience to look like a tiny interactive romantic cartoon.

When she selects Temple Date, she sees the couple walking around a temple.

When she selects Chocolate Date, she sees the couple enjoying magical chocolate rain.

When she selects Something Else, she sees the boy sleeping on her lap while she lovingly strokes his hair.

These must be actual animated scenes created inside the website, not videos or static pictures.

---

## 5. Scene Audio Configuration

- Global site background music (`window.__musicPlayer`) automatically pauses when a date scene starts and resumes when returning to the selection screen or navigating away.
- Each scene uses a dedicated audio track in `public/music/` (with an automatic gentle Web Audio API melody fallback if the custom MP3 file has not been added yet):
  - **Temple Date**: `/music/temple-date.mp3` — *"Thirege Thirugudu Gudi Chutti Thirigina (MAD)"*
  - **Chocolate Date**: `/music/chocolate-date.mp3` — *"Cheerful Telugu Romantic Melody"*
  - **Something Else (Romantic Lap)**: `/music/romantic-lap.mp3` — *"Soft Telugu Romantic Melody"*
