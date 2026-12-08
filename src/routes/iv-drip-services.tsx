import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading, VideoHero, GoldRule, Reveal } from "@/components/site/Primitives";
import { Sparkles, ShieldCheck, Beaker } from "lucide-react";
import { resolveImage, useContent, useMediaList, useVideos } from "@/cms/SiteData";
import { photoClass, toneClass } from "@/cms/photo";
import { Rich } from "@/cms/Rich";

export const Route = createFileRoute("/iv-drip-services")({
  head: () => ({
    meta: [
      { title: "IV Drip Services & NAD+ | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Medically-administered IV vitamin, hydration, and NAD+ therapy in Charleston, SC." },
      { property: "og:title", content: "IV Drip Services - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Hydration, vitamins, antioxidants, and NAD+ delivered with clinical precision." },
      { property: "og:url", content: "/iv-drip-services" },
    ],
    links: [{ rel: "canonical", href: "/iv-drip-services" }],
  }),
  component: IVPage,
});

const WHY_ICONS = [Sparkles, ShieldCheck, Beaker];

function IVPage() {
  const c = useContent().iv;
  const heroClips = useVideos("iv-hero-video");
  const nadPhotos = useMediaList("nad-photos");
  return (
    <>
      <VideoHero label="IV wellness / clinical lifestyle" height="min-h-[60vh]" clips={heroClips}>
        <p className="eyebrow text-gold">{c.hero.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl text-white md:text-7xl"><Rich text={c.hero.title} em="italic text-blue-light" /></h1>
        <p className="mt-5 max-w-xl text-white/85">{c.hero.body}</p>
      </VideoHero>

      <Section bg="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-blue">{c.intro.eyebrow}</p>
          <h2 className="mt-3 text-4xl md:text-5xl"><Rich text={c.intro.title} /></h2>
          <GoldRule className="mx-auto mt-6" />
          <p className="mt-8 text-base leading-relaxed text-navy/80 md:text-lg">
            {c.intro.body}
          </p>
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeading eyebrow={c.why.eyebrow} title={<Rich text={c.why.title} />} align="center" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {c.why.items.map(({ title: t, body }, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length];
            return (
            <Reveal key={i} delay={i * 100} y={20}>
              <div className="group rounded-2xl border border-border bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto grid size-14 place-items-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/70">{body}</p>
              </div>
            </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Menu */}
      <Section bg="white">
        <SectionHeading eyebrow={c.menu.eyebrow} title={<Rich text={c.menu.title} />} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {c.menu.items.map((m, i) => {
            const img = resolveImage(m.photo);
            return (
            <Reveal key={i} delay={(i % 3) * 100} y={24}>
              <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                {img && (
                  <figure className="aspect-[4/3] overflow-hidden">
                    <img src={img} alt={`${m.name} IV drip`} className={`${photoClass(m, "size-full")} transition-transform duration-500 group-hover:scale-105`} />
                  </figure>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl uppercase tracking-wide text-navy">{m.name}</h3>
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold text-navy">{m.price}</span>
                  </div>
                  <GoldRule className="mt-3" />
                  <p className="mt-4 text-sm leading-relaxed text-navy/75">{m.body}</p>
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-blue">{c.menu.ingredientsLabel}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {m.ingredients.map((ing, j) => (
                        <li key={j} className="rounded-full bg-cream px-3 py-1 text-xs text-navy/80">{ing}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
            );
          })}
        </div>
      </Section>

      {/* NAD+ */}
      <Section bg="cream">
        <SectionHeading
          eyebrow={c.nad.eyebrow}
          title={<Rich text={c.nad.title} />}
          intro={c.nad.intro}
        />
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
          {nadPhotos.map((m, i) => (
            <Reveal key={m.id} delay={i * 100} y={20}>
              <figure className="group aspect-[3/2] overflow-hidden rounded-2xl border border-border">
                {m.kind === "video" ? (
                  <video autoPlay muted loop playsInline preload="metadata" className={`size-full object-cover ${toneClass(c.photos.nad)}`} aria-label={c.photos.nad.alt}>
                    {m.mp4 && <source src={m.mp4} type="video/mp4" />}
                    {m.webm && <source src={m.webm} type="video/webm" />}
                  </video>
                ) : (
                  <img src={m.url} alt={c.photos.nad.alt} className={`${photoClass(c.photos.nad, "size-full")} transition-transform duration-500 group-hover:scale-105`} />
                )}
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-3">
          {c.nad.packages.map((n, i) => (
            <Reveal key={i} delay={i * 120} y={20}>
              <div
                className={`rounded-2xl border bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${n.featured ? "border-gold shadow-md md:scale-[1.03]" : "border-border"}`}
              >
                {n.featured && <p className="eyebrow text-gold">{c.nad.featuredLabel}</p>}
                <h3 className="mt-2 text-2xl">{n.name}</h3>
                <p className="mt-4 font-serif text-5xl text-navy">{n.price}</p>
                <GoldRule className="mx-auto mt-5" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Quotes */}
      <Section bg="navy">
        <SectionHeading
          eyebrow={c.quotes.eyebrow}
          title={<Rich text={c.quotes.title} em="font-serif italic text-blue-light" />}
          align="center"
          invert
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
          {c.quotes.items.map((q, i) => (
            <Reveal key={i} delay={i * 90} y={20}>
              <figure className="border-l-2 border-gold pl-6">
                <blockquote className="font-serif text-2xl italic leading-snug text-white md:text-3xl">
                  "{q.quote}"
                </blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.22em] text-gold">- {q.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
