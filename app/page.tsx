import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { demos, site } from "@/lib/site";

const audiences = [
  {
    title: "Trades",
    copy: "Plumbers, HVAC techs, and contractors who need a site that puts the phone number first and loads on a job-site connection.",
  },
  {
    title: "Barbershops & salons",
    copy: "Hours, prices, and a booking request that works on a phone between clients — not a PDF menu buried in Instagram.",
  },
  {
    title: "Clinics",
    copy: "Calm, readable pages for physio, dental, and wellness practices, with services, location, and a simple contact path.",
  },
  {
    title: "Local restaurants",
    copy: "Menu highlights, hours, a map, and a catering inquiry so nearby customers can decide before they leave the house.",
  },
];

const previewCards = [
  {
    href: "/work/meadowvale-cuts",
    wrap: "overflow-hidden rounded-2xl bg-[#1c1712] p-4 text-[#f4ead8]",
    kicker: "text-[0.65rem] tracking-[0.16em] uppercase text-[#d4b483]",
    kickerText: "Meadowvale · Mississauga",
    title: "Cuts, fades, beard work.",
    meta: "Walk-ins welcome · Book a chair",
    metaClass: "mt-3 text-xs text-[#f4ead8]/70",
  },
  {
    href: "/work/peel-pro-plumbing",
    wrap: "overflow-hidden rounded-2xl bg-[#0f2744] p-4 text-white",
    kicker: "text-[0.65rem] tracking-[0.16em] uppercase text-[#f0b429]",
    kickerText: "24/7 emergency",
    title: "Plumbing & heating, today.",
    meta: "Brampton · Mississauga · Peel",
    metaClass: "mt-3 text-xs text-white/70",
  },
  {
    href: "/work/heartland-spice-kitchen",
    wrap: "overflow-hidden rounded-2xl bg-[#5c1f1a] p-4 text-[#fff4e8]",
    kicker: "text-[0.65rem] tracking-[0.16em] uppercase text-[#f0c36a]",
    kickerText: "Heartland · Mississauga",
    title: "Spice-forward plates, made tonight.",
    meta: "Menu · Hours · Catering",
    metaClass: "mt-3 text-xs text-[#fff4e8]/70",
  },
  {
    href: "/work/kids-anime-corner",
    wrap: "overflow-hidden rounded-2xl bg-gradient-to-br from-[#5b3df5] via-[#ff4d8d] to-[#ffb703] p-4 text-white",
    kicker: "text-[0.65rem] tracking-[0.16em] uppercase text-[#fff3b0]",
    kickerText: "Kid-safe · Ages 5–10",
    title: "Kids' Anime Corner ★",
    meta: "Heroes · Sidekick quiz · Adventure Club",
    metaClass: "mt-3 text-xs text-white/80",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-line">
          <div className="container-nl grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
            <div>
              <p className="section-kicker">Mississauga · Brampton · Peel Region</p>
              <h1 className="mt-4 max-w-xl font-serif text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-[3.4rem]">
                Fast, mobile-friendly websites for Mississauga and Brampton small
                businesses.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
                StrykeWeb builds clear, trustworthy sites for trades, barbershops,
                salons, clinics, and local restaurants. Your customers should be
                able to find your hours, services, and phone number in a few
                seconds — on the phone already in their hand.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="btn btn-primary" href="#inquiry">
                  Book a Free 10-Min Site Review
                </a>
                <a className="btn btn-secondary" href="#work">
                  See Sample Work
                </a>
              </div>
              <p className="mt-5 text-sm text-muted">
                Or get a quote directly:{" "}
                <a className="font-semibold text-navy" href="#inquiry">
                  Get a Quote
                </a>{" "}
                ·{" "}
                <a className="font-semibold text-navy" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-emerald/10 blur-2xl"></div>
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-navy p-4 shadow-xl">
                <div className="rounded-[1.4rem] bg-paper p-4">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>strykeweb preview</span>
                    <span>Mississauga</span>
                  </div>
                  <div className="mt-4 rounded-2xl bg-navy px-4 py-5 text-white">
                    <p className="text-xs tracking-wide text-emerald-soft uppercase">
                      Local shop site
                    </p>
                    <p className="mt-2 font-serif text-2xl leading-tight">
                      Hours, prices, and a call button on the first screen.
                    </p>
                    <div className="mt-4 flex gap-2">
                      <span className="rounded-full bg-emerald px-3 py-1 text-xs font-semibold">
                        Call now
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                        Book
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-line bg-card p-3">
                      <p className="text-xs text-muted">Load target</p>
                      <p className="mt-1 font-semibold text-navy">Under 2 seconds</p>
                    </div>
                    <div className="rounded-2xl border border-line bg-card p-3">
                      <p className="text-xs text-muted">Built for</p>
                      <p className="mt-1 font-semibold text-navy">Phone first</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-card">
          <div className="container-nl grid gap-6 py-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
                Founded locally
              </p>
              <p className="mt-1 font-semibold text-navy">By Doubra Jeibor</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
                Service area
              </p>
              <p className="mt-1 font-semibold text-navy">
                Mississauga, Brampton & the GTA
              </p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
                Pricing
              </p>
              <p className="mt-1 font-semibold text-navy">
                Flat CAD packages, written down
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="container-nl">
            <p className="section-kicker">Who this is for</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-navy sm:text-4xl">
              Built for the businesses people search for on the way over.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {audiences.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-line bg-card p-6"
                >
                  <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 leading-7 text-slate">{item.copy}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate">
              Want to see a shop site that answers after hours?{" "}
              <Link
                className="font-semibold text-navy underline underline-offset-2"
                href="/demo/barbershop"
              >
                See an AI receptionist demo
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="work" className="border-y border-line bg-navy py-16 text-white sm:py-20">
          <div className="container-nl">
            <p className="text-xs font-bold tracking-[0.14em] text-emerald-soft uppercase">
              Sample work
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-4xl">
              Four live concept demos you can click through.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/75">
              These are showcase projects, not real client businesses. Open each
              one, tap the buttons, and see how a local site should feel on a
              phone.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {demos.map((demo, index) => {
                const preview = previewCards[index];
                return (
                  <Link
                    key={demo.slug}
                    href={demo.href}
                    className="group rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
                  >
                    <div className={preview.wrap}>
                      <p className={preview.kicker}>{preview.kickerText}</p>
                      <p className="mt-2 font-serif text-2xl">{preview.title}</p>
                      <p className={preview.metaClass}>{preview.meta}</p>
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-wide text-emerald-soft uppercase">
                      Concept demo · {demo.kind}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{demo.name}</h3>
                    <p className="mt-1 text-sm text-white/60">{demo.location}</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      {demo.summary}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-white group-hover:underline">
                      Open the live demo →
                    </p>
                  </Link>
                );
              })}
            </div>
            <p className="mt-8 text-sm text-white/75">
              New: a fictional Brampton barbershop with a chat receptionist.{" "}
              <Link
                className="font-semibold text-white underline underline-offset-2"
                href="/demo/barbershop"
              >
                See an AI receptionist demo
              </Link>
            </p>
          </div>
        </section>

        <section id="pricing" className="py-16 sm:py-20">
          <div className="container-nl">
            <p className="section-kicker">Pricing in CAD</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-navy sm:text-4xl">
              Simple packages. No mystery retainers.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate">
              Every project starts with a short conversation. You will know the
              price before any work begins.
            </p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              <article className="flex flex-col rounded-3xl border p-6 border-emerald bg-navy text-white">
                <p className="text-xs font-bold tracking-[0.12em] text-emerald-soft uppercase">
                  First 3 clients offer
                </p>
                <h3 className="mt-3 text-xl font-semibold">Launch Starter</h3>
                <p className="mt-4 font-serif text-4xl">
                  $500{" "}
                  <span className="text-base font-sans text-white/70">CAD flat</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm leading-6 text-white/80">
                  <li>• 1–3 page mobile-friendly site</li>
                  <li>• Contact or booking form</li>
                  <li>• Google Maps setup</li>
                  <li>• 7-day turnaround</li>
                </ul>
                <a className="btn mt-8 btn-light" href="#inquiry">
                  Get a Quote
                </a>
              </article>
              <article className="flex flex-col rounded-3xl border p-6 border-line bg-card text-navy">
                <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
                  Package
                </p>
                <h3 className="mt-3 text-xl font-semibold">Standard Business Site</h3>
                <p className="mt-4 font-serif text-4xl">
                  $1,200 <span className="text-base font-sans text-muted">CAD</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm leading-6 text-slate">
                  <li>• Up to 5 pages</li>
                  <li>• SEO basics and speed optimization</li>
                  <li>• Contact and quote forms</li>
                  <li>• 2 revision rounds</li>
                </ul>
                <a className="btn mt-8 btn-primary" href="#inquiry">
                  Get a Quote
                </a>
              </article>
              <article className="flex flex-col rounded-3xl border p-6 border-line bg-card text-navy">
                <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
                  Package
                </p>
                <h3 className="mt-3 text-xl font-semibold">Monthly Care Plan</h3>
                <p className="mt-4 font-serif text-4xl">
                  $99{" "}
                  <span className="text-base font-sans text-muted">per month</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm leading-6 text-slate">
                  <li>• Hosting help</li>
                  <li>• Backups</li>
                  <li>• Text and photo updates</li>
                  <li>• Priority support</li>
                </ul>
                <a className="btn mt-8 btn-primary" href="#inquiry">
                  Get a Quote
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="process" className="border-y border-line bg-card py-16 sm:py-20">
          <div className="container-nl">
            <p className="section-kicker">How it works</p>
            <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">
              Three steps from first call to launch.
            </h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              <li className="rounded-3xl border border-line bg-paper p-6">
                <p className="font-serif text-3xl text-emerald">1</p>
                <h3 className="mt-3 text-lg font-semibold text-navy">
                  Quick 10-minute chat or site audit
                </h3>
                <p className="mt-2 leading-7 text-slate">
                  Tell me about the business, what the current site is missing,
                  and what a good week of calls or bookings looks like.
                </p>
              </li>
              <li className="rounded-3xl border border-line bg-paper p-6">
                <p className="font-serif text-3xl text-emerald">2</p>
                <h3 className="mt-3 text-lg font-semibold text-navy">
                  Preview your live mockup in days
                </h3>
                <p className="mt-2 leading-7 text-slate">
                  You get a clickable preview before launch. A 50% deposit starts
                  the work.
                </p>
              </li>
              <li className="rounded-3xl border border-line bg-paper p-6">
                <p className="font-serif text-3xl text-emerald">3</p>
                <h3 className="mt-3 text-lg font-semibold text-navy">
                  Launch and handoff
                </h3>
                <p className="mt-2 leading-7 text-slate">
                  The remaining 50% is due on delivery. You get the live site, a
                  short walkthrough, and a clear way to request updates.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="container-nl grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-kicker">The studio</p>
              <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">
                A local web studio, not a distant ticket queue.
              </h2>
              <p className="mt-4 leading-7 text-slate">
                StrykeWeb is founded by {site.founder} and based in Mississauga
                and Brampton. The work is practical: a site that looks sharp,
                loads quickly, and makes it easy for a customer to call, book, or
                visit.
              </p>
              <p className="mt-4 leading-7 text-slate">
                If your current website is slow, hard to read on a phone, or
                missing the basics, start with a free 10-minute review. You will
                get a straight answer about what is worth fixing.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <p className="text-sm font-semibold text-navy">Direct contact</p>
              <ul className="mt-4 space-y-3 text-slate">
                <li>
                  Email:{" "}
                  <a
                    className="font-semibold text-navy underline"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a
                    className="font-semibold text-navy underline"
                    href={`tel:${site.phoneTel}`}
                  >
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>Serving {site.area}</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="inquiry" className="border-t border-line bg-paper-2 py-16 sm:py-20">
          <div className="container-nl grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker">Project inquiry</p>
              <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">
                Book a free review or get a quote.
              </h2>
              <p className="mt-4 leading-7 text-slate">
                Share a few details about the business. I will reply with next
                steps, a recommended package, and a time for a 10-minute chat if
                that is useful.
              </p>
              <div className="mt-6 space-y-2 text-sm text-slate">
                <p>
                  <a className="font-semibold text-navy" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
                <p>
                  <a className="font-semibold text-navy" href={`tel:${site.phoneTel}`}>
                    {site.phoneDisplay}
                  </a>
                </p>
                <p>Serving Mississauga, Brampton, and the GTA.</p>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-card p-5 sm:p-8">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
