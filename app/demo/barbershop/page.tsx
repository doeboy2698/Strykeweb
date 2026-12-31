import type { Metadata } from "next";
import { FreshCutzBarbershop } from "@/components/demos/fresh-cutz-barbershop";

export const metadata: Metadata = {
  title: "Fresh Cutz Barber Studio demo",
  description:
    "Fictional Brampton barbershop demo by StrykeWeb, with an AI receptionist chat for prices, hours, and booking requests.",
};

export default function BarbershopDemoPage() {
  return <FreshCutzBarbershop />;
}
