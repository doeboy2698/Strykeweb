import type { Metadata } from "next";
import { PeelProPlumbingDemo } from "@/components/demos/peel-pro-plumbing";

export const metadata: Metadata = {
  title: "Peel Pro Plumbing & Heating concept demo",
  description:
    "Sample plumbing and HVAC website showcase by StrykeWeb. Concept demo, not a real business.",
};

export default function PeelProPlumbingPage() {
  return <PeelProPlumbingDemo />;
}
