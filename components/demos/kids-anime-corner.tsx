"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DemoBanner } from "@/components/demo-banner";
import { HeroArt } from "@/components/demos/kids-anime-art";

const filters = ["All", "Ages 5–7", "Ages 8–10", "Adventure", "Friendship", "Fantasy"] as const;

const heroes = [
  {
    name: "Mochi Spark",
    world: "Starberry Meadow",
    ages: "Ages 5–7",
    tags: ["Friendship", "Fantasy"],
    blurb: "A fluffy fox spirit in a star cape who can turn giggles into tiny glowing stars.",
    power: "Giggle stars",
    gradient: "from-[#ffd6ec] to-[#ffe9f5]",
  },
  {
    name: "Pip the Cloud Hopper",
    world: "Pufftop Village",
    ages: "Ages 5–7",
    tags: ["Friendship", "Adventure"],
    blurb: "A bunny who bounces from cloud to cloud and always saves a hop for a friend.",
    power: "Super bounce",
    gradient: "from-[#d6ecff] to-[#eef7ff]",
  },
  {
    name: "Luma of the Lantern Grove",
    world: "Lantern Grove",
    ages: "Ages 5–7",
    tags: ["Fantasy"],
    blurb: "A gentle lantern fairy whose warm glow helps lost little creatures find their way home.",
    power: "Guiding glow",
    gradient: "from-[#fff1b8] to-[#fff8dd]",
  },
  {
    name: "Captain Pebble",
    world: "Rockpool Kingdom",
    ages: "Ages 5–7",
    tags: ["Adventure"],
    blurb: "A tiny stone knight with a big heart who bravely guards the tide pools and their snails.",
    power: "Brave shield",
    gradient: "from-[#c9f2e3] to-[#e8fbf4]",
  },
  {
    name: "Kira Bolt",
    world: "Gearhaven City",
    ages: "Ages 8–10",
    tags: ["Adventure"],
    blurb: "A young inventor with bright goggles who builds gadgets to fix problems all over Gearhaven.",
    power: "Gadget genius",
    gradient: "from-[#ffe0c2] to-[#fff1e3]",
  },
  {
    name: "Riko Drift",
    world: "Skyline Rails",
    ages: "Ages 8–10",
    tags: ["Adventure", "Friendship"],
    blurb: "A sky courier on a hover board who races across floating rails to deliver secret messages.",
    power: "Sky speed",
    gradient: "from-[#dcd4ff] to-[#f0edff]",
  },
  {
    name: "Nami & Bean",
    world: "Mapmaker Bay",
    ages: "Ages 8–10",
    tags: ["Friendship", "Adventure"],
    blurb: "Best friends who share one magic map and explore hidden islands together, never leaving the other behind.",
    power: "Teamwork compass",
    gradient: "from-[#c8f4f1] to-[#e9fbfa]",
  },
  {
    name: "Ori the Paper Crane",
    world: "Folded Peaks",
    ages: "Ages 8–10",
    tags: ["Fantasy"],
    blurb: "An origami bird mage who folds paper into bridges, boats, and wings to help the mountain villages.",
    power: "Paper magic",
    gradient: "from-[#ffd3d3] to-[#ffeaea]",
  },
];

