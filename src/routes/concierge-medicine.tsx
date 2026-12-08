import { createFileRoute } from "@tanstack/react-router";
import { Handshake, Clock4, UserCog, Activity } from "lucide-react";
import { HeartBullet } from "@/components/site/HeartBullet";
import { Section, SectionHeading, VideoHero, GoldRule, CtaButton, Reveal } from "@/components/site/Primitives";
import { WhiteGloveBanner } from "@/components/site/WhiteGloveBanner";
import { useContent, useVideos } from "@/cms/SiteData";
import { Paras, Rich } from "@/cms/Rich";

export const Route = createFileRoute("/concierge-medicine")({
  head: () => ({
    meta: [
      { title: "Concierge Medicine | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "A refined concierge-style healthcare experience with a limited patient panel, unhurried appointments, and direct access to your provider." },
      { property: "og:title", content: "Concierge Medicine - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Boutique concierge medicine on James Island, Charleston." },
      { property: "og:url", content: "/concierge-medicine" },
    ],
    links: [{ rel: "canonical", href: "/concierge-medicine" }],
  }),
  component: ConciergePage,
});

const PILLAR_ICONS = [Handshake, Clock4, UserCog, Activity];

function ConciergePage() {
  const c = useContent().concierge;
  const heroClips = useVideos("concierge-hero-video");
  return (
    <>
      <VideoHero label="Charleston downtown / waterway" height="min-h-[62vh]" clips={heroClips}>
        <p className="eyebrow text-gold">{c.hero.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl text-white md:text-7xl"><Rich text={c.hero.title} em="italic text-blue-light" /></h1>
        <p className="mt-5 max-w-xl text-white/85">{c.hero.body}</p>
      </VideoHero>

      {/* Intro */}
      <Section bg="cream">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-blue">{c.intro.eyebrow}</p>
          <h2 className="mt-3 text-4xl md:text-5xl"><Rich text={c.intro.title} /></h2>
          <GoldRule className="mx-auto mt-6" />
          <div className="mt-8 space-y-6 text-base leading-relaxed text-navy/80 md:text-lg">
            <Paras text={c.intro.body} />
          </div>
        </div>
      </Section>

      {/* Four Pillars */}
      <Section bg="white">
        <SectionHeading eyebrow={c.pillars.eyebrow} title={<Rich text={c.pillars.title} />} align="center" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.pillars.items.map(({ title, body }, i) => {
            const shades = ["bg-blue-light/50", "bg-blue-light/70", "bg-blue/70 text-white", "bg-navy text-white"];
            const dark = i % 4 >= 2;
            const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
            return (
              <Reveal key={i} delay={i * 90} y={20}>
                <div className={`group rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${shades[i % 4]}`}>
                  <div className={`mx-auto grid size-14 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${dark ? "bg-white/15 text-white" : "border border-navy/15 text-navy"}`}>
                    <Icon className="size-5" strokeWidth={1.5} />
                  </div>
                  <h3 className={`mt-5 text-xl ${dark ? "text-white" : "text-navy"}`}>{title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/85" : "text-navy/75"}`}>{body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <WhiteGloveBanner />

      {/* Pricing tiers */}
      <Section bg="cream">
        <SectionHeading eyebrow={c.tiers.eyebrow} title={<Rich text={c.tiers.title} />} align="center" />

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {c.tiers.items.map((t, i) => (
            <Reveal key={i} delay={i * 120} y={20}>
              <div className="relative overflow-hidden rounded-2xl border border-navy/15 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="border-b border-navy bg-navy px-7 py-5 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl text-white">{t.name}</h3>
                    {t.tag && <span className="rounded-full bg-gold/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-navy">{t.tag}</span>}
                  </div>
                </div>
                <div className="px-7 py-8">
                  <p className="flex items-baseline gap-1">
                    <span className="font-serif text-5xl text-navy">{t.price}</span>
                    <span className="text-sm text-navy/60">{t.cadence}</span>
                  </p>
                  <GoldRule className="mt-5" />
                  <ul className="mt-6 space-y-3">
                    {t.perks.map((p, j) => (
                      <li key={j} className="flex gap-3 text-sm text-navy/85">
                        <HeartBullet className="mt-0.5 size-5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <CtaButton variant="navy-outline" to="/new-patients" className="w-full">{c.tiers.ctaLabel}</CtaButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
