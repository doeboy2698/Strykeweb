import type { ReactNode } from "react";
export function HeroArt({ name, className }: { name: string; className?: string }) {
  const art = heroes[name];
  if (!art) return null;
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={name} className={className}>
      {art}
    </svg>
  );
}

const heroes: Record<string, ReactNode> = {
  "Mochi Spark": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><path d="M60 78 L34 112 L86 112 Z" fill="#7b5cff" /><path d="M52 96 l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#ffe066" /><path d="M70 92 l1.5 3 3 .8-3 .8-1.5 3-1.5-3-3-.8 3-.8z" fill="#ffe066" /><path d="M32 44 L26 12 L52 30 Z" fill="#ff9f43" /><path d="M88 44 L94 12 L68 30 Z" fill="#ff9f43" /><path d="M33 38 L30 20 L46 31 Z" fill="#ffe3d1" /><path d="M87 38 L90 20 L74 31 Z" fill="#ffe3d1" /><ellipse cx="60" cy="60" rx="34" ry="30" fill="#ffb067" /><path d="M30 66 Q60 92 90 66 Q80 88 60 88 Q40 88 30 66Z" fill="#fff4e6" /><ellipse cx="44" cy="62" rx="6.5" ry="8" fill="#2a2140" /><ellipse cx="76" cy="62" rx="6.5" ry="8" fill="#2a2140" /><circle cx="46" cy="59" r="2.4" fill="white" /><circle cx="78" cy="59" r="2.4" fill="white" /><circle cx="36" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><circle cx="84" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><path d="M54 72 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" /><ellipse cx="60" cy="70" rx="3.5" ry="2.5" fill="#2a2140" />
    </>
  ),
  "Pip the Cloud Hopper": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><ellipse cx="44" cy="24" rx="9" ry="20" fill="#f4f7ff" stroke="#c9d4f5" strokeWidth="2" /><ellipse cx="76" cy="24" rx="9" ry="20" fill="#f4f7ff" stroke="#c9d4f5" strokeWidth="2" /><ellipse cx="44" cy="26" rx="4" ry="13" fill="#ffc2d6" /><ellipse cx="76" cy="26" rx="4" ry="13" fill="#ffc2d6" /><path d="M22 98 q10-14 22-6 q6-14 20-8 q10-10 22-2 q14-4 14 10 q0 8-10 8 H30 q-10 0-8-2z" fill="#e6efff" /><circle cx="60" cy="64" r="32" fill="#f7f9ff" stroke="#c9d4f5" strokeWidth="2" /><ellipse cx="44" cy="62" rx="6.5" ry="8" fill="#2a2140" /><ellipse cx="76" cy="62" rx="6.5" ry="8" fill="#2a2140" /><circle cx="46" cy="59" r="2.4" fill="white" /><circle cx="78" cy="59" r="2.4" fill="white" /><circle cx="36" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><circle cx="84" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><path d="M54 72 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" /><ellipse cx="60" cy="70" rx="3" ry="2.2" fill="#ff8fab" />
    </>
  ),
  "Kira Bolt": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><path d="M36 86 L84 86 L92 112 L28 112 Z" fill="#3a86ff" /><rect x="52" y="90" width="16" height="22" fill="#ffbe0b" /><circle cx="60" cy="60" r="30" fill="#c98b5a" /><path d="M30 56 Q30 26 60 26 Q90 26 90 56 L84 50 Q78 36 66 40 Q58 30 44 40 Q36 44 36 56Z" fill="#3d2b1f" /><rect x="32" y="50" width="56" height="14" rx="7" fill="#6c5ce7" /><circle cx="46" cy="57" r="8" fill="#a0e7ff" stroke="#2a2140" strokeWidth="2" /><circle cx="74" cy="57" r="8" fill="#a0e7ff" stroke="#2a2140" strokeWidth="2" /><circle cx="44" cy="55" r="2.5" fill="white" /><circle cx="72" cy="55" r="2.5" fill="white" /><circle cx="38" cy="74" r="4" fill="#ff8fab" opacity="0.7" /><circle cx="82" cy="74" r="4" fill="#ff8fab" opacity="0.7" /><path d="M54 76 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
  "Luma of the Lantern Grove": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><ellipse cx="34" cy="64" rx="18" ry="26" fill="#b8f0ff" opacity="0.85" transform="rotate(-25 34 64)" /><ellipse cx="86" cy="64" rx="18" ry="26" fill="#b8f0ff" opacity="0.85" transform="rotate(25 86 64)" /><path d="M40 88 L80 88 L74 112 L46 112 Z" fill="#ffd166" /><circle cx="60" cy="60" r="28" fill="#ffe8a3" /><path d="M32 54 Q40 28 60 30 Q80 28 88 54 Q74 44 60 46 Q46 44 32 54Z" fill="#7a4b2a" /><path d="M60 20 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffb703" /><ellipse cx="44" cy="62" rx="6.5" ry="8" fill="#2a2140" /><ellipse cx="76" cy="62" rx="6.5" ry="8" fill="#2a2140" /><circle cx="46" cy="59" r="2.4" fill="white" /><circle cx="78" cy="59" r="2.4" fill="white" /><circle cx="36" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><circle cx="84" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><path d="M54 72 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
  "Nami & Bean": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><circle cx="42" cy="58" r="25" fill="#8d5524" /><circle cx="80" cy="62" r="22" fill="#ffd9b3" /><path d="M17 54 Q20 28 42 30 Q64 28 67 54 Q54 40 42 42 Q30 40 17 54Z" fill="#1f1a2e" /><circle cx="42" cy="26" r="7" fill="#1f1a2e" /><path d="M58 56 Q62 36 80 38 Q100 38 102 58 Q90 48 80 50 Q68 48 58 56Z" fill="#e07a2f" /><ellipse cx="36" cy="60" rx="4.5" ry="6" fill="#2a2140" /><ellipse cx="50" cy="60" rx="4.5" ry="6" fill="#2a2140" /><circle cx="37.5" cy="58" r="1.8" fill="white" /><circle cx="51.5" cy="58" r="1.8" fill="white" /><ellipse cx="74" cy="64" rx="4" ry="5.5" fill="#2a2140" /><ellipse cx="87" cy="64" rx="4" ry="5.5" fill="#2a2140" /><circle cx="75.5" cy="62" r="1.6" fill="white" /><circle cx="88.5" cy="62" r="1.6" fill="white" /><path d="M37 70 q5 5 10 0" stroke="#2a2140" strokeWidth="2.2" strokeLinecap="round" fill="none" /><path d="M75 73 q5 5 10 0" stroke="#2a2140" strokeWidth="2.2" strokeLinecap="round" fill="none" /><path d="M34 86 L88 86 L96 112 L26 112 Z" fill="#fff3c4" stroke="#d9a441" strokeWidth="2" /><path d="M36 104 Q50 92 60 100 Q72 108 84 94" stroke="#d64550" strokeWidth="2.5" strokeDasharray="4 3" fill="none" /><path d="M84 90 l0 8 M80 94 l8 0" stroke="#2a2140" strokeWidth="1.5" />
    </>
  ),
  "Ori the Paper Crane": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><path d="M60 70 L8 50 L34 84 Z" fill="#ff8fa3" /><path d="M60 70 L112 50 L86 84 Z" fill="#ff8fa3" /><path d="M60 70 L8 50 L44 66 Z" fill="#ffb3c1" /><path d="M60 70 L112 50 L76 66 Z" fill="#ffb3c1" /><path d="M60 40 L44 80 L60 104 L76 80 Z" fill="#ff6b81" /><path d="M60 40 L52 22 L66 30 Z" fill="#ff6b81" /><path d="M52 22 L44 24 L52 27Z" fill="#ffb703" /><circle cx="56" cy="34" r="2.6" fill="#2a2140" /><path d="M60 56 L52 80 L68 80 Z" fill="#ffd6de" /><path d="M40 96 l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#7b5cff" /><path d="M82 94 l1.6 3.2 3.2 .8-3.2 .8-1.6 3.2-1.6-3.2-3.2-.8 3.2-.8z" fill="#7b5cff" />
    </>
  ),
  "Captain Pebble": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><path d="M26 84 Q60 72 94 84 L90 112 L30 112 Z" fill="#d64550" /><path d="M60 70 L94 82 L90 108 L60 116 L30 108 L26 82 Z" fill="#4cc9a4" stroke="#2a2140" strokeWidth="2.5" /><path d="M60 82 l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe066" /><ellipse cx="60" cy="54" rx="32" ry="28" fill="#9aa5b1" /><ellipse cx="50" cy="42" rx="10" ry="6" fill="#b8c2cc" opacity="0.8" /><path d="M30 40 Q60 10 90 40 L92 46 L28 46 Z" fill="#f4a261" /><rect x="26" y="42" width="68" height="7" rx="3" fill="#e76f51" /><ellipse cx="44" cy="60" rx="6.5" ry="8" fill="#2a2140" /><ellipse cx="76" cy="60" rx="6.5" ry="8" fill="#2a2140" /><circle cx="46" cy="57" r="2.4" fill="white" /><circle cx="78" cy="57" r="2.4" fill="white" /><circle cx="36" cy="70" r="4.5" fill="#ff8fab" opacity="0.7" /><circle cx="84" cy="70" r="4.5" fill="#ff8fab" opacity="0.7" /><path d="M54 70 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
  "Riko Drift": (
    <>
      <circle cx="60" cy="60" r="56" fill="white" opacity="0.55" /><rect x="22" y="100" width="76" height="9" rx="4.5" fill="#ff4d8d" /><circle cx="36" cy="112" r="4" fill="#2a2140" /><circle cx="84" cy="112" r="4" fill="#2a2140" /><path d="M40 84 L80 84 L86 102 L34 102 Z" fill="#2ec4b6" /><circle cx="60" cy="58" r="29" fill="#f1c9a5" /><path d="M31 52 Q34 24 62 24 Q92 26 89 54 L80 40 L72 50 L64 36 L54 48 L46 38 L40 54Z" fill="#5b3df5" /><path d="M30 50 L90 50" stroke="#ffe066" strokeWidth="5" strokeLinecap="round" /><ellipse cx="44" cy="62" rx="6.5" ry="8" fill="#2a2140" /><ellipse cx="76" cy="62" rx="6.5" ry="8" fill="#2a2140" /><circle cx="46" cy="59" r="2.4" fill="white" /><circle cx="78" cy="59" r="2.4" fill="white" /><circle cx="36" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><circle cx="84" cy="72" r="4.5" fill="#ff8fab" opacity="0.7" /><path d="M54 72 q6 6 12 0" stroke="#2a2140" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
};
