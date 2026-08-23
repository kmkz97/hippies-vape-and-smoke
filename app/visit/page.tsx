import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { hours, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Visit Hippies Vape and Smoke at 935 Lake Air Dr, Waco, TX 76710. Hours, phone, and directions.",
};

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Hours & location"
        title="On Lake Air Drive in Waco."
        description="Pull into the lot, come to the counter, or call first. Wheelchair-accessible entrance. Valid ID required."
      />

      <section className="site-shell pb-16 md:pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <div className="card p-6">
              <p className="eyebrow">Address</p>
              <address className="mt-3 not-italic text-lg text-cream">
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </address>
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost mt-5"
              >
                Get directions
              </a>
            </div>

            <div className="card p-6">
              <p className="eyebrow">Phone</p>
              <a
                href={`tel:${site.phone.raw}`}
                className="mt-3 block font-display text-3xl text-cream"
              >
                {site.phone.display}
              </a>
              <p className="mt-2 text-sm text-sand">
                Best number for stock questions, curbside, and delivery.
              </p>
            </div>

            <div className="card p-6">
              <p className="eyebrow">Hours</p>
              <ul className="mt-4 space-y-2 text-sm">
                {hours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between gap-4 border-b border-line py-2 last:border-b-0"
                  >
                    <span className="text-sand">{item.day}</span>
                    <span className="text-cream">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card overflow-hidden">
            <iframe
              title="Map of Hippies Vape and Smoke in Waco, Texas"
              src={site.maps.embed}
              className="h-[32rem] w-full border-0 lg:h-full min-h-[32rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
