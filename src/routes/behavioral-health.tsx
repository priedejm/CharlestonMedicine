import { createFileRoute } from "@tanstack/react-router";
import { HeartBullet } from "@/components/site/HeartBullet";
import { Section, SectionHeading, GoldRule, Reveal } from "@/components/site/Primitives";
import { useContent, useImage } from "@/cms/SiteData";
import { photoWidth, toneClass } from "@/cms/photo";
import { Paras, Rich } from "@/cms/Rich";

export const Route = createFileRoute("/behavioral-health")({
  head: () => ({
    meta: [
      { title: "Behavioral Health | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Psychiatric evaluations, therapy, and medication management for anxiety, depression, ADHD, trauma, and more in Charleston, SC." },
      { property: "og:title", content: "Behavioral Health - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Integrated, evidence-based mental health care." },
      { property: "og:url", content: "/behavioral-health" },
    ],
    links: [{ rel: "canonical", href: "/behavioral-health" }],
  }),
  component: BehavioralHealthPage,
});

function BehavioralHealthPage() {
  const c = useContent().behavioral;
  const bhHero = useImage("bh-photo-1");
  const bhBoardroom = useImage("bh-photo-2");
  const bhBullets = useImage("bh-photo-3");
  const conditions = c.conditions.items;
  const half = Math.ceil(conditions.length / 2);
  return (
    <div className="bg-cream-warm">
      <Section bg="cream-warm" className="pt-28 md:pt-36">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow text-blue">{c.intro.eyebrow}</p>
            <h1 className="mt-3 text-5xl md:text-6xl"><Rich text={c.intro.title} /></h1>
            <GoldRule className="mt-6" />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-navy/80">
              <Paras text={c.intro.body} />
            </div>
          </div>
          <div className="space-y-5">
            <figure className={`overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.intro.size)}`}>
              <img src={bhHero} alt={c.photos.intro.alt} className={`w-full h-auto block ${toneClass(c.photos.intro)}`} />
            </figure>
            <div className="rounded-2xl border border-navy/20 bg-white/70 p-6 italic leading-relaxed text-navy/85">
              {c.intro.callout}
            </div>
          </div>
        </div>
      </Section>

      {/* Conditions */}
      <Section bg="cream-warm">
        <SectionHeading eyebrow={c.conditions.eyebrow} title={<Rich text={c.conditions.title} />} />
        <div className="mt-12 space-y-10 lg:space-y-16">
          {/* Row 1: image left, first 5 conditions right */}
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <figure className={`overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.boardroom.size)}`}>
              <img src={bhBoardroom} alt={c.photos.boardroom.alt} className={`w-full h-auto block ${toneClass(c.photos.boardroom)}`} />
            </figure>
            <ul className="grid gap-4">
              {conditions.slice(0, half).map(({ name: cond, sub }, i) => (
                <Reveal as="li" key={i} delay={i * 70} y={14} className="flex gap-4 rounded-2xl border border-navy/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <HeartBullet className="mt-0.5 size-7" />
                  <div>
                    <h3 className="text-lg leading-tight">{cond}</h3>
                    <p className="mt-1 text-sm text-navy/70">{sub}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          {/* Row 2: conditions left, image right */}
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <ul className="order-2 grid gap-4 lg:order-1">
              {conditions.slice(half).map(({ name: cond, sub }, i) => (
                <Reveal as="li" key={i} delay={i * 70} y={14} className="flex gap-4 rounded-2xl border border-navy/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <HeartBullet className="mt-0.5 size-7" />
                  <div>
                    <h3 className="text-lg leading-tight">{cond}</h3>
                    <p className="mt-1 text-sm text-navy/70">{sub}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <figure className={`order-1 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm lg:order-2 ${photoWidth(c.photos.team.size)}`}>
              <img src={bhBullets} alt={c.photos.team.alt} className={`w-full h-auto block ${toneClass(c.photos.team)}`} />
            </figure>
          </div>
        </div>
      </Section>

      {/* PMHNP */}
      <Section bg="cream-warm">
        <SectionHeading
          eyebrow={c.pmhnp.eyebrow}
          title={<Rich text={c.pmhnp.title} />}
          intro={c.pmhnp.intro}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {c.pmhnp.steps.map((p, i) => {
            const shades = ["bg-blue-light/50", "bg-blue-light/70", "bg-blue/70 text-white", "bg-navy text-white"];
            const n = String(i + 1).padStart(2, "0");
            const dark = i % 4 >= 2;
            return (
              <Reveal key={i} delay={i * 100} y={20}>
                <div className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${shades[i % 4]}`}>
                  <p className={`text-xs uppercase tracking-[0.2em] ${dark ? "text-white/70" : "text-navy/60"}`}>{c.pmhnp.stepLabel} {n}</p>
                  <h3 className={`mt-3 text-2xl ${dark ? "text-white" : "text-navy"}`}>{p.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/85" : "text-navy/75"}`}>{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Fees table */}
      <Section bg="cream-warm">
        <SectionHeading eyebrow={c.fees.eyebrow} title={<Rich text={c.fees.title} />} />
        {/* Desktop/tablet: table */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-sm md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-5 py-4 text-xs uppercase tracking-[0.18em]">{c.fees.categoryHeading}</th>
                <th className="px-5 py-4 text-xs uppercase tracking-[0.18em]">{c.fees.serviceHeading}</th>
                <th className="px-5 py-4 text-right text-xs uppercase tracking-[0.18em]">{c.fees.priceHeading}</th>
              </tr>
            </thead>
            <tbody>
              {c.fees.items.map(({ category: cat, service: desc, price }, i) => (
                <tr key={i} className={`transition-colors duration-200 hover:bg-gold/10 ${i % 2 === 0 ? "bg-white" : "bg-blue-light/20"}`}>
                  <td className="px-5 py-4 align-top text-sm font-semibold uppercase tracking-[0.12em] text-gold">{cat}</td>
                  <td className="px-5 py-4 text-sm text-navy/85">{desc}</td>
                  <td className="px-5 py-4 text-right text-sm font-medium text-navy">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked cards so price is never cut off */}
        <div className="mt-10 grid gap-3 md:hidden">
          {c.fees.items.map(({ category: cat, service: desc, price }, i) => (
            <div key={i} className="rounded-2xl border border-navy/15 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{cat}</p>
              <p className="mt-2 text-sm text-navy/85">{desc}</p>
              <p className="mt-3 text-lg font-semibold text-navy">{price}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-navy/70">
          {c.fees.note}
        </p>
      </Section>
    </div>
  );
}
