import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Stethoscope,
  Pill,
  Heart,
  ShieldAlert,
  Activity,
  Flower2,
  Droplets,
  CalendarClock,
  Sparkles,
} from "lucide-react";
import { Section, SectionHeading, GoldRule, CtaButton, Reveal } from "@/components/site/Primitives";
import { useContent, useImage } from "@/cms/SiteData";
import { photoWidth, toneClass } from "@/cms/photo";
import { Rich } from "@/cms/Rich";

export const Route = createFileRoute("/womens-health")({
  head: () => ({
    meta: [
      { title: "Women's Health | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Concierge women's health and gynecology with certified nurse midwife Caroline Scruggs in Charleston, SC." },
      { property: "og:title", content: "Women's Health - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Specialized concierge gynecology membership." },
      { property: "og:url", content: "/womens-health" },
    ],
    links: [{ rel: "canonical", href: "/womens-health" }],
  }),
  component: WomensHealthPage,
});

// Icons pair with the editable items by position (and cycle if more are added).
const PREVENTATIVE_ICONS = [Stethoscope, Pill, Heart];
const SCREENING_ICONS = [ShieldAlert, Activity, Flower2, Droplets, CalendarClock, Sparkles];

function ServiceCard({ name, desc, Icon, tone, delay = 0 }: { name: string; desc: string; Icon: React.ComponentType<{ className?: string }>; tone: "light" | "white"; delay?: number }) {
  return (
    <Reveal delay={delay} y={18}>
      <div className={`group rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${tone === "light" ? "bg-blue-light/40" : "bg-cream"}`}>
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-white text-navy ring-1 ring-navy/10 transition-transform duration-300 group-hover:scale-110">
          <Icon className="size-7" />
        </div>
        <h3 className="mt-5 text-xl text-navy">{name}</h3>
        <GoldRule className="mx-auto mt-3" />
        <p className="mt-4 text-sm leading-relaxed text-navy/75">{desc}</p>
      </div>
    </Reveal>
  );
}

function WomensHealthPage() {
  const c = useContent().womens;
  const carolineAsset = useImage("womens-photo");
  return (
    <>
      <Section bg="cream" className="pt-28 md:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div className={`rounded-t-[999px] border-2 border-navy/30 p-3 ${photoWidth(c.photos.portrait.size)}`}>
              <div className="overflow-hidden rounded-t-[999px] bg-cream">
                <img
                  src={carolineAsset}
                  alt={c.photos.portrait.alt}
                  className={`w-full h-auto block ${toneClass(c.photos.portrait)}`}
                />
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow text-blue">{c.intro.eyebrow}</p>
            <h1 className="mt-3 text-5xl md:text-6xl"><Rich text={c.intro.title} /></h1>
            <GoldRule className="mt-6" />
            <p className="mt-8 text-base leading-relaxed text-navy/80 md:text-lg">
              {c.intro.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton variant="gold" to="/new-patients">{c.intro.ctaPrimary}</CtaButton>
              <CtaButton variant="navy-outline" to="/contact">{c.intro.ctaSecondary}</CtaButton>
            </div>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section bg="white">
        <SectionHeading eyebrow={c.benefits.eyebrow} title={<Rich text={c.benefits.title} />} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.benefits.items.map((b, i) => (
            <Reveal key={i} delay={i * 90} y={20}>
              <div className="group rounded-2xl border border-navy/15 bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="grid size-10 place-items-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:scale-110">
                  <Check className="size-4" />
                </div>
                <p className="mt-5 text-lg leading-snug text-navy">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Preventative */}
      <Section bg="cream">
        <SectionHeading eyebrow={c.preventative.eyebrow} title={<Rich text={c.preventative.title} />} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.preventative.items.map(({ name, desc }, i) => (
            <ServiceCard
              key={i}
              name={name}
              desc={desc}
              Icon={PREVENTATIVE_ICONS[i % PREVENTATIVE_ICONS.length]}
              tone="light"
              delay={i * 90}
            />
          ))}
        </div>
      </Section>

      {/* Screening / Treatment */}
      <Section bg="white">
        <SectionHeading eyebrow={c.screening.eyebrow} title={<Rich text={c.screening.title} />} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.screening.items.map(({ name, desc }, i) => (
            <ServiceCard key={i} name={name} desc={desc} Icon={SCREENING_ICONS[i % SCREENING_ICONS.length]} tone={i % 2 === 0 ? "light" : "white"} delay={i * 90} />
          ))}
        </div>
      </Section>

      {/* Elevated section */}
      <Section bg="navy">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">{c.elevated.eyebrow}</p>
            <h2 className="mt-3 text-4xl text-white md:text-5xl"><Rich text={c.elevated.title} em="font-serif italic text-blue-light" /></h2>
            <GoldRule className="mt-6" />
          </div>
          <p className="text-base leading-relaxed text-white/80 md:text-lg">
            {c.elevated.body}
          </p>
        </div>
      </Section>
    </>
  );
}
