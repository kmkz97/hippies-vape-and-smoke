import { SmokeField } from "@/components/SmokeField";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <SmokeField tone="page" />
      <div className="site-shell relative z-10 pt-14 pb-10 md:pt-20 md:pb-14">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="font-display reveal reveal-delay-1 mt-4 max-w-3xl text-4xl leading-[1.1] text-cream md:text-6xl">
          {title}
        </h1>
        <span className="rainbow-bar reveal reveal-delay-1 mt-5 block w-24" />
        <p className="reveal reveal-delay-2 mt-5 max-w-2xl text-base text-sand md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
