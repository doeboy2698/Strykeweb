"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DemoBanner } from "@/components/demo-banner";

type AgeTag = "Ages 5–7" | "Ages 8–10";
type VibeTag = "Adventure" | "Friendship" | "Fantasy";
type Filter = "All" | AgeTag | VibeTag;

type CharacterId =
  | "mochi"
  | "pip"
  | "luma"
  | "pebble"
  | "kira"
  | "riko"
  | "nami"
  | "ori";

type Character = {
  id: CharacterId;
  name: string;
  world: string;
  ages: AgeTag;
  vibes: VibeTag[];
  blurb: string;
  power: string;
  bg: string;
};

const filters: Filter[] = [
  "All",
  "Ages 5–7",
  "Ages 8–10",
  "Adventure",
  "Friendship",
  "Fantasy",
];

const characters: Character[] = [
  {
    id: "mochi",
    name: "Mochi Spark",
    world: "Starberry Meadow",
    ages: "Ages 5–7",
    vibes: ["Friendship", "Fantasy"],
    blurb:
      "A fluffy fox spirit in a star cape who can turn giggles into tiny glowing stars.",
    power: "Giggle stars",
    bg: "from-[#ffd6ec] to-[#ffe9f5]",
  },
  {
    id: "pip",
    name: "Pip the Cloud Hopper",
    world: "Pufftop Village",
    ages: "Ages 5–7",
    vibes: ["Friendship", "Adventure"],
    blurb:
      "A bunny who bounces from cloud to cloud and always saves a hop for a friend.",
    power: "Super bounce",
    bg: "from-[#d6ecff] to-[#eef7ff]",
  },
  {
    id: "luma",
    name: "Luma of the Lantern Grove",
    world: "Lantern Grove",
    ages: "Ages 5–7",
    vibes: ["Fantasy"],
    blurb:
      "A gentle lantern fairy whose warm glow helps lost little creatures find their way home.",
    power: "Guiding glow",
    bg: "from-[#fff1b8] to-[#fff8dd]",
  },
  {
    id: "pebble",
    name: "Captain Pebble",
    world: "Rockpool Kingdom",
    ages: "Ages 5–7",
    vibes: ["Adventure"],
    blurb:
      "A tiny stone knight with a big heart who bravely guards the tide pools and their snails.",
    power: "Brave shield",
    bg: "from-[#c9f2e3] to-[#e8fbf4]",
  },
  {
    id: "kira",
    name: "Kira Bolt",
    world: "Gearhaven City",
    ages: "Ages 8–10",
    vibes: ["Adventure"],
    blurb:
      "A young inventor with bright goggles who builds gadgets to fix problems all over Gearhaven.",
    power: "Gadget genius",
    bg: "from-[#ffe0c2] to-[#fff1e3]",
  },
  {
    id: "riko",
    name: "Riko Drift",
    world: "Skyline Rails",
    ages: "Ages 8–10",
    vibes: ["Adventure", "Friendship"],
    blurb:
      "A sky courier on a hover board who races across floating rails to deliver secret messages.",
    power: "Sky speed",
    bg: "from-[#dcd4ff] to-[#f0edff]",
  },
  {
    id: "nami",
    name: "Nami & Bean",
    world: "Mapmaker Bay",
    ages: "Ages 8–10",
    vibes: ["Friendship", "Adventure"],
    blurb:
      "Best friends who share one magic map and explore hidden islands together, never leaving the other behind.",
    power: "Teamwork compass",
    bg: "from-[#c8f4f1] to-[#e9fbfa]",
  },
  {
    id: "ori",
    name: "Ori the Paper Crane",
    world: "Folded Peaks",
    ages: "Ages 8–10",
    vibes: ["Fantasy"],
    blurb:
      "An origami bird mage who folds paper into bridges, boats, and wings to help the mountain villages.",
    power: "Paper magic",
    bg: "from-[#ffd3d3] to-[#ffeaea]",
  },
];


