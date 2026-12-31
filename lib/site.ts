export const site = {
  name: "StrykeWeb",
  founder: "Doubra Jeibor",
  email: "Doubrajeibor6@gmail.com",
  phoneDisplay: "(647) 248-9281",
  phoneTel: "+16472489281",
  area: "Mississauga, Brampton, and the GTA",
  tagline: "Fast, mobile-friendly websites for Peel Region small businesses.",
} as const;

export const navLinks = [
  { href: "#work", label: "Sample work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "How it works" },
  { href: "#inquiry", label: "Get a quote" },
] as const;

export const demos = [
  {
    slug: "meadowvale-cuts",
    href: "/work/meadowvale-cuts",
    name: "Meadowvale Cuts",
    kind: "Barbershop",
    location: "Mississauga",
    summary:
      "A neighbourhood barbershop site with a clear service menu, prices, hours, and a booking request a client can finish on their phone.",
  },
  {
    slug: "peel-pro-plumbing",
    href: "/work/peel-pro-plumbing",
    name: "Peel Pro Plumbing & Heating",
    kind: "Trades / HVAC",
    location: "Brampton & Mississauga",
    summary:
      "A 24/7 plumbing and heating contractor site with an emergency call button, service areas, and a quick quote estimator.",
  },
  {
    slug: "heartland-spice-kitchen",
    href: "/work/heartland-spice-kitchen",
    name: "Heartland Spice Kitchen",
    kind: "Restaurant",
    location: "Mississauga",
    summary:
      "A local restaurant site with menu highlights, hours, a Google Maps location block, and a catering inquiry form.",
  },
  {
    slug: "kids-anime-corner",
    href: "/work/kids-anime-corner",
    name: "Kids' Anime Corner",
    kind: "Kids' entertainment",
    location: "Online showcase",
    summary:
      "A bright, kid-safe anime hub with original heroes, age and vibe filters, a Find Your Hero Sidekick quiz, and an Adventure Club watchlist.",
  },
] as const;
