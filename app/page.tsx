import Image from "next/image";
import Link from "next/link";
import { SmokeField } from "@/components/SmokeField";
import { categories, hours, perks, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line">
        <SmokeField />
        <div className="site-shell relative z-10 grid items-center gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20 lg:py-24">
          <div>
            <p className="eyebrow reveal">Waco · 21 and over</p>
            <h1 className="font-display reveal reveal-delay-1 mt-5 max-w-xl text-4xl leading-[1.08] text-cream sm:text-5xl md:text-6xl">
              Neighborhood shop.{" "}
              <span className="grad-text">New name</span> on the door.
            </h1>
            <p className="reveal reveal-delay-2 mt-6 max-w-xl text-base text-sand md:text-lg">
              Vapes, juice, devices, and smoke-shop staples on Lake Air Drive —
              same store locals knew as Hippo&apos;s.
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phone.raw}`} className="btn btn-primary">
                Call {site.phone.display}
              </a>
              <Link href="/visit" className="btn btn-ghost">
                Hours & directions
              </Link>
            </div>
            <dl className="reveal reveal-delay-3 mt-12 grid max-w-2xl gap-6 border-t border-line pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-[0.7rem] font-bold tracking-[0.16em] text-lime uppercase">
                  Address
                </dt>
                <dd className="mt-1 text-sm text-cream">{site.address.full}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-bold tracking-[0.16em] text-pink uppercase">
                  Google
                </dt>
                <dd className="mt-1 text-sm text-cream">
                  {site.rating.score} from {site.rating.count} reviews
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-bold tracking-[0.16em] text-violet uppercase">
                  Today
                </dt>
                <dd className="mt-1 text-sm text-cream">Open most nights till 10</dd>
              </div>
            </dl>
          </div>

          <div className="reveal reveal-delay-2 relative flex justify-center">
            <div className="absolute inset-6 rounded-full bg-pink/20 blur-3xl" />
            <Image
              src="/logo-full.png"
              alt={site.name}
              width={520}
              height={520}
              priority
              className="relative h-auto w-full max-w-[380px] drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="site-shell py-16 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">On the shelves</p>
            <h2 className="font-display mt-3 text-3xl text-cream md:text-4xl">
              What we keep in stock
            </h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-sand hover:text-lime">
            See the shop →
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <li key={item.title}>
              <Link
                href="/shop"
                className={`card card-glow card-${item.tone} block h-full p-6`}
              >
                <h3 className="font-display text-2xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm text-sand">{item.copy}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden border-y border-line">
        <SmokeField tone="band" />
        <div className="site-shell relative z-10 grid gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow">How to shop</p>
            <h2 className="font-display mt-3 text-3xl text-cream md:text-4xl">
              Walk in, call ahead, or grab curbside
            </h2>
            <p className="mt-4 text-sand">
              Most people just come in. If you already know what you want, call
              and we can have it ready. Parking is free on the lot.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {perks.map((item, index) => (
              <li
                key={item.title}
                className={`border-t pt-4 ${
                  ["border-lime", "border-mango", "border-pink", "border-violet"][index]
                }`}
              >
                <h3 className="font-medium text-cream">{item.title}</h3>
                <p className="mt-1 text-sm text-sand">{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell grid gap-8 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-start md:py-20">
        <div>
          <p className="eyebrow">Find us</p>
          <h2 className="font-display mt-3 text-3xl text-cream md:text-4xl">
            935 Lake Air Drive
          </h2>
          <p className="mt-4 text-sand">
            West Waco, easy off Valley Mills. Same building you already know if
            you shopped here as Hippo&apos;s.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-cream">
            {hours.map((item) => (
              <li key={item.day} className="flex justify-between gap-4 border-b border-line py-2">
                <span className="text-sand">{item.day}</span>
                <span>{item.time}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/visit" className="btn btn-primary">
              Visit the shop
            </Link>
            <a href={site.maps.directions} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Open in Maps
            </a>
          </div>
        </div>
        <div className="card overflow-hidden">
          <iframe
            title="Map of Hippies Vape and Smoke"
            src={site.maps.embed}
            className="h-80 w-full border-0 md:h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
