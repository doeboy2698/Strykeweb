import Link from "next/link";
import { FreshCutzReceptionist } from "@/components/demos/fresh-cutz-receptionist";
import {
  barbershop,
  barbershopHours,
  barbershopServices,
  formatPrice,
} from "@/lib/barbershop";

export function FreshCutzBarbershop() {
  return (
    <div className="min-h-screen bg-[#14110e] pb-24 text-[#f4ece1]">
      <div className="border-b border-[#c4a574]/30 bg-[#c4a574] text-[#1a140f]">
        <div className="mx-auto flex w-[min(1040px,calc(100%-1.5rem))] items-center justify-between gap-3 py-2.5 text-sm">
          <p className="font-semibold">Demo site by StrykeWeb</p>
          <Link href="/" className="font-semibold underline underline-offset-2">
            Back to home
          </Link>
        </div>
      </div>

      <header className="border-b border-white/10">
        <div className="mx-auto flex w-[min(1040px,calc(100%-1.5rem))] items-center justify-between gap-3 py-4">
          <div>
            <p className="font-serif text-2xl">{barbershop.name}</p>
            <p className="text-xs tracking-[0.16em] text-[#c4a574] uppercase">
              Brampton barbershop · fictional demo
            </p>
          </div>
          <a
            href="#book"
            className="rounded-full bg-[#c4a574] px-4 py-2 text-sm font-semibold text-[#1a140f]"
          >
            Book a chair
          </a>
        </div>
      </header>

      <main id="main">
        <section className="mx-auto grid w-[min(1040px,calc(100%-1.5rem))] gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
          <div>
            <p className="text-sm tracking-[0.18em] text-[#c4a574] uppercase">
              Walk-ins welcome · Chat to book
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Fades, tapers, and a front desk that answers after hours.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#f4ece1]/75">
              A fictional Brampton shop built to show how an AI receptionist can
              quote a price, share hours, and take a booking request from a
              phone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book"
                className="rounded-full bg-[#c4a574] px-5 py-3 text-center font-semibold text-[#1a140f]"
              >
                See the menu
              </a>
              <a
                href={`tel:${barbershop.phoneTel}`}
                className="rounded-full border border-white/20 px-5 py-3 text-center font-semibold"
              >
                Call {barbershop.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-[#1d1814] p-5">
            <p className="text-sm text-[#c4a574]">Today at the shop</p>
            <p className="mt-2 font-serif text-3xl">Open until 7:00 p.m.</p>
            <p className="mt-3 text-sm leading-6 text-[#f4ece1]/70">
              {barbershop.address}. {barbershop.parking}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-[#c4a574]">Most booked</p>
                <p className="mt-1 font-semibold">Skin fade · $40</p>
              </div>
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-[#c4a574]">Walk-ins</p>
                <p className="mt-1 font-semibold">Welcome</p>
              </div>
            </div>
          </div>
        </section>

        <section id="book" className="border-y border-white/10 bg-[#1a1612] py-10">
          <div className="mx-auto w-[min(1040px,calc(100%-1.5rem))]">
            <h2 className="font-serif text-3xl">Price list</h2>
            <p className="mt-2 text-[#f4ece1]/70">{barbershop.payments}</p>
            <ul className="mt-6 divide-y divide-white/10">
              {barbershopServices.map((service) => (
                <li
                  key={service.name}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-semibold">{service.name}</p>
                    <p className="text-sm text-[#f4ece1]/60">
                      {service.time} · {service.blurb}
                    </p>
                  </div>
                  <p className="font-serif text-2xl text-[#c4a574]">
                    {formatPrice(service.price)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10">
          <div className="mx-auto grid w-[min(1040px,calc(100%-1.5rem))] gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl">Hours</h2>
              <ul className="mt-6 space-y-3">
                {barbershopHours.map((row) => (
                  <li
                    key={row.day}
                    className="flex justify-between border-b border-white/10 pb-3 text-sm"
                  >
                    <span>{row.day}</span>
                    <span className="text-[#c4a574]">{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-[#1d1814] p-5">
              <h2 className="font-serif text-3xl">Find the studio</h2>
              <p className="mt-3 leading-7 text-[#f4ece1]/75">
                Fictional address for this StrykeWeb demo, {barbershop.neighbourhood}.
              </p>
              <p className="mt-4 text-sm text-[#c4a574]">{barbershop.address}</p>
              <p className="mt-3 text-sm leading-6 text-[#f4ece1]/70">
                {barbershop.walkIns} Tap the chat bubble to ask a question or
                book a chair.
              </p>
            </div>
          </div>
        </section>
      </main>

      <FreshCutzReceptionist />
    </div>
  );
}
