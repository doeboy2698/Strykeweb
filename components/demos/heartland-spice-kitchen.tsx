"use client";

import { FormEvent, useMemo, useState } from "react";
import { DemoBanner } from "@/components/demo-banner";

const menu = {
  Plates: [
    {
      name: "Tandoori chicken plate",
      price: "$19",
      detail: "Yogurt-marinated chicken, saffron rice, cucumber raita.",
    },
    {
      name: "Lamb rogan josh",
      price: "$22",
      detail: "Slow-cooked lamb, Kashmiri chili, pickled onion.",
    },
    {
      name: "Paneer tikka bowl",
      price: "$17",
      detail: "Charred paneer, peppers, mint chutney, basmati.",
    },
  ],
  Breads: [
    {
      name: "Butter naan",
      price: "$4",
      detail: "Tandoor-baked, brushed with butter.",
    },
    {
      name: "Garlic naan",
      price: "$5",
      detail: "Roasted garlic and cilantro.",
    },
    {
      name: "Chili cheese naan",
      price: "$6",
      detail: "Green chili, mozzarella, a little heat.",
    },
  ],
  Sides: [
    {
      name: "Samosa chaat",
      price: "$9",
      detail: "Crushed samosa, chickpeas, tamarind, yogurt.",
    },
    {
      name: "Mango lassi",
      price: "$6",
      detail: "Sweet yogurt drink, served cold.",
    },
    {
      name: "Masala fries",
      price: "$7",
      detail: "Crisp fries, chaat masala, lime.",
    },
  ],
} as const;

const hours = [
  ["Monday", "Closed"],
  ["Tuesday – Thursday", "11:30 a.m. – 9:30 p.m."],
  ["Friday – Saturday", "11:30 a.m. – 10:30 p.m."],
  ["Sunday", "12:00 p.m. – 9:00 p.m."],
];

type MenuTab = keyof typeof menu;

