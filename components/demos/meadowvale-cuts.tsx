"use client";

import { FormEvent, useMemo, useState } from "react";
import { DemoBanner } from "@/components/demo-banner";

const services = [
  { name: "Classic cut", time: "30 min", price: "$32" },
  { name: "Skin fade", time: "40 min", price: "$38" },
  { name: "Cut + beard lineup", time: "50 min", price: "$48" },
  { name: "Kids cut (12 & under)", time: "25 min", price: "$24" },
  { name: "Hot towel shave", time: "30 min", price: "$35" },
  { name: "Grey blending", time: "45 min", price: "$42" },
];

const hours = [
  ["Monday", "Closed"],
  ["Tuesday – Friday", "10:00 a.m. – 7:00 p.m."],
  ["Saturday", "9:00 a.m. – 6:00 p.m."],
  ["Sunday", "10:00 a.m. – 4:00 p.m."],
];

export function MeadowvaleCutsDemo() {
  const [service, setService] = useState(services[1].name);
  const [day, setDay] = useState("Saturday");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const selected = useMemo(
    () => services.find((item) => item.name === service) ?? services[0],
    [service],
  );

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 10) {
      return;
    }
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#16120e] text-[#f6efe4]">
      <DemoBanner name="Meadowvale Cuts" kind="barbershop" />
      <header className="border-b border-white/10">
        <div className="mx-auto flex w-[min(1040px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="font-serif text-2xl">Meadowvale Cuts</p>
            <p className="text-xs tracking-[0.16em] text-[#d4b483] uppercase">
              Mississauga barbershop
            </p>
          </div>
          <a
            href="#book"
            className="rounded-full bg-[#d4b483] px-4 py-2 text-sm font-semibold text-[#16120e] sm:order-3"
          >
            Book a chair
          </a>
          <nav
            className="flex w-full gap-4 text-sm text-[#f6efe4]/80 sm:order-2 sm:w-auto sm:gap-5"
            aria-label="Meadowvale Cuts"
          >
            <a href="#services">Services</a>
            <a href="#hours">Hours</a>
            <a href="#book">Book</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="mx-auto grid w-[min(1040px,calc(100%-1.5rem))] gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <p className="text-sm tracking-[0.18em] text-[#d4b483] uppercase">
              Walk-ins welcome · Appointments preferred
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Clean fades, sharp lineups, and a chair that runs on time.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#f6efe4]/75">
              A neighbourhood shop near Meadowvale Town Centre. Check the menu,
              see tonight&apos;s hours, and send a booking request from your phone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book"
                className="rounded-full bg-[#d4b483] px-5 py-3 text-center font-semibold text-[#16120e]"
              >
                Request a booking
              </a>
              <a
                href="tel:+19055550148"
                className="rounded-full border border-white/20 px-5 py-3 text-center font-semibold"
              >
                Call (905) 555-0148
              </a>
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-[#221c16] p-6">
            <p className="text-sm text-[#d4b483]">Today at the shop</p>
            <p className="mt-2 font-serif text-3xl">Open until 7:00 p.m.</p>
            <p className="mt-3 text-sm leading-6 text-[#f6efe4]/70">
              Sample address: 1280 Meadowvale Lane, Unit 6, Mississauga. Street
              parking behind the plaza.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-[#d4b483]">Most booked</p>
                <p className="mt-1 font-semibold">Skin fade · $38</p>
              </div>
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-[#d4b483]">Average wait</p>
                <p className="mt-1 font-semibold">Under 15 min</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-y border-white/10 bg-[#1c1712] py-12">
          <div className="mx-auto w-[min(1040px,calc(100%-1.5rem))]">
            <h2 className="font-serif text-3xl">Service menu</h2>
            <p className="mt-2 text-[#f6efe4]/70">
              Prices in CAD. Card and debit accepted.
            </p>
            <ul className="mt-8 divide-y divide-white/10">
              {services.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-[#f6efe4]/60">{item.time}</p>
                  </div>
                  <p className="font-serif text-2xl text-[#d4b483]">{item.price}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="hours" className="py-12">
          <div className="mx-auto grid w-[min(1040px,calc(100%-1.5rem))] gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl">Hours</h2>
              <ul className="mt-6 space-y-3">
                {hours.map(([dayLabel, time]) => (
                  <li
                    key={dayLabel}
                    className="flex justify-between border-b border-white/10 pb-3 text-sm"
                  >
                    <span>{dayLabel}</span>
                    <span className="text-[#d4b483]">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-[#221c16] p-6">
              <h2 className="font-serif text-3xl">Find the shop</h2>
              <p className="mt-3 leading-7 text-[#f6efe4]/75">
                Sample location for this concept demo, a short walk from
                Meadowvale Town Centre in Mississauga. Look for the brass pole
                beside the plaza entrance.
              </p>
              <p className="mt-4 text-sm text-[#d4b483]">
                1280 Meadowvale Lane, Unit 6, Mississauga, ON
              </p>
            </div>
          </div>
        </section>

        <section id="book" className="border-t border-white/10 bg-[#1c1712] py-12">
          <div className="mx-auto w-[min(720px,calc(100%-1.5rem))]">
            <h2 className="font-serif text-3xl">Booking request preview</h2>
            <p className="mt-2 text-[#f6efe4]/70">
              This form is part of the concept demo. It shows the confirmation a
              client would see; it does not reserve a real appointment.
            </p>

            {sent ? (
              <div className="mt-6 rounded-3xl border border-[#d4b483]/40 bg-[#221c16] p-6">
                <p className="text-sm text-[#d4b483]">Request noted</p>
                <h3 className="mt-2 font-serif text-2xl">
                  Thanks, {name}. We have your {selected.name.toLowerCase()} request
                  for {day}.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#f6efe4]/70">
                  In a live shop site, this would notify the barber and confirm by
                  text at {phone}. Sample price: {selected.price}.
                </p>
                <button
                  type="button"
                  className="mt-5 rounded-full border border-white/20 px-4 py-2 text-sm"
                  onClick={() => setSent(false)}
                >
                  Send another preview request
                </button>
              </div>
            ) : (
              <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
                <label className="grid gap-1.5 text-sm">
                  Service
                  <select
                    className="rounded-xl border border-white/15 bg-[#16120e] px-3 py-3"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                  >
                    {services.map((item) => (
                      <option key={item.name}>{item.name}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm">
                  Preferred day
                  <select
                    className="rounded-xl border border-white/15 bg-[#16120e] px-3 py-3"
                    value={day}
                    onChange={(event) => setDay(event.target.value)}
                  >
                    <option>Tuesday</option>
                    <option>Wednesday</option>
                    <option>Thursday</option>
                    <option>Friday</option>
                    <option>Saturday</option>
                    <option>Sunday</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm">
                  Name
                  <input
                    className="rounded-xl border border-white/15 bg-[#16120e] px-3 py-3"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    minLength={2}
                  />
                </label>
                <label className="grid gap-1.5 text-sm">
                  Phone
                  <input
                    className="rounded-xl border border-white/15 bg-[#16120e] px-3 py-3"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-[#d4b483] px-5 py-3 font-semibold text-[#16120e]"
                >
                  Send booking request
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
