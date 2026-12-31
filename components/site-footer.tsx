import Link from "next/link";
import { Logo } from "@/components/logo";
import { demos, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0F] text-white">
      <div className="container-nl grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo className="h-12 w-auto max-w-[18rem] sm:h-14" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Fast, mobile-friendly websites for local businesses in Mississauga,
            Brampton, and across the GTA. Founded by {site.founder}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Sample work</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            {demos.map((demo) => (
              <li key={demo.slug}>
                <Link className="hover:text-white" href={demo.href}>
                  {demo.name}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-white" href="/demo/barbershop">
                See an AI receptionist demo
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>Serving {site.area}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-nl flex flex-col gap-2 py-4 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} StrykeWeb. All rights reserved.</p>
          <p>
            Sample projects on this site are concept demos, not live client
            businesses.
          </p>
        </div>
      </div>
    </footer>
  );
}