const questions = [
  {
    prompt: "What sounds like the best Saturday?",
    options: [
      { emoji: "🏕️", label: "Building a blanket fort", hero: "Mochi Spark" },
      { emoji: "🔧", label: "Taking apart a toy to see how it works", hero: "Kira Bolt" },
      { emoji: "🗺️", label: "Exploring somewhere new with a friend", hero: "Nami & Bean" },
      { emoji: "📄", label: "Making paper crafts", hero: "Ori the Paper Crane" },
    ],
  },
  {
    prompt: "A friend is having a hard day. You would…",
    options: [
      { emoji: "😄", label: "Cheer them up with a silly joke", hero: "Mochi Spark" },
      { emoji: "💛", label: "Sit with them and listen", hero: "Luma of the Lantern Grove" },
      { emoji: "🛡️", label: "Stand up for them", hero: "Captain Pebble" },
      { emoji: "🚀", label: "Invite them on a fun adventure", hero: "Riko Drift" },
    ],
  },
  {
    prompt: "Pick a superpower!",
    options: [
      { emoji: "✨", label: "Glowing light", hero: "Luma of the Lantern Grove" },
      { emoji: "💨", label: "Super speed", hero: "Riko Drift" },
      { emoji: "⭐", label: "Magic stars", hero: "Mochi Spark" },
      { emoji: "🐰", label: "Super bounce", hero: "Pip the Cloud Hopper" },
    ],
  },
  {
    prompt: "Where would you love to visit?",
    options: [
      { emoji: "🏰", label: "A castle by the tide pools", hero: "Captain Pebble" },
      { emoji: "🤖", label: "A city full of robots and gears", hero: "Kira Bolt" },
      { emoji: "🏝️", label: "Secret islands on a magic map", hero: "Nami & Bean" },
      { emoji: "📄", label: "Mountains made of folded paper", hero: "Ori the Paper Crane" },
    ],
  },
];