const cornerStyles = `
.kac-float { animation: kac-float 4.2s ease-in-out infinite; will-change: transform; }
.kac-sparkle { animation: kac-twinkle 2.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
.kac-pop { animation: kac-pop 520ms cubic-bezier(.2,.9,.3,1.35) both; }
.kac-slide { animation: kac-slide 380ms ease-out both; }
.kac-reveal { animation: kac-reveal 700ms cubic-bezier(.2,.8,.2,1.2) both; }
.kac-card { transition: transform 320ms cubic-bezier(.2,.8,.2,1), box-shadow 320ms ease; }
.kac-card .kac-art { transition: transform 600ms cubic-bezier(.2,.8,.2,1); transform-style: preserve-3d; }
@media (hover: hover) {
  .kac-card:hover { transform: translateY(-6px) rotate(-1deg); box-shadow: 0 16px 30px -14px rgba(91,61,245,.45); }
  .kac-card:hover .kac-art { transform: rotateY(360deg) scale(1.06); }
}
@keyframes kac-float { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-10px) rotate(1.5deg); } }
@keyframes kac-twinkle { 0%,100% { opacity: .15; transform: scale(.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1.15) rotate(25deg); } }
@keyframes kac-pop { 0% { opacity: 0; transform: scale(.6) translateY(14px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes kac-slide { 0% { opacity: 0; transform: translateX(28px); } 100% { opacity: 1; transform: translateX(0); } }
@keyframes kac-reveal { 0% { opacity: 0; transform: scale(.3) rotate(-12deg); } 60% { opacity: 1; transform: scale(1.08) rotate(3deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
@media (prefers-reduced-motion: reduce) {
  .kac-float, .kac-sparkle, .kac-pop, .kac-slide, .kac-reveal { animation: none !important; }
  .kac-card, .kac-card .kac-art { transition: none !important; }
  .kac-card:hover .kac-art { transform: none !important; }
}
`;

