import type { Metadata } from "next";
import { KidsAnimeCornerDemo } from "@/components/demos/kids-anime-corner";

export const metadata: Metadata = {
  title: "Kids' Anime Corner concept demo",
  description:
    "Sample kids' entertainment website showcase by StrykeWeb. Concept demo, not a real business.",
};

export default function KidsAnimeCornerPage() {
  return <KidsAnimeCornerDemo />;
}