const styles = `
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

function Sparkle({ className, fill, delay }: { className: string; fill: string; delay: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`kac-sparkle pointer-events-none absolute ${className}`} style={{ animationDelay: delay }}>
      <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill={fill} />
    </svg>
  );
}

export function KidsAnimeCornerDemo() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [club, setClub] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const visible = useMemo(() => {
    if (filter === "All") return heroes;
    if (filter.startsWith("Ages")) return heroes.filter((hero) => hero.ages === filter);
    return heroes.filter((hero) => hero.tags.includes(filter));
  }, [filter]);

  const matchName = useMemo(() => {
    const counts = new Map<string, number>();
    for (const name of answers) counts.set(name, (counts.get(name) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Mochi Spark";
  }, [answers]);
  const match = heroes.find((hero) => hero.name === matchName) ?? heroes[0];

  function toggleClub(name: string) {
    setClub((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  }

  function choose(hero: string) {
    const next = [...answers, hero];
    setAnswers(next);
    if (step >= questions.length - 1) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  }

  return (
    <div className="min-h-screen bg-[#fff9ec] text-[#2a2140]">
      <style>{styles}</style>
      <DemoBanner name="Kids' Anime Corner" kind="kids' entertainment" />
      <header className="sticky top-0 z-30 border-b-4 border-[#ffe066] bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-[min(1080px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-3 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#ff4d8d] text-xl shadow-[0_3px_0_#c22c66]" aria-hidden="true">★</span>
            <span>
              <span className="block text-lg font-extrabold leading-tight text-[#5b3df5]">Kids&apos; Anime Corner</span>
              <span className="block text-[0.7rem] font-semibold text-[#7a6f96]">Fun, friendly stories for little heroes</span>
            </span>
          </a>
          <nav className="flex flex-wrap gap-1 text-sm font-bold sm:gap-2" aria-label="Kids' Anime Corner">
            <a className="rounded-full px-3 py-2 hover:bg-[#ffe9f5]" href="#characters">Characters</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#e6efff]" href="#quiz">Sidekick quiz</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#e8fbf4]" href="#club">Adventure Club</a>
            <a className="rounded-full px-3 py-2 hover:bg-[#fff8dd]" href="#parents">For parents</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section id="top" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#ffd6ec] blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-[#d6ecff] blur-2xl" aria-hidden="true" />
          <Sparkle className="left-[4%] top-[8%] h-6 w-6" fill="#ff4d8d" delay="0s" />
          <Sparkle className="left-[46%] top-[6%] h-4 w-4" fill="#ffb703" delay="0.6s" />
          <Sparkle className="right-[6%] top-[12%] h-7 w-7" fill="#5b3df5" delay="1.1s" />
          <Sparkle className="right-[44%] bottom-[10%] h-5 w-5" fill="#2ec4b6" delay="1.6s" />
          <Sparkle className="left-[8%] bottom-[8%] h-4 w-4" fill="#ffb703" delay="0.9s" />
          <div className="relative mx-auto grid w-[min(1080px,calc(100%-1.5rem))] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <div>
              <p className="inline-flex rounded-full bg-[#ffe066] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#6b4e00]">Kid-safe · Ages 5–10</p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-[#3b2a6b] sm:text-5xl lg:text-6xl">
                Meet your new <span className="text-[#ff4d8d]">anime hero</span> friends!
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#4f4670]">
                Welcome to the Kids&apos; Anime Corner, a bright hub of original, kid-friendly anime-style heroes and worlds. Pick a vibe, take the sidekick quiz, and build your very own Adventure Club.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#characters" className="rounded-full bg-[#5b3df5] px-6 py-3 text-center font-extrabold text-white shadow-[0_4px_0_#3b25b8] transition hover:translate-y-0.5">Explore characters</a>
                <a href="#quiz" className="rounded-full bg-white px-6 py-3 text-center font-extrabold text-[#5b3df5] shadow-[0_4px_0_#d9d2ff] ring-2 ring-[#d9d2ff] transition hover:translate-y-0.5">Find your sidekick</a>
              </div>
            </div>
            <div className="relative mx-auto grid w-full max-w-md grid-cols-3 gap-3">
              {[
                ["Mochi Spark", "from-[#ffd6ec] to-[#ffe9f5]", "0s", false],
                ["Pip the Cloud Hopper", "from-[#d6ecff] to-[#eef7ff]", "0.45s", true],
                ["Kira Bolt", "from-[#ffe0c2] to-[#fff1e3]", "0.9s", false],
                ["Luma of the Lantern Grove", "from-[#fff1b8] to-[#fff8dd]", "1.35s", true],
                ["Nami & Bean", "from-[#c8f4f1] to-[#e9fbfa]", "1.8s", false],
                ["Ori the Paper Crane", "from-[#ffd3d3] to-[#ffeaea]", "2.25s", true],
              ].map(([name, gradient, delay, offset]) => (
                <div key={String(name)} className={offset ? "translate-y-3" : ""}>
                  <div className={`kac-float rounded-[1.6rem] bg-gradient-to-br ${gradient} p-2 shadow-md`} style={{ animationDelay: String(delay) }}>
                    <HeroArt name={String(name)} className="h-auto w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="characters" className="border-y-4 border-[#ffe066] bg-white py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">Heroes & worlds</h2>
            <p className="mt-2 max-w-2xl text-[#4f4670]">Tap a filter to find shows that fit your age or your mood, then add your favourites to the Adventure Club.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter characters by age or vibe">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                    filter === item
                      ? "bg-[#ff4d8d] text-white shadow-[0_3px_0_#c22c66]"
                      : "bg-[#f3efff] text-[#5b3df5] hover:bg-[#e6dfff]"
                  }`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm font-semibold text-[#7a6f96]" aria-live="polite">
              Showing {visible.length} of {heroes.length} heroes
              {filter !== "All" ? ` for “${filter}”` : ""}
            </p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((hero, index) => {
                const inClub = club.includes(hero.name);
                return (
                  <li key={hero.name} className="kac-card kac-pop flex flex-col rounded-[1.8rem] border-2 border-[#f1e9d8] bg-[#fffdf7] p-4 shadow-sm" style={{ animationDelay: `${index * 60}ms` }}>
                    <div className={`rounded-[1.4rem] bg-gradient-to-br ${hero.gradient} p-3 [perspective:600px]`}>
                      <HeroArt name={hero.name} className="kac-art mx-auto h-auto w-full max-w-[150px]" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#3b2a6b]">{hero.name}</h3>
                    <p className="text-sm font-semibold text-[#ff4d8d]">{hero.world}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#ffe066] px-2.5 py-0.5 text-xs font-bold text-[#6b4e00]">{hero.ages}</span>
                      {hero.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-[#e6efff] px-2.5 py-0.5 text-xs font-bold text-[#2b5fb3]">{tag}</span>
                      ))}
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-6 text-[#4f4670]">{hero.blurb}</p>
                    <p className="mt-2 text-xs font-bold text-[#7a6f96]">Special power: <span className="text-[#5b3df5]">{hero.power}</span></p>
                    <button
                      type="button"
                      aria-pressed={inClub}
                      className={`mt-4 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${
                        inClub ? "bg-[#2ec4b6] text-white shadow-[0_3px_0_#1e8f85]" : "bg-[#5b3df5] text-white shadow-[0_3px_0_#3b25b8]"
                      }`}
                      onClick={() => toggleClub(hero.name)}
                    >
                      {inClub ? "✓ In my Adventure Club" : "+ Add to Adventure Club"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="quiz" className="bg-gradient-to-b from-[#f3efff] to-[#fff9ec] py-12 sm:py-16">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d8d]">Quick quiz</p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">Find Your Hero Sidekick</h2>
              <p className="mt-3 leading-7 text-[#4f4670]">Answer 4 fun questions and we&apos;ll match you with the hero who fits you best. There are no wrong answers!</p>
            </div>
            <div className="rounded-[2rem] border-4 border-white bg-white p-5 shadow-lg sm:p-8">
              {done ? (
                <div className="relative text-center">
                  <Sparkle className="left-[18%] top-[18%] h-6 w-6" fill="#ff4d8d" delay="0s" />
                  <Sparkle className="right-[18%] top-[14%] h-7 w-7" fill="#5b3df5" delay="0.4s" />
                  <Sparkle className="left-[24%] top-[40%] h-4 w-4" fill="#ffb703" delay="0.8s" />
                  <Sparkle className="right-[22%] top-[42%] h-5 w-5" fill="#2ec4b6" delay="1.1s" />
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#ff4d8d]">Your hero sidekick is…</p>
                  <div className="kac-reveal mx-auto mt-4 w-40">
                    <HeroArt name={match.name} className="kac-float h-auto w-full" />
                  </div>
                  <p className="kac-pop mt-4 text-3xl font-extrabold text-[#5b3df5]">{match.name}</p>
                  <p className="mx-auto mt-3 max-w-md leading-7 text-[#4f4670]">
                    {match.blurb} Your special power together: {match.power}.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button type="button" className="rounded-full bg-[#5b3df5] px-5 py-2.5 font-extrabold text-white" onClick={() => toggleClub(match.name)}>
                      + Add to my Adventure Club
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-[#f3efff] px-5 py-2.5 font-extrabold text-[#5b3df5]"
                      onClick={() => {
                        setDone(false);
                        setStep(0);
                        setAnswers([]);
                      }}
                    >
                      Try again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="kac-slide">
                  <div className="flex items-center justify-between text-sm font-bold text-[#7a6f96]">
                    <span>Question {step + 1} of {questions.length}</span>
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setStep(step - 1);
                          setAnswers(answers.slice(0, -1));
                        }}
                      >
                        ← Back
                      </button>
                    ) : null}
                  </div>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#f3efff]" aria-hidden="true">
                    <div className="h-full rounded-full bg-[#ff4d8d] transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold text-[#3b2a6b]">{questions[step].prompt}</h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {questions[step].options.map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        aria-pressed="false"
                        className="flex items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left font-bold transition border-[#eee6d6] bg-[#fffdf7] text-[#3b2a6b] hover:border-[#5b3df5] hover:bg-[#f8f5ff]"
                        onClick={() => choose(option.hero)}
                      >
                        <span className="text-2xl" aria-hidden="true">{option.emoji}</span>
                        <span>{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="club" className="border-y-4 border-[#ffe066] bg-white py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2ec4b6]">My watchlist</p>
                <h2 className="mt-2 text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">Adventure Club</h2>
              </div>
              {club.length > 0 ? (
                <button type="button" className="text-sm font-bold text-[#5b3df5]" onClick={() => setClub([])}>
                  Clear my club
                </button>
              ) : null}
            </div>
            <div className="mt-6 rounded-[2rem] border-4 border-dashed border-[#bdeee8] bg-[#f2fdfb] p-5 sm:p-8" aria-live="polite">
              {club.length === 0 ? (
                <div className="text-center">
                  <p className="text-4xl" aria-hidden="true">🎒</p>
                  <p className="mt-3 text-lg font-extrabold text-[#3b2a6b]">Your Adventure Club is empty!</p>
                  <p className="mt-1 text-[#4f4670]">Tap “Add to Adventure Club” on any hero above to start your watchlist.</p>
                  <a href="#characters" className="mt-4 inline-block rounded-full bg-[#2ec4b6] px-5 py-2.5 font-extrabold text-white shadow-[0_3px_0_#1e8f85]">Pick my heroes</a>
                </div>
              ) : (
                <div>
                  <p className="text-lg font-extrabold text-[#3b2a6b]">
                    {club.length === 1
                      ? "1 hero in your club. Great start!"
                      : `${club.length} heroes in your club.${club.length >= 4 ? " That's a whole squad! 🎉" : " Keep collecting!"}`}
                  </p>
                  <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {club.map((name) => {
                      const hero = heroes.find((item) => item.name === name);
                      if (!hero) return null;
                      return (
                        <li key={name} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                          <HeroArt name={name} className="h-full w-full max-w-[56px]" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-extrabold text-[#3b2a6b]">{hero.name}</p>
                            <p className="truncate text-xs text-[#7a6f96]">{hero.world}</p>
                          </div>
                          <button type="button" className="text-sm font-bold text-[#ff4d8d]" aria-label={`Remove ${hero.name} from my Adventure Club`} onClick={() => toggleClub(name)}>
                            ×
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="parents" className="py-12 sm:py-16">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-extrabold text-[#3b2a6b] sm:text-4xl">For parents & grown-ups</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.6rem] border-2 border-[#f1e9d8] bg-white p-5">
                <p className="text-3xl" aria-hidden="true">🛡️</p>
                <h3 className="mt-3 text-lg font-extrabold text-[#3b2a6b]">Kid-safe by design</h3>
                <p className="mt-2 text-sm leading-6 text-[#4f4670]">Gentle stories about kindness, courage, and teamwork, with clear age tags for every hero.</p>
              </div>
              <div className="rounded-[1.6rem] border-2 border-[#f1e9d8] bg-white p-5">
                <p className="text-3xl" aria-hidden="true">🔒</p>
                <h3 className="mt-3 text-lg font-extrabold text-[#3b2a6b]">Nothing to sign up for</h3>
                <p className="mt-2 text-sm leading-6 text-[#4f4670]">The quiz and Adventure Club work right in the browser. No accounts, no ads, no personal details.</p>
              </div>
              <div className="rounded-[1.6rem] border-2 border-[#f1e9d8] bg-white p-5">
                <p className="text-3xl" aria-hidden="true">📱</p>
                <h3 className="mt-3 text-lg font-extrabold text-[#3b2a6b]">Made for tablets & phones</h3>
                <p className="mt-2 text-sm leading-6 text-[#4f4670]">Big buttons, bright colours, and a layout that fits little hands on any screen.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-[#3b2a6b] py-8 text-center text-sm text-white/80">
        <p className="font-extrabold text-white">Kids&apos; Anime Corner</p>
        <p className="mt-1">Concept showcase by StrykeWeb. All characters and worlds are original.</p>
        <Link className="mt-4 inline-block rounded-full bg-[#ffe066] px-5 py-2.5 font-extrabold text-[#3b2a6b]" href="/">← Back to StrykeWeb</Link>
      </footer>
    </div>
  );
}