function Sparkle({ className, delay = "0s", color = "#ffb703" }: { className: string; delay?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`kac-sparkle pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
    >
      <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill={color} />
    </svg>
  );
}

function Eyes({ cx1 = 44, cx2 = 76, cy = 62 }: { cx1?: number; cx2?: number; cy?: number }) {
  return (
    <>
      <ellipse cx={cx1} cy={cy} rx="6.5" ry="8" fill="#2a2140" />
      <ellipse cx={cx2} cy={cy} rx="6.5" ry="8" fill="#2a2140" />
      <circle cx={cx1 + 2} cy={cy - 3} r="2.4" fill="white" />
      <circle cx={cx2 + 2} cy={cy - 3} r="2.4" fill="white" />
      <circle cx="36" cy={cy + 10} r="4.5" fill="#ff8fab" opacity="0.7" />
      <circle cx="84" cy={cy + 10} r="4.5" fill="#ff8fab" opacity="0.7" />
      <path
        d={`M54 ${cy + 10} q6 6 12 0`}
        stroke="#2a2140"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function CharacterArt({ id, className = "" }: { id: CharacterId; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={characters.find((c) => c.id === id)?.name ?? "Character"}
      className={className}
    >
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" />
      {id === "mochi" ? (
        <>
          <path d="M60 78 L34 112 L86 112 Z" fill="#7b5cff" />
          <path d="M52 96 l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#ffe066" />
          <path d="M70 92 l1.5 3 3 .8-3 .8-1.5 3-1.5-3-3-.8 3-.8z" fill="#ffe066" />
          <path d="M32 44 L26 12 L52 30 Z" fill="#ff9f43" />
          <path d="M88 44 L94 12 L68 30 Z" fill="#ff9f43" />
          <path d="M33 38 L30 20 L46 31 Z" fill="#ffe3d1" />
          <path d="M87 38 L90 20 L74 31 Z" fill="#ffe3d1" />
          <ellipse cx="60" cy="60" rx="34" ry="30" fill="#ffb067" />
          <path d="M30 66 Q60 92 90 66 Q80 88 60 88 Q40 88 30 66Z" fill="#fff4e6" />
          <Eyes />
          <ellipse cx="60" cy="70" rx="3.5" ry="2.5" fill="#2a2140" />
        </>
      ) : null}
      {id === "pip" ? (
        <>
          <ellipse cx="44" cy="24" rx="9" ry="20" fill="#f4f7ff" stroke="#c9d4f5" strokeWidth="2" />
          <ellipse cx="76" cy="24" rx="9" ry="20" fill="#f4f7ff" stroke="#c9d4f5" strokeWidth="2" />
          <ellipse cx="44" cy="26" rx="4" ry="13" fill="#ffc2d6" />
          <ellipse cx="76" cy="26" rx="4" ry="13" fill="#ffc2d6" />
          <path d="M22 98 q10-14 22-6 q6-14 20-8 q10-10 22-2 q14-4 14 10 q0 8-10 8 H30 q-10 0-8-2z" fill="#e6efff" />
          <circle cx="60" cy="64" r="32" fill="#f7f9ff" stroke="#c9d4f5" strokeWidth="2" />
          <Eyes cy={62} />
          <ellipse cx="60" cy="70" rx="3" ry="2.2" fill="#ff8fab" />
        </>
      ) : null}
      {id === "luma" ? (
        <>
          <ellipse cx="34" cy="64" rx="18" ry="26" fill="#b8f0ff" opacity="0.85" transform="rotate(-25 34 64)" />
          <ellipse cx="86" cy="64" rx="18" ry="26" fill="#b8f0ff" opacity="0.85" transform="rotate(25 86 64)" />
          <path d="M40 88 L80 88 L74 112 L46 112 Z" fill="#ffd166" />
          <circle cx="60" cy="60" r="28" fill="#ffe8a3" />
          <path d="M32 54 Q40 28 60 30 Q80 28 88 54 Q74 44 60 46 Q46 44 32 54Z" fill="#7a4b2a" />
          <path d="M60 20 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffb703" />
          <Eyes cy={62} />
        </>
      ) : null}
      {id === "pebble" ? (
        <>
          <path d="M26 84 Q60 72 94 84 L90 112 L30 112 Z" fill="#d64550" />
          <path d="M60 70 L94 82 L90 108 L60 116 L30 108 L26 82 Z" fill="#4cc9a4" stroke="#2a2140" strokeWidth="2.5" />
          <path d="M60 82 l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe066" />
          <ellipse cx="60" cy="54" rx="32" ry="28" fill="#9aa5b1" />
          <ellipse cx="50" cy="42" rx="10" ry="6" fill="#b8c2cc" opacity="0.8" />
          <path d="M30 40 Q60 10 90 40 L92 46 L28 46 Z" fill="#f4a261" />
          <rect x="26" y="42" width="68" height="7" rx="3" fill="#e76f51" />
          <Eyes cy={60} />
        </>
      ) : null}
      {id === "kira" ? (
        <>
          <path d="M36 86 L84 86 L92 112 L28 112 Z" fill="#3a86ff" />
          <rect x="52" y="90" width="16" height="22" fill="#ffbe0b" />
          <circle cx="60" cy="60" r="30" fill="#c98b5a" />
          <path d="M30 56 Q30 26 60 26 Q90 26 90 56 L84 50 Q78 36 66 40 Q58 30 44 40 Q36 44 36 56Z" fill="#3d2b1f" />
          <rect x="32" y="50" width="56" height="14" rx="7" fill="#6c5ce7" />
          <circle cx="46" cy="57" r="8" fill="#a0e7ff" stroke="#2a2140" strokeWidth="2" />
          <circle cx="74" cy="57" r="8" fill="#a0e7ff" stroke="#2a2140" strokeWidth="2" />
          <circle cx="44" cy="55" r="2.5" fill="white" />
          <circle cx="72" cy="55" r="2.5" fill="white" />
          <circle cx="38" cy="74" r="4" fill="#ff8fab" opacity="0.7" />
          <circle cx="82" cy="74" r="4" fill="#ff8fab" opacity="0.7" />
          <path d="M54 76 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      ) : null}
      {id === "riko" ? (
        <>
          <rect x="22" y="100" width="76" height="9" rx="4.5" fill="#ff4d8d" />
          <circle cx="36" cy="112" r="4" fill="#2a2140" />
          <circle cx="84" cy="112" r="4" fill="#2a2140" />
          <path d="M40 84 L80 84 L86 102 L34 102 Z" fill="#2ec4b6" />
          <circle cx="60" cy="58" r="29" fill="#f1c9a5" />
          <path d="M31 52 Q34 24 62 24 Q92 26 89 54 L80 40 L72 50 L64 36 L54 48 L46 38 L40 54Z" fill="#5b3df5" />
          <path d="M30 50 L90 50" stroke="#ffe066" strokeWidth="5" strokeLinecap="round" />
          <Eyes cy={62} />
        </>
      ) : null}
      {id === "nami" ? (
        <>
          <circle cx="42" cy="58" r="25" fill="#8d5524" />
          <circle cx="80" cy="62" r="22" fill="#ffd9b3" />
          <path d="M17 54 Q20 28 42 30 Q64 28 67 54 Q54 40 42 42 Q30 40 17 54Z" fill="#1f1a2e" />
          <circle cx="42" cy="26" r="7" fill="#1f1a2e" />
          <path d="M58 56 Q62 36 80 38 Q100 38 102 58 Q90 48 80 50 Q68 48 58 56Z" fill="#e07a2f" />
          <ellipse cx="36" cy="60" rx="4.5" ry="6" fill="#2a2140" />
          <ellipse cx="50" cy="60" rx="4.5" ry="6" fill="#2a2140" />
          <circle cx="37.5" cy="58" r="1.8" fill="white" />
          <circle cx="51.5" cy="58" r="1.8" fill="white" />
          <ellipse cx="74" cy="64" rx="4" ry="5.5" fill="#2a2140" />
          <ellipse cx="87" cy="64" rx="4" ry="5.5" fill="#2a2140" />
          <circle cx="75.5" cy="62" r="1.6" fill="white" />
          <circle cx="88.5" cy="62" r="1.6" fill="white" />
          <path d="M37 70 q5 5 10 0" stroke="#2a2140" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M75 73 q5 5 10 0" stroke="#2a2140" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M34 86 L88 86 L96 112 L26 112 Z" fill="#fff3c4" stroke="#d9a441" strokeWidth="2" />
          <path d="M36 104 Q50 92 60 100 Q72 108 84 94" stroke="#d64550" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
          <path d="M84 90 l0 8 M80 94 l8 0" stroke="#2a2140" strokeWidth="1.5" />
        </>
      ) : null}
      {id === "ori" ? (
        <>
          <path d="M60 70 L8 50 L34 84 Z" fill="#ff8fa3" />
          <path d="M60 70 L112 50 L86 84 Z" fill="#ff8fa3" />
          <path d="M60 70 L8 50 L44 66 Z" fill="#ffb3c1" />
          <path d="M60 70 L112 50 L76 66 Z" fill="#ffb3c1" />
          <path d="M60 40 L44 80 L60 104 L76 80 Z" fill="#ff6b81" />
          <path d="M60 40 L52 22 L66 30 Z" fill="#ff6b81" />
          <path d="M52 22 L44 24 L52 27Z" fill="#ffb703" />
          <circle cx="56" cy="34" r="2.6" fill="#2a2140" />
          <path d="M60 56 L52 80 L68 80 Z" fill="#ffd6de" />
          <path d="M40 96 l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#7b5cff" />
          <path d="M82 94 l1.6 3.2 3.2 .8-3.2 .8-1.6 3.2-1.6-3.2-3.2-.8 3.2-.8z" fill="#7b5cff" />
        </>
      ) : null}
    </svg>
  );
}

type Question = {
  prompt: string;
  options: { label: string; emoji: string; pick: CharacterId }[];
};

const questions: Question[] = [
  {
    prompt: "What sounds like the best Saturday?",
    options: [
      { label: "Building a blanket fort", emoji: "🏕️", pick: "mochi" },
      { label: "Taking apart a toy to see how it works", emoji: "🔧", pick: "kira" },
      { label: "Exploring somewhere new with a friend", emoji: "🗺️", pick: "nami" },
      { label: "Making paper crafts", emoji: "📄", pick: "ori" },
    ],
  },
  {
    prompt: "A friend is having a hard day. You would…",
    options: [
      { label: "Cheer them up with a silly joke", emoji: "😄", pick: "pip" },
      { label: "Sit with them and listen", emoji: "💛", pick: "luma" },
      { label: "Stand up for them", emoji: "🛡️", pick: "pebble" },
      { label: "Invite them on a fun adventure", emoji: "🚀", pick: "riko" },
    ],
  },
  {
    prompt: "Pick a superpower!",
    options: [
      { label: "Super bounce", emoji: "☁️", pick: "pip" },
      { label: "Glowing light", emoji: "🏮", pick: "luma" },
      { label: "Super speed", emoji: "⚡", pick: "riko" },
      { label: "Magic stars", emoji: "⭐", pick: "mochi" },
    ],
  },
  {
    prompt: "Where would you love to visit?",
    options: [
      { label: "A castle by the tide pools", emoji: "🏰", pick: "pebble" },
      { label: "A city full of robots and gears", emoji: "🤖", pick: "kira" },
      { label: "Secret islands on a magic map", emoji: "🏝️", pick: "nami" },
      { label: "Mountains made of folded paper", emoji: "⛰️", pick: "ori" },
    ],
  },
];

export function KidsAnimeCornerDemo() {
  const [filter, setFilter] = useState<Filter>("All");
  const [club, setClub] = useState<CharacterId[]>([]);
  const [answers, setAnswers] = useState<(CharacterId | null)[]>(
    questions.map(() => null),
  );
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const visible = useMemo(() => {
    if (filter === "All") return characters;
    return characters.filter(
      (c) => c.ages === filter || c.vibes.includes(filter as VibeTag),
    );
  }, [filter]);

  const clubMembers = club
    .map((id) => characters.find((c) => c.id === id))
    .filter((c): c is Character => Boolean(c));

  const result = useMemo(() => {
    const tally = new Map<CharacterId, number>();
    for (const a of answers) {
      if (a) tally.set(a, (tally.get(a) ?? 0) + 1);
    }
    let best: CharacterId = "mochi";
    let bestScore = -1;
    for (const c of characters) {
      const score = tally.get(c.id) ?? 0;
      if (score > bestScore) {
        best = c.id;
        bestScore = score;
      }
    }
    return characters.find((c) => c.id === best) ?? characters[0];
  }, [answers]);

  function toggleClub(id: CharacterId) {
    setClub((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  }

  function choose(pick: CharacterId) {
    setAnswers((current) => current.map((a, i) => (i === step ? pick : a)));
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setAnswers(questions.map(() => null));
    setStep(0);
    setShowResult(false);
  }

  const question = questions[step];

  return (
    <div className="min-h-screen bg-[#fff9ec] text-[#2a2140]">
      <style dangerouslySetInnerHTML={{ __html: cornerStyles }} />
      <DemoBanner name="Kids' Anime Corner" kind="kids' entertainment" />

      <header className="sticky top-0 z-30 border-b-4 border-[#ffe066] bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-[min(1080px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-3 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#ff4d8d] text-xl shadow-[0_3px_0_#c22c66]" aria-hidden="true">
              ★
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-tight text-[#5b3df5]">
                Kids&apos; Anime Corner
              </span>
              <span className="block text-[0.7rem] font-semibold text-[#7a6f96]">
                Fun, friendly stories for little heroes
              </span>
            </span>
          </a>
          <nav
            className="flex flex-wrap gap-1 text-sm font-bold sm:gap-2"
            aria-label="Kids' Anime Corner"
          >
            <a className="rounded-full px-3 py-2 hover:bg-[#ffe9f5]" href="#characters">Characters</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#e6efff]" href="#quiz">Sidekick quiz</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#e8fbf4]" href="#club">Adventure Club</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#fff8dd]" href="#parents">For parents</a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#ffd6ec] blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-[#d6ecff] blur-2xl" aria-hidden="true" />
          <Sparkle className="left-[4%] top-[8%] h-6 w-6" color="#ff4d8d" />
          <Sparkle className="left-[46%] top-[6%] h-4 w-4" delay="0.6s" />
          <Sparkle className="right-[6%] top-[12%] h-7 w-7" delay="1.1s" color="#5b3df5" />
          <Sparkle className="right-[44%] bottom-[10%] h-5 w-5" delay="1.6s" color="#2ec4b6" />
          <Sparkle className="left-[8%] bottom-[8%] h-4 w-4" delay="0.9s" />
          <div className="relative mx-auto grid w-[min(1080px,calc(100%-1.5rem))] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <div>
              <p className="inline-flex rounded-full bg-[#ffe066] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#6b4e00]">
                Kid-safe · Ages 5–10
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-[#3b2a6b] sm:text-5xl lg:text-6xl">
                Meet your new{" "}
                <span className="text-[#ff4d8d]">anime hero</span> friends!
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#4f4670]">
                Welcome to the Kids&apos; Anime Corner, a bright hub of original,
                kid-friendly anime-style heroes and worlds. Pick a vibe, take the
                sidekick quiz, and build your very own Adventure Club.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#characters"
                  className="rounded-full bg-[#5b3df5] px-6 py-3 text-center font-extrabold text-white shadow-[0_4px_0_#3b25b8] transition hover:translate-y-0.5"
                >
                  Explore characters
                </a>
                <a
                  href="#quiz"
                  className="rounded-full bg-white px-6 py-3 text-center font-extrabold text-[#5b3df5] shadow-[0_4px_0_#d9d2ff] ring-2 ring-[#d9d2ff] transition hover:translate-y-0.5"
                >
                  Find your sidekick
                </a>
              </div>
            </div>
            <div className="relative mx-auto grid w-full max-w-md grid-cols-3 gap-3">
              {(["mochi", "pip", "kira", "luma", "nami", "ori"] as CharacterId[]).map(
                (id, i) => (
                  <div key={id} className={i % 2 === 1 ? "translate-y-3" : ""}>
                  <div
                    className={`kac-float rounded-[1.6rem] bg-gradient-to-br ${characters.find((c) => c.id === id)?.bg} p-2 shadow-md`}
                    style={{ animationDelay: ` ${i * 0.45}s`}}
                  >
                    <CharacterArt id={id} className="h-auto w-full" />
                  </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Characters + filters */}
        <section id="characters" className="border-y-4 border-[#ffe066] bg-white py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">
              Heroes &amp; worlds
            </h2>
            <p className="mt-2 max-w-2xl text-[#4f4670]">
              Tap a filter to find shows that fit your age or your mood, then add
              your favourites to the Adventure Club.
            </p>

            <div
              className="mt-6 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter characters by age or vibe"
            >
              {filters.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                      active
                        ? "bg-[#ff4d8d] text-white shadow-[0_3px_0_#c22c66]"
                        : "bg-[#f3efff] text-[#5b3df5] hover:bg-[#e6dfff]"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-sm font-semibold text-[#7a6f96]" aria-live="polite">
              Showing {visible.length} of {characters.length} heroes
              {filter === "All" ? "" : ` for “${filter}”`}
            </p>

            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((c, index) => {
                const inClub = club.includes(c.id);
                return (
                  <li
                    key={`${filter}-${c.id}`}
                    className="kac-card kac-pop flex flex-col rounded-[1.8rem] border-2 border-[#f1e9d8] bg-[#fffdf7] p-4 shadow-sm"
                    style={{ animationDelay: ` ${index * 60}ms`}}
                  >
                    <div className={`rounded-[1.4rem] bg-gradient-to-br ${c.bg} p-3 [perspective:600px]`}>
                      <CharacterArt id={c.id} className="kac-art mx-auto h-auto w-full max-w-[150px]" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#3b2a6b]">{c.name}</h3>
                    <p className="text-sm font-semibold text-[#ff4d8d]">{c.world}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#ffe066] px-2.5 py-0.5 text-xs font-bold text-[#6b4e00]">
                        {c.ages}
                      </span>
                      {c.vibes.map((v) => (
                        <span
                          key={v}
                          className="rounded-full bg-[#e6efff] px-2.5 py-0.5 text-xs font-bold text-[#2b5fb3]"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-6 text-[#4f4670]">{c.blurb}</p>
                    <p className="mt-2 text-xs font-bold text-[#7a6f96]">
                      Special power: <span className="text-[#5b3df5]">{c.power}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleClub(c.id)}
                      aria-pressed={inClub}
                      className={`mt-4 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${
                        inClub
                          ? "bg-[#2ec4b6] text-white shadow-[0_3px_0_#1e8f85]"
                          : "bg-[#5b3df5] text-white shadow-[0_3px_0_#3b25b8]"
                      }`}
                    >
                      {inClub ? "✓ In my Adventure Club" : "+ Add to Adventure Club"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Quiz */}
        <section id="quiz" className="bg-gradient-to-b from-[#f3efff] to-[#fff9ec] py-12 sm:py-16">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d8d]">
                Quick quiz
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">
                Find Your Hero Sidekick
              </h2>
              <p className="mt-3 leading-7 text-[#4f4670]">
                Answer {questions.length} fun questions and we&apos;ll match you
                with the hero who fits you best. There are no wrong answers!
              </p>
            </div>

            <div className="rounded-[2rem] border-4 border-white bg-white p-5 shadow-lg sm:p-8">
              {showResult ? (
                <div className="relative text-center" aria-live="polite">
                  <Sparkle className="left-[18%] top-[18%] h-6 w-6" color="#ff4d8d" />
                  <Sparkle className="right-[18%] top-[14%] h-7 w-7" delay="0.5s" />
                  <Sparkle className="left-[24%] top-[40%] h-4 w-4" delay="1s" color="#5b3df5" />
                  <Sparkle className="right-[22%] top-[42%] h-5 w-5" delay="1.4s" color="#2ec4b6" />
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#ff4d8d]">
                    Your hero sidekick is…
                  </p>
                  <div className={`kac-reveal mx-auto mt-4 w-44 rounded-[1.8rem] bg-gradient-to-br ${result.bg} p-3`}>
                    <CharacterArt id={result.id} className="kac-float h-auto w-full" />
                  </div>
                  <h3 className="kac-pop mt-4 text-3xl font-extrabold text-[#5b3df5]" style={{ animationDelay: "250ms" }}>{result.name}</h3>
                  <p className="text-sm font-semibold text-[#ff4d8d]">from {result.world}</p>
                  <p className="mx-auto mt-3 max-w-md leading-7 text-[#4f4670]">
                    {result.blurb} Your special power together: {result.power}!
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => toggleClub(result.id)}
                      className={`rounded-full px-5 py-3 font-extrabold text-white transition ${
                        club.includes(result.id)
                          ? "bg-[#2ec4b6] shadow-[0_3px_0_#1e8f85]"
                          : "bg-[#ff4d8d] shadow-[0_3px_0_#c22c66]"
                      }`}
                    >
                      {club.includes(result.id)
                        ? "✓ In my Adventure Club"
                        : "+ Add to my Adventure Club"}
                    </button>
                    <button
                      type="button"
                      onClick={restartQuiz}
                      className="rounded-full bg-[#f3efff] px-5 py-3 font-extrabold text-[#5b3df5] hover:bg-[#e6dfff]"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              ) : (
                <div key={step} className="kac-slide">
                  <div className="flex items-center justify-between text-sm font-bold text-[#7a6f96]">
                    <span>
                      Question {step + 1} of {questions.length}
                    </span>
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="rounded-full px-3 py-1 hover:bg-[#f3efff]"
                      >
                        ← Back
                      </button>
                    ) : null}
                  </div>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#f3efff]" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-[#ff4d8d] transition-all"
                      style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold text-[#3b2a6b]">
                    {question.prompt}
                  </h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {question.options.map((opt) => {
                      const chosen = answers[step] === opt.pick;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => choose(opt.pick)}
                          aria-pressed={chosen}
                          className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left font-bold transition ${
                            chosen
                              ? "border-[#5b3df5] bg-[#f3efff] text-[#3b2a6b]"
                              : "border-[#eee6d6] bg-[#fffdf7] text-[#3b2a6b] hover:border-[#5b3df5] hover:bg-[#f8f5ff]"
                          }`}
                        >
                          <span className="text-2xl" aria-hidden="true">{opt.emoji}</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Adventure club */}
        <section id="club" className="border-y-4 border-[#ffe066] bg-white py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2ec4b6]">
                  My watchlist
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">
                  Adventure Club
                </h2>
              </div>
              {clubMembers.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setClub([])}
                  className="rounded-full bg-[#f3efff] px-4 py-2 text-sm font-extrabold text-[#5b3df5] hover:bg-[#e6dfff]"
                >
                  Clear my club
                </button>
              ) : null}
            </div>

            <div
              className="mt-6 rounded-[2rem] border-4 border-dashed border-[#bdeee8] bg-[#f2fdfb] p-5 sm:p-8"
              aria-live="polite"
            >
              {clubMembers.length === 0 ? (
                <div className="text-center">
                  <p className="text-4xl" aria-hidden="true">🎒</p>
                  <p className="mt-3 text-lg font-extrabold text-[#3b2a6b]">
                    Your Adventure Club is empty!
                  </p>
                  <p className="mt-1 text-[#4f4670]">
                    Tap “Add to Adventure Club” on any hero above to start your
                    watchlist.
                  </p>
                  <a
                    href="#characters"
                    className="mt-4 inline-block rounded-full bg-[#2ec4b6] px-5 py-2.5 font-extrabold text-white shadow-[0_3px_0_#1e8f85]"
                  >
                    Pick my heroes
                  </a>
                </div>
              ) : (
                <>
                  <p className="text-lg font-extrabold text-[#3b2a6b]">
                    {clubMembers.length === 1
                      ? "1 hero in your club. Great start!"
                      : `${clubMembers.length} heroes in your club.${
                          clubMembers.length >= 4 ? " That's a whole squad! 🎉" : " Keep collecting!"
                        }`}
                  </p>
                  <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {clubMembers.map((c) => (
                      <li
                        key={c.id}
                        className="kac-pop flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm"
                      >
                        <div className={`h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br ${c.bg}`}>
                          <CharacterArt id={c.id} className="h-full w-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold text-[#3b2a6b]">{c.name}</p>
                          <p className="truncate text-xs text-[#7a6f96]">{c.world}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleClub(c.id)}
                          aria-label={`Remove ${c.name} from my Adventure Club`}
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffe9f5] text-sm font-extrabold text-[#c22c66] hover:bg-[#ffd6ec]"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Parents */}
        <section id="parents" className="py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">
              For parents &amp; grown-ups
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: "🛡️",
                  title: "Kid-safe by design",
                  copy: "Gentle stories about kindness, courage, and teamwork, with clear age tags for every hero.",
                },
                {
                  icon: "🔒",
                  title: "Nothing to sign up for",
                  copy: "The quiz and Adventure Club work right in the browser. No accounts, no ads, no personal details.",
                },
                {
                  icon: "📱",
                  title: "Made for tablets & phones",
                  copy: "Big buttons, bright colours, and a layout that fits little hands on any screen.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.6rem] border-2 border-[#f1e9d8] bg-white p-5">
                  <p className="text-3xl" aria-hidden="true">{item.icon}</p>
                  <h3 className="mt-3 text-lg font-extrabold text-[#3b2a6b]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4f4670]">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3b2a6b] py-8 text-center text-sm text-white/80">
        <p className="font-extrabold text-white">Kids&apos; Anime Corner</p>
        <p className="mt-1">
          Concept showcase by StrykeWeb. All characters and worlds are original.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-[#ffe066] px-5 py-2.5 font-extrabold text-[#3b2a6b]"
        >
          ← Back to StrykeWeb
        </Link>
      </footer>
    </div>
  );
}
