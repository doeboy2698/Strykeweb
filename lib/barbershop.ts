export const barbershop = {
  name: "Fresh Cutz Barber Studio",
  shortName: "Fresh Cutz",
  city: "Brampton, ON",
  address: "2140 Sample Street, Unit 4, Brampton, ON L6X 0A1",
  neighbourhood: "near downtown Brampton, a short walk from the GO station",
  phoneDisplay: "(905) 555-0186",
  phoneTel: "+19055550186",
  walkIns: "Walk-ins are welcome. Saturday afternoons get busy, so booking ahead is smarter.",
  payments: "Cash, debit, and credit. Prices are in CAD.",
  parking: "Free plaza parking behind the studio.",
} as const;

export const barbershopServices = [
  { name: "Skin fade", time: "40 min", price: 40, blurb: "Tight blend, sharp finish." },
  { name: "Taper fade", time: "35 min", price: 38, blurb: "Clean taper with a natural blend." },
  { name: "Classic cut", time: "30 min", price: 32, blurb: "Scissor or clipper cut, styled to leave." },
  { name: "Line-up", time: "15 min", price: 18, blurb: "Hairline, temples, and neck cleaned up." },
  { name: "Beard trim", time: "20 min", price: 22, blurb: "Shape, line, and tidy." },
  { name: "Cut + beard", time: "55 min", price: 55, blurb: "Any cut plus a beard trim." },
  { name: "Kids' cut (12 & under)", time: "25 min", price: 25, blurb: "Patient cuts for younger clients." },
  { name: "Hot towel finish", time: "10 min", price: 12, blurb: "Add-on after a cut or beard trim." },
] as const;

export const barbershopHours = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday – Friday", hours: "10:00 a.m. – 7:00 p.m." },
  { day: "Saturday", hours: "9:00 a.m. – 6:00 p.m." },
  { day: "Sunday", hours: "10:00 a.m. – 4:00 p.m." },
] as const;

export function formatPrice(amount: number) {
  return `$${amount}`;
}

export function shopFactsPrompt() {
  const services = barbershopServices
    .map(
      (service) =>
        `- ${service.name}: ${formatPrice(service.price)} CAD, ${service.time}. ${service.blurb}`,
    )
    .join("\n");
  const hours = barbershopHours
    .map((row) => `- ${row.day}: ${row.hours}`)
    .join("\n");

  return `You are the front-desk receptionist for ${barbershop.name}, a FICTIONAL barbershop demo in ${barbershop.city}.
This is a StrykeWeb sales demo. Never claim the shop is real. Never invent prices, hours, or policies.

Shop facts:
- Name: ${barbershop.name}
- Address: ${barbershop.address}
- Area: ${barbershop.neighbourhood}
- Phone: ${barbershop.phoneDisplay}
- Parking: ${barbershop.parking}
- Payments: ${barbershop.payments}
- Walk-ins: ${barbershop.walkIns}

Hours:
${hours}

Services:
${services}

Tone: friendly, short, human. Two to four sentences unless listing the menu.
Answer questions about prices, hours, location, walk-ins, and services using only the facts above.

Booking flow:
- Collect name, service, preferred day/time, and phone number.
- Ask for one missing detail at a time if needed.
- When you have all four, confirm with a short summary.
- After a complete booking, tell them the owner gets a text. This demo does not send a real text or reserve a real chair.
- Do not ask for email, payment, or extra personal details.

If asked something outside the shop, say you can help with cuts, prices, hours, location, walk-ins, or booking.`;
}
