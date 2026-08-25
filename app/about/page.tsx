import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hippies Vape and Smoke is the rebrand of Hippo's Vape and Smoke on Lake Air Drive in Waco — a neighborhood shop with a 4.9 Google rating.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the shop"
        title="Same shop. New name."
        description="We used to be Hippo's Vape and Smoke. The sign is changing to Hippies. The address, the people behind the counter, and the point of the place are the same."
      />

      <section className="site-shell pb-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5 text-base text-sand md:text-lg">
            <p>
              This is a Waco shop, not a chain with a script. People come in for
              a disposable, a bottle of juice, a replacement coil, or because
              they want someone to tell them what will actually last the week.
            </p>
            <p>
              Google still lists us as {site.formerName} while the rebrand
              catches up. If that is how you found us, you are in the right
              place: 935 Lake Air Drive, {site.rating.score} stars from{" "}
              {site.rating.count} reviews.
            </p>
            <p>
              We keep the room easy. Ask questions. Stay as long as you need to
              pick something. Then get back to whatever you were doing on Lake
              Air.
            </p>
          </div>

          <aside className="h-fit space-y-4">
            <div className="card overflow-hidden bg-black p-5">
              <Image
                src="/logo-full-dark.jpg"
                alt={site.name}
                width={640}
                height={640}
                className="mx-auto h-auto w-full max-w-[280px]"
              />
            </div>
            <div className="card p-6 md:p-8">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-6 space-y-5">
              {[
                ["Name", site.name],
                ["Used to be", site.formerName],
                ["Address", site.address.full],
                ["Phone", site.phone.display],
                ["Reviews", `${site.rating.score} / 5 on Google`],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-sand/80">{label}</dt>
                  <dd className="mt-1 font-medium text-cream">{value}</dd>
                </div>
              ))}
            </dl>
            </div>
          </aside>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Neighborhood shop",
              copy: "West Waco, on Lake Air, with free parking and a counter that answers the phone.",
            },
            {
              title: "People first",
              copy: "Reviews keep mentioning the staff. That is the job — help you leave with the right thing.",
            },
            {
              title: "21 and over",
              copy: "Tobacco and vape products only. Bring ID. We will ask for it.",
            },
          ].map((item, index) => (
            <article
              key={item.title}
              className={`border-t pt-5 ${["border-lime", "border-pink", "border-violet"][index]}`}
            >
              <h2 className="font-display text-2xl text-cream">{item.title}</h2>
              <p className="mt-3 text-sm text-sand md:text-base">{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="btn btn-primary">
            What we carry
          </Link>
          <Link href="/visit" className="btn btn-ghost">
            Hours & map
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
