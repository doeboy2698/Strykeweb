import { openai } from "@ai-sdk/openai";
import {
  barbershop,
  barbershopHours,
  barbershopServices,
  formatPrice,
  shopFactsPrompt,
} from "@/lib/barbershop";

export type ChatTurn = {
  role: "user" | "assistant";
  text: string;
};

export type BookingDetails = {
  name: string;
  service: string;
  when: string;
  phone: string;
};

export function liveAiConfigured() {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY ||
      process.env.VERCEL_OIDC_TOKEN ||
      process.env.OPENAI_API_KEY,
  );
}

export function receptionistMode(): "live" | "fallback" {
  return liveAiConfigured() ? "live" : "fallback";
}

export function resolveReceptionistModel() {
  if (process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN) {
    return process.env.AI_GATEWAY_MODEL || "openai/gpt-5.4-mini";
  }
  if (process.env.OPENAI_API_KEY) {
    return openai(process.env.OPENAI_MODEL || "gpt-5.4-mini");
  }
  return null;
}

export function receptionistInstructions() {
  return shopFactsPrompt();
}

const greetings =
  "Hey, I'm the front desk at Fresh Cutz. Ask me about prices, hours, walk-ins, or tap Book a cut and I'll grab a chair for you.";

function normalize(text: string) {
  return text.toLowerCase().replace(/[’']/g, "'");
}

function findService(text: string) {
  const value = normalize(text);
  return (
    barbershopServices.find((service) => value.includes(normalize(service.name))) ||
    barbershopServices.find((service) => {
      if (service.name === "Kids' cut (12 & under)") {
        return /\bkids?\b|\bchild\b/.test(value);
      }
      if (service.name === "Cut + beard") {
        return /\bcut\b.*\bbeard\b|\bbeard\b.*\bcut\b/.test(value);
      }
      if (service.name === "Skin fade") return /\bskin fade\b|\bfade\b/.test(value);
      if (service.name === "Taper fade") return /\btaper\b/.test(value);
      if (service.name === "Line-up") return /\bline[- ]?up\b|\blineup\b/.test(value);
      if (service.name === "Beard trim") return /\bbeard\b/.test(value);
      if (service.name === "Classic cut") return /\bclassic\b|\bhaircut\b/.test(value);
      if (service.name === "Hot towel finish") return /\bhot towel\b|\btowel\b/.test(value);
      return false;
    })
  );
}

function findPhone(text: string) {
  const match = text.match(/(\+?1[\s.-]?)?(\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})/);
  return match ? match[0].trim() : "";
}

function findWhen(text: string) {
  const day = text.match(
    /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,
  );
  const time = text.match(
    /\b(\d{1,2}(?::\d{2})?\s*(?:a\.?m\.?|p\.?m\.?)|\d{1,2}:\d{2})\b/i,
  );
  if (!day && !time) return "";
  const dayLabel = day?.[1]
    ? day[1].charAt(0).toUpperCase() + day[1].slice(1).toLowerCase()
    : "";
  return [dayLabel, time?.[1]].filter(Boolean).join(" ");
}

function findName(text: string) {
  const labeled = text.match(
    /(?:my name is|i'm|i am|name(?:'s| is)?)\s+([A-Za-z][A-Za-z' -]{1,40})/i,
  );
  if (labeled) return labeled[1].trim();
  const trimmed = text.trim();
  if (
    /^[A-Za-z][A-Za-z' -]{1,30}$/.test(trimmed) &&
    trimmed.split(" ").length <= 3 &&
    !findService(trimmed) &&
    !/\b(fade|taper|beard|cut|line|hours?|price|book)\b/i.test(trimmed)
  ) {
    return trimmed;
  }
  return "";
}

function priceList() {
  return barbershopServices
    .map((service) => `${service.name} ${formatPrice(service.price)}`)
    .join(", ");
}

function hoursList() {
  return barbershopHours.map((row) => `${row.day}: ${row.hours}`).join(". ");
}

function collectBooking(history: ChatTurn[]): Partial<BookingDetails> {
  const booking: Partial<BookingDetails> = {};
  for (const turn of history) {
    if (turn.role !== "user") continue;
    const service = findService(turn.text);
    const phone = findPhone(turn.text);
    const when = findWhen(turn.text);
    const name = findName(turn.text);
    if (service) booking.service = service.name;
    else if (/^(a |the )?(classic )?cut$/.test(normalize(turn.text).trim())) {
      booking.service = "Classic cut";
    }
    if (phone) booking.phone = phone;
    if (when) booking.when = when;
    if (name && !phone) booking.name = name;
  }
  return booking;
}

function wantsBooking(text: string) {
  return /\bbook|\bappointment|\bchair|\breserve|\bschedule/.test(normalize(text));
}

export function scriptedReceptionistReply(history: ChatTurn[]): {
  text: string;
  booking?: BookingDetails;
} {
  const last = history.filter((turn) => turn.role === "user").at(-1)?.text ?? "";
  const value = normalize(last);
  const booking = collectBooking(history);
  const inBooking =
    wantsBooking(last) ||
    history.some((turn) => turn.role === "user" && wantsBooking(turn.text)) ||
    Boolean(booking.service || booking.name || booking.phone || booking.when);

  if (!last.trim()) {
    return { text: greetings };
  }

  if (/\bprice|\bhow much|\bmenu|\bcost|\bservices?\b/.test(value) && !inBooking) {
    return {
      text: `Here's the menu in CAD: ${priceList()}. Want me to book one of those?`,
    };
  }

  if (/\bhour|\bopen|\bclose|\btoday\b/.test(value) && !/\bbook/.test(value)) {
    return {
      text: `${hoursList()}. Walk-ins are welcome, and Saturday afternoons fill up.`,
    };
  }

  if (/\bwhere|\blocation|\baddress|\bpark|\bfind you|\bdirections?\b/.test(value)) {
    return {
      text: `We're at ${barbershop.address}, ${barbershop.neighbourhood}. ${barbershop.parking} Call ${barbershop.phoneDisplay} if you get turned around.`,
    };
  }

  if (/\bwalk[- ]?in/.test(value)) {
    return { text: barbershop.walkIns };
  }

  if (inBooking) {
    if (!booking.service) {
      return {
        text: "Happy to book you in. Which service do you want — skin fade, taper, beard trim, kids' cut, or a line-up?",
      };
    }
    if (!booking.name) {
      return { text: `Nice, ${booking.service}. What's the name for the chair?` };
    }
    if (!booking.when) {
      return {
        text: `Got it, ${booking.name}. What day and time work? We're closed Mondays.`,
      };
    }
    if (!booking.phone) {
      return {
        text: "Perfect. What's the best phone number for the confirmation text?",
      };
    }

    const complete: BookingDetails = {
      name: booking.name,
      service: booking.service,
      when: booking.when,
      phone: booking.phone,
    };
    const price = barbershopServices.find((service) => service.name === complete.service);
    return {
      text: `You're set, ${complete.name}. ${complete.service}${
        price ? ` (${formatPrice(price.price)})` : ""
      } on ${complete.when}. I'll text the shop now — this demo only shows the preview, nothing real is sent.`,
      booking: complete,
    };
  }

  if (/\bhi\b|\bhello\b|\bhey\b/.test(value)) {
    return { text: greetings };
  }

  return {
    text: "I can help with prices, hours, location, walk-ins, or booking a cut. What do you need?",
  };
}

export function chunkText(text: string) {
  return text.split(/(\s+)/).filter(Boolean);
}
