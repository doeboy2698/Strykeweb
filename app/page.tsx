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
                StrykeWeb builds clear, trustworthy sites for trades,
                barbershops, salons, clinics, and local restaurants. Your customers
                should be able to find your hours, services, and phone number in a
                few seconds — on the phone already in their hand.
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
                </a>
                {" · "}
                <a className="font-semibold text-navy" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>
              </p>
            </div>

            <HeroPreview />
          </div>
        </section>

        <section className="border-b border-line bg-card">
          <div className="container-nl grid gap-6 py-8 sm:grid-cols-3">
            <TrustItem label="Founded locally" value={`By ${site.founder}`} />
            <TrustItem label="Service area" value="Mississauga, Brampton & the GTA" />
            <TrustItem label="Pricing" value="Flat CAD packages, written down" />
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
              {demos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={demo.href}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
                >
                  <DemoThumb slug={demo.slug} />
                  <p className="mt-4 text-xs font-semibold tracking-wide text-emerald-soft uppercase">
                    Concept demo · {demo.kind}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{demo.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{demo.location}</p>
                  <p className="mt-3 text-sm leading-6 text-white/75">{demo.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-white group-hover:underline">
                    Open the live demo →
                  </p>
                </Link>
              ))}
            </div>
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
              <PriceCard
                name="Launch Starter"
                badge="First 3 clients offer"
                price="$500"
                cadence="CAD flat"
                featured
                points={[
                  "1–3 page mobile-friendly site",
                  "Contact or booking form",
                  "Google Maps setup",
                  "7-day turnaround",
                ]}
              />
              <PriceCard
                name="Standard Business Site"
                price="$1,200"
                cadence="CAD"
                points={[
                  "Up to 5 pages",
                  "SEO basics and speed optimization",
                  "Contact and quote forms",
                  "2 revision rounds",
                ]}
              />
              <PriceCard
                name="Monthly Care Plan"
                price="$99"
                cadence="per month"
                points={[
                  "Hosting help",
                  "Backups",
                  "Text and photo updates",
                  "Priority support",
                ]}
              />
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
              <Step
                n="1"
                title="Quick 10-minute chat or site audit"
                copy="Tell me about the business, what the current site is missing, and what a good week of calls or bookings looks like."
              />
              <Step
                n="2"
                title="Preview your live mockup in days"
                copy="You get a clickable preview before launch. A 50% deposit starts the work."
              />
              <Step
                n="3"
                title="Launch and handoff"
                copy="The remaining 50% is due on delivery. You get the live site, a short walkthrough, and a clear way to request updates."
              />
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
                StrykeWeb is founded by {site.founder} and based in
                Mississauga and Brampton. The work is practical: a site that looks
                sharp, loads quickly, and makes it easy for a customer to call,
                book, or visit.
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
                  <a className="font-semibold text-navy underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a className="font-semibold text-navy underline" href={`tel:${site.phoneTel}`}>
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

function TrustItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
        {label}
      </p>
      <p className="mt-1 font-semibold text-navy">{value}</p>
    </div>
  );
}

function PriceCard({
  name,
  badge,
  price,
  cadence,
  points,
  featured = false,
}: {
  name: string;
  badge?: string;
  price: string;
  cadence: string;
  points: string[];
  featured?: boolean;
}) {
  return (
    <article
      className={`flex flex-col rounded-3xl border p-6 ${
        featured
          ? "border-emerald bg-navy text-white"
          : "border-line bg-card text-navy"
      }`}
    >
      {badge ? (
        <p className="text-xs font-bold tracking-[0.12em] text-emerald-soft uppercase">
          {badge}
        </p>
      ) : (
        <p className="text-xs font-bold tracking-[0.12em] text-emerald uppercase">
          Package
        </p>
      )}
      <h3 className="mt-3 text-xl font-semibold">{name}</h3>
      <p className="mt-4 font-serif text-4xl">
        {price}{" "}
        <span className={`text-base font-sans ${featured ? "text-white/70" : "text-muted"}`}>
          {cadence}
        </span>
      </p>
      <ul className={`mt-6 space-y-2 text-sm leading-6 ${featured ? "text-white/80" : "text-slate"}`}>
        {points.map((point) => (
          <li key={point}>• {point}</li>
        ))}
      </ul>
      <a
        className={`btn mt-8 ${featured ? "btn-light" : "btn-primary"}`}
        href="#inquiry"
      >
        Get a Quote
      </a>
    </article>
  );
}

function Step({ n, title, copy }: { n: string; title: string; copy: string }) {
  return (
    <li className="rounded-3xl border border-line bg-paper p-6">
      <p className="font-serif text-3xl text-emerald">{n}</p>
      <h3 className="mt-3 text-lg font-semibold text-navy">{title}</h3>
      <p className="mt-2 leading-7 text-slate">{copy}</p>
    </li>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rounded-[2rem] bg-emerald/10 blur-2xl" />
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
  );
}

function DemoThumb({ slug }: { slug: string }) {
  if (slug === "meadowvale-cuts") {
    return (
      <div className="overflow-hidden rounded-2xl bg-[#1c1712] p-4 text-[#f4ead8]">
        <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#d4b483]">
          Meadowvale · Mississauga
        </p>
        <p className="mt-2 font-serif text-2xl">Cuts, fades, beard work.</p>
        <p className="mt-3 text-xs text-[#f4ead8]/70">Walk-ins welcome · Book a chair</p>
      </div>
    );
  }

  if (slug === "peel-pro-plumbing") {
    return (
      <div className="overflow-hidden rounded-2xl bg-[#0f2744] p-4 text-white">
        <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#f0b429]">
          24/7 emergency
        </p>
        <p className="mt-2 font-serif text-2xl">Plumbing & heating, today.</p>
        <p className="mt-3 text-xs text-white/70">Brampton · Mississauga · Peel</p>
      </div>
    );
  }

  if (slug === "kids-anime-corner") {
    return (
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#5b3df5] via-[#ff4d8d] to-[#ffb703] p-4 text-white">
        <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#fff3b0]">
          Kid-safe · Ages 5–10
        </p>
        <p className="mt-2 font-serif text-2xl">Kids&apos; Anime Corner ★</p>
        <p className="mt-3 text-xs text-white/80">Heroes · Sidekick quiz · Adventure Club</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-[#5c1f1a] p-4 text-[#fff4e8]">
      <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#f0c36a]">
        Heartland · Mississauga
      </p>
      <p className="mt-2 font-serif text-2xl">Spice-forward plates, made tonight.</p>
      <p className="mt-3 text-xs text-[#fff4e8]/70">Menu · Hours · Catering</p>
    </div>
  );
}
