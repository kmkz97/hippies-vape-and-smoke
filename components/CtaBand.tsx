import { Logo } from "@/components/Logo";
import { SmokeField } from "@/components/SmokeField";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="site-shell pb-16 md:pb-24">
      <div className="card relative isolate overflow-hidden px-6 py-10 text-center md:px-12 md:py-14">
        <SmokeField tone="band" />
        <div className="relative z-10">
          <div className="mx-auto mb-6 flex justify-center">
            <Logo variant="full" size={140} />
          </div>
          <p className="eyebrow">Lake Air Drive</p>
          <h2 className="font-display mt-4 text-3xl text-cream md:text-4xl">
            Come by the shop.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand">
            Call ahead for curbside, or walk in on Lake Air. We will help you find
            what you actually want — not just what is closest to the register.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`tel:${site.phone.raw}`} className="btn btn-primary">
              Call {site.phone.display}
            </a>
            <a href={site.maps.directions} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
