import type { Metadata } from "next";
import { MeadowvaleCutsDemo } from "@/components/demos/meadowvale-cuts";

export const metadata: Metadata = {
  title: "Meadowvale Cuts concept demo",
  description:
    "Sample barbershop website showcase by StrykeWeb. Concept demo, not a real business.",
};

export default function MeadowvaleCutsPage() {
  return <MeadowvaleCutsDemo />;
}