export function HeartlandSpiceKitchenDemo() {
  const [tab, setTab] = useState<MenuTab>("Plates");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState("20");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const items = useMemo(() => menu[tab], [tab]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || !date) {
      return;
    }
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#fff7ef] text-[#3b1d16]">
      <DemoBanner name="Heartland Spice Kitchen" kind="restaurant" />
      <header className="border-b border-[#ead7c4] bg-[#fffaf4]">
        <div className="mx-auto flex w-[min(1080px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="font-serif text-2xl">Heartland Spice Kitchen</p>
            <p className="text-xs tracking-[0.16em] text-[#9a4b2f] uppercase">
              Mississauga · Heartland
            </p>
          </div>
          <a
            href="#catering"
            className="rounded-full bg-[#9a4b2f] px-4 py-2 text-sm font-semibold text-white sm:order-3"
          >
            Catering
          </a>
          <nav
            className="flex w-full flex-wrap gap-4 text-sm font-medium sm:order-2 sm:w-auto sm:gap-5"
            aria-label="Heartland Spice Kitchen"
          >
            <a href="#menu">Menu</a>
            <a href="#hours">Hours</a>
            <a href="#visit">Visit</a>
            <a href="#catering">Catering</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="bg-[#5c1f1a] text-[#fff4e8]">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
            <div>
              <p className="text-sm tracking-[0.18em] text-[#f0c36a] uppercase">
                Neighbourhood kitchen
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                Spice-forward plates for weeknights, weekends, and office trays.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#fff4e8]/80">
                A sample Mississauga restaurant site with the menu up front,
                hours that are easy to scan, a map, and a catering form for
                group orders.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#menu"
                  className="rounded-full bg-[#f0c36a] px-5 py-3 text-center font-semibold text-[#5c1f1a]"
                >
                  See menu highlights
                </a>
                <a
                  href="#visit"
                  className="rounded-full border border-white/25 px-5 py-3 text-center font-semibold"
                >
                  Hours & location
                </a>
              </div>
            </div>
            <div className="rounded-[1.6rem] bg-black/20 p-6">
              <p className="text-sm text-[#f0c36a]">Tonight</p>
              <p className="mt-2 font-serif text-3xl">Kitchen open until 9:30</p>
              <p className="mt-3 text-sm leading-6 text-[#fff4e8]/75">
                Dine-in, pickup, and catering trays. Sample phone: (905)
                555-0164.
              </p>
            </div>
          </div>
        </section>
        <section id="menu" className="py-12">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="font-serif text-3xl">Menu highlights</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {(Object.keys(menu) as MenuTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    tab === key
                      ? "bg-[#9a4b2f] text-white"
                      : "bg-white text-[#3b1d16] ring-1 ring-[#ead7c4]"
                  }`}
                  onClick={() => setTab(key)}
                >
                  {key}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-[#ead7c4] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="font-serif text-xl text-[#9a4b2f]">{item.price}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#6b463c]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="hours" className="border-y border-[#ead7c4] bg-white py-12">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl">Hours</h2>
              <ul className="mt-6 space-y-3">
                {hours.map(([label, value]) => (
                  <li
                    key={label}
                    className="flex justify-between border-b border-[#ead7c4] pb-3 text-sm"
                  >
                    <span>{label}</span>
                    <span className="font-medium text-[#9a4b2f]">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="visit">
              <h2 className="font-serif text-3xl">Find us</h2>
              <p className="mt-3 leading-7 text-[#6b463c]">
                Sample location for this concept demo, near Heartland Town
                Centre in Mississauga. Free plaza parking after 5 p.m.
              </p>
              <p className="mt-3 text-sm font-semibold">
                5955 Latimer Drive, Unit 12, Mississauga, ON
              </p>
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ead7c4]">
                <iframe
                  title="Map of Heartland Town Centre, Mississauga"
                  src="https://maps.google.com/maps?q=Heartland%20Town%20Centre%2C%20Mississauga%2C%20ON&z=14&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="catering" className="py-12">
          <div className="mx-auto w-[min(720px,calc(100%-1.5rem))]">
            <h2 className="font-serif text-3xl">Catering inquiry</h2>
            <p className="mt-2 text-[#6b463c]">
              Demo form for office lunches, family events, and weekend trays. It
              shows a confirmation state and does not place a real order.
            </p>
            {sent ? (
              <div className="mt-6 rounded-2xl border border-[#ead7c4] bg-white p-5">
                <p className="text-sm font-semibold text-[#9a4b2f]">Inquiry noted</p>
                <h3 className="mt-2 font-serif text-2xl">
                  Thanks, {name}. We have the catering request for {guests}{" "}
                  guests on {date}.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#6b463c]">
                  A live restaurant site would email the kitchen and follow up
                  at {email}.
                </p>
                <button
                  type="button"
                  className="mt-5 text-sm font-semibold underline"
                  onClick={() => setSent(false)}
                >
                  Send another preview inquiry
                </button>
              </div>
            ) : (
              <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
                <label className="grid gap-1.5 text-sm font-medium">
                  Name
                  <input
                    className="rounded-xl border border-[#ead7c4] bg-white px-3 py-3"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Email
                  <input
                    type="email"
                    className="rounded-xl border border-[#ead7c4] bg-white px-3 py-3"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium">
                    Guest count
                    <input
                      className="rounded-xl border border-[#ead7c4] bg-white px-3 py-3"
                      value={guests}
                      onChange={(event) => setGuests(event.target.value)}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Event date
                    <input
                      type="date"
                      className="rounded-xl border border-[#ead7c4] bg-white px-3 py-3"
                      required
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                    />
                  </label>
                </div>
                <label className="grid gap-1.5 text-sm font-medium">
                  Notes
                  <textarea
                    className="min-h-28 rounded-xl border border-[#ead7c4] bg-white px-3 py-3"
                    placeholder="Vegetarian trays, pickup time, spice level…"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-[#9a4b2f] px-5 py-3 font-semibold text-white"
                >
                  Send catering inquiry
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
