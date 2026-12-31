"use client";

import { FormEvent, useMemo, useState } from "react";
import { DemoBanner } from "@/components/demo-banner";

const services = [
  {
    id: "drain",
    name: "Drain cleaning",
    base: [149, 280] as const,
    detail: "Kitchen, bath, or floor drain. Camera inspection if the clog returns.",
  },
  {
    id: "leak",
    name: "Leak repair",
    base: [180, 420] as const,
    detail: "Supply lines, shut-off valves, and visible pipe leaks.",
  },
  {
    id: "heater",
    name: "Water heater",
    base: [220, 1650] as const,
    detail: "No hot water, tank flush, or replacement quote after diagnosis.",
  },
  {
    id: "furnace",
    name: "Furnace / heating",
    base: [129, 390] as const,
    detail: "No heat calls, thermostat issues, and seasonal tune-ups.",
  },
  {
    id: "ac",
    name: "Air conditioning",
    base: [139, 410] as const,
    detail: "Cooling not keeping up, frozen coil, or condensate leak.",
  },
];

const areas = ["Brampton", "Mississauga", "Caledon", "Bolton", "Etobicoke", "Vaughan"];

export function PeelProPlumbingDemo() {
  const [serviceId, setServiceId] = useState("drain");
  const [property, setProperty] = useState("House");
  const [urgency, setUrgency] = useState("Today");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const selected = services.find((item) => item.id === serviceId) ?? services[0];
  const estimate = useMemo(() => {
    let [low, high] = selected.base;
    if (property === "Condo") {
      low += 20;
      high += 40;
    }
    if (property === "Commercial") {
      low += 80;
      high += 180;
    }
    if (urgency === "Emergency now") {
      low += 75;
      high += 120;
    }
    if (urgency === "This week") {
      low -= 10;
    }
    return { low: Math.max(low, 99), high };
  }, [property, selected.base, urgency]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 10) {
      return;
    }
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#102033]">
      <DemoBanner name="Peel Pro Plumbing & Heating" kind="plumbing and HVAC" />
      <div className="bg-[#b42318] text-white">
        <div className="mx-auto flex w-[min(1080px,calc(100%-1.5rem))] flex-col gap-2 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">24/7 emergency service across Peel Region</p>
          <a className="font-bold underline" href="tel:+19055550199">
            Call (905) 555-0199
          </a>
        </div>
      </div>
      <header className="border-b border-[#d5deea] bg-white">
        <div className="mx-auto flex w-[min(1080px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="text-lg font-bold">Peel Pro Plumbing & Heating</p>
            <p className="text-xs tracking-wide text-[#3d4c5f] uppercase">
              Brampton · Mississauga
            </p>
          </div>
          <a
            href="tel:+19055550199"
            className="rounded-full bg-[#0f2744] px-4 py-2 text-sm font-semibold text-white sm:order-3"
          >
            Emergency call
          </a>
          <nav
            className="flex w-full gap-4 text-sm font-medium sm:order-2 sm:w-auto sm:gap-5"
            aria-label="Peel Pro Plumbing"
          >
            <a href="#services">Services</a>
            <a href="#areas">Areas</a>
            <a href="#quote">Quote</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="bg-[#0f2744] text-white">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
            <div>
              <p className="text-sm font-semibold tracking-[0.16em] text-[#f0b429] uppercase">
                Licensed plumbers & HVAC techs
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
                Burst pipe, no heat, or a drain that will not move? We answer.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
                Sample contractor site for Brampton and Mississauga homes and
                small buildings. Call for emergencies, or use the estimator for a
                same-week visit.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+19055550199"
                  className="rounded-full bg-[#f0b429] px-5 py-3 text-center font-bold text-[#0f2744]"
                >
                  Call 24/7: (905) 555-0199
                </a>
                <a
                  href="#quote"
                  className="rounded-full border border-white/25 px-5 py-3 text-center font-semibold"
                >
                  Get a quick quote
                </a>
              </div>
            </div>
            <div className="self-start rounded-3xl bg-white/8 p-6 ring-1 ring-white/10">
              <p className="text-sm text-[#f0b429]">Typical arrival window</p>
              <p className="mt-2 text-3xl font-bold">60–90 minutes</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                <li>• Upfront diagnostic fee explained before work starts</li>
                <li>• Written quote for repairs over $300</li>
                <li>• Evenings and weekends for emergency calls</li>
              </ul>
            </div>
          </div>
        </section>
        <section id="services" className="py-12">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-bold">Services</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {services.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#d5deea] bg-white p-5"
                >
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#3d4c5f]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="areas" className="border-y border-[#d5deea] bg-white py-12">
          <div className="mx-auto w-[min(1080px,calc(100%-1.5rem))]">
            <h2 className="text-3xl font-bold">Service areas</h2>
            <p className="mt-2 text-[#3d4c5f]">
              Sample coverage for this concept demo, centred on Peel Region.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {areas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-[#d5deea] bg-[#f4f7fb] px-4 py-2 text-sm font-medium"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="quote" className="py-12">
          <div className="mx-auto grid w-[min(1080px,calc(100%-1.5rem))] gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#d5deea] bg-white p-6">
              <h2 className="text-3xl font-bold">Quick quote estimator</h2>
              <p className="mt-2 text-sm leading-6 text-[#3d4c5f]">
                Sample ranges in CAD for this demo. A live contractor site would
                confirm the price after a technician sees the job.
              </p>
              <div className="mt-6 grid gap-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Service
                  <select
                    className="rounded-xl border border-[#d5deea] px-3 py-3"
                    value={serviceId}
                    onChange={(event) => setServiceId(event.target.value)}
                  >
                    {services.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Property
                  <select
                    className="rounded-xl border border-[#d5deea] px-3 py-3"
                    value={property}
                    onChange={(event) => setProperty(event.target.value)}
                  >
                    <option>House</option>
                    <option>Condo</option>
                    <option>Commercial</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Urgency
                  <select
                    className="rounded-xl border border-[#d5deea] px-3 py-3"
                    value={urgency}
                    onChange={(event) => setUrgency(event.target.value)}
                  >
                    <option>Emergency now</option>
                    <option>Today</option>
                    <option>This week</option>
                  </select>
                </label>
              </div>
              <div className="mt-6 rounded-2xl bg-[#0f2744] p-5 text-white">
                <p className="text-sm text-[#f0b429]">Estimated range</p>
                <p className="mt-1 text-3xl font-bold">
                  ${estimate.low} – ${estimate.high}
                </p>
                <p className="mt-2 text-sm text-white/75">
                  {selected.name} · {property} · {urgency}
                </p>
              </div>
            </div>
            <div className="rounded-3xl border border-[#d5deea] bg-white p-6">
              <h2 className="text-3xl font-bold">Request a callback</h2>
              {sent ? (
                <div className="mt-6 rounded-2xl bg-[#e8f1fb] p-5">
                  <p className="font-semibold">Thanks, {name}.</p>
                  <p className="mt-2 text-sm leading-6 text-[#3d4c5f]">
                    This concept demo recorded a sample callback request for{" "}
                    {selected.name.toLowerCase()}. A live site would text the
                    dispatcher at {phone}.
                  </p>
                  <button
                    type="button"
                    className="mt-4 text-sm font-semibold underline"
                    onClick={() => setSent(false)}
                  >
                    Send another preview request
                  </button>
                </div>
              ) : (
                <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Name
                    <input
                      className="rounded-xl border border-[#d5deea] px-3 py-3"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Phone
                    <input
                      className="rounded-xl border border-[#d5deea] px-3 py-3"
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-full bg-[#b42318] px-5 py-3 font-semibold text-white"
                  >
                    Request callback
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
