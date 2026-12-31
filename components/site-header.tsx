"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { navLinks, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0F]">
      <div className="container-nl flex items-center justify-between gap-3 py-2.5 sm:gap-4 sm:py-3">
        <Link
          href="/"
          aria-label="StrykeWeb home"
          className="min-w-0 shrink"
          onClick={() => setOpen(false)}
        >
          <Logo priority className="h-11 w-auto max-w-[min(100%,13.5rem)] sm:h-12 sm:max-w-[17rem] md:h-14 md:max-w-[20rem]" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary" href="#inquiry">
            Book a free review
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0B0B0F] md:hidden">
          <nav className="container-nl flex flex-col gap-1 py-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="btn btn-primary mt-2"
              href="#inquiry"
              onClick={() => setOpen(false)}
            >
              Book a Free 10-Min Site Review
            </a>
            <a className="px-3 py-2 text-sm text-white/70" href={`tel:${site.phoneTel}`}>
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
