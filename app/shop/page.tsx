import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SmokeField } from "@/components/SmokeField";
import { categories, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse disposables, devices, e-liquid, and smoke-shop staples at Hippies Vape and Smoke in Waco. In-store, curbside, and local delivery.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="The shop"
        title="Come see what is on the wall."
        description="Stock moves. Flavors rotate. The best way to shop Hippies is in person — or call and we will tell you what we have today."
      />

      <section className="site-shell pb-12">
        <ul className="grid gap-4 md:grid-cols-2">
          {categories.map((item) => (
            <li key={item.title} className={`card card-glow card-${item.tone} p-6 md:p-8`}>
              <h2 className="font-display text-2xl text-cream md:text-3xl">{item.title}</h2>
              <p className="mt-3 text-sand">{item.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden border-y border-line">
        <SmokeField tone="band" />
        <div className="site-shell relative z-10 grid gap-10 py-14 md:grid-cols-2">
          <div>
            <p className="eyebrow">Ways to buy</p>
            <h2 className="font-display mt-3 text-3xl text-cream">
              In store, curbside, or delivery
            </h2>
            <p className="mt-4 text-sand">
              Walk in whenever we are open. Call {site.phone.display} if you want
              something held at the counter or brought out to the lot.
            </p>
          </div>
          <ul className="space-y-4 text-cream">
            <li className="border-l-2 border-lime pl-4">
              In-store shopping — browse, ask, leave with it
            </li>
            <li className="border-l-2 border-mango pl-4">
              Curbside pickup — call when you are in the lot
            </li>
            <li className="border-l-2 border-pink pl-4">
              Local delivery — ask what we can run the same day
            </li>
            <li className="border-l-2 border-violet pl-4">
              Cards, debit, and tap-to-pay at the counter
            </li>
          </ul>
        </div>
      </section>

      <section className="site-shell py-16">
        <div className="card p-6 md:p-8">
          <p className="text-sm text-sand">
            Products contain nicotine. Nicotine is an addictive chemical. You
            must be 21 or older with a valid ID. We do not sell to minors.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
