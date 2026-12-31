import type { Metadata } from "next";
import { HeartlandSpiceKitchenDemo } from "@/components/demos/heartland-spice-kitchen";

export const metadata: Metadata = {
  title: "Heartland Spice Kitchen concept demo",
  description:
    "Sample restaurant website showcase by StrykeWeb. Concept demo, not a real business.",
};

export default function HeartlandSpiceKitchenPage() {
  return <HeartlandSpiceKitchenDemo />;
}
