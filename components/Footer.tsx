import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SmokeField } from "@/components/SmokeField";
import { hours, navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-line bg-ink-deep/90">
      <SmokeField tone="band" />
      <div className="site-shell relative z-10 grid gap-10 py-14 md:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <Link href="/" aria-label={`${site.name} home`} className="inline-block">
            <Logo variant="full" size={168} />
          </Link>
          <p className="mt-4 max-w-sm text-sm text-sand">{site.tagline}</p>
          <p className="mt-3 max-w-sm text-sm text-sand/80">
            Formerly {site.formerName}. Same shop on Lake Air Drive — new name on the door.
          </p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-sand transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Visit</p>
          <ul className="mt-4 space-y-2.5 text-sm text-sand">
            <li>
              <a href={site.maps.directions} target="_blank" rel="noreferrer" className="hover:text-cream">
                {site.address.full}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.raw}`} className="hover:text-cream">
                {site.phone.display}
              </a>
            </li>
            <li>
              {hours[0].day}–{hours[4].day}: {hours[0].time}
            </li>
            <li>
              {hours[5].day}: {hours[5].time}
            </li>
            <li>
              {hours[6].day}: {hours[6].time}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="site-shell space-y-2 py-5 text-xs text-sand/75">
          <p>
            You must be 21 or older to enter and to purchase tobacco or vape products. Products
            contain nicotine. Nicotine is an addictive chemical.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>Waco, Texas</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
