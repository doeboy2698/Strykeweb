import type { Metadata } from "next";
import { KidsAnimeCornerDemo } from "@/components/demos/kids-anime-corner";

export const metadata: Metadata = {
  title: "Kids' Anime Corner concept demo",
  description:
    "Sample kid-friendly anime showcase by StrykeWeb, with original heroes, age and vibe filters, a sidekick quiz, and an Adventure Club watchlist. Concept demo, not a real business.",
};

export default function KidsAnimeCornerPage() {
  return <KidsAnimeCornerDemo />;
}
