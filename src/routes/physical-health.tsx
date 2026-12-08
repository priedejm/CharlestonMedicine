import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading, VideoHero, PhotoPlaceholder, GoldRule, Reveal } from "@/components/site/Primitives";
import { HeartBullet } from "@/components/site/HeartBullet";
import { useContent, useImage, useVideos } from "@/cms/SiteData";
import { photoWidth, toneClass } from "@/cms/photo";
import { Paras, Rich } from "@/cms/Rich";

export const Route = createFileRoute("/physical-health")({
  head: () => ({
    meta: [
      { title: "Physical Health | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Proactive, personalized internal medicine, chronic disease management, onsite labs, and wellness optimization in Charleston, SC." },
      { property: "og:title", content: "Physical Health - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Concierge-style primary care for the whole person." },
      { property: "og:url", content: "/physical-health" },
    ],
    links: [{ rel: "canonical", href: "/physical-health" }],
  }),
  component: PhysicalHealthPage,
});

function PhysicalHealthPage() {
  const c = useContent().physical;
  const heroClips = useVideos("physical-hero-video");
  const practitionerPatient = useImage("physical-photo-1");
  const drExamRoom = useImage("physical-photo-2");
  const clinicalTeam = useImage("physical-photo-3");
  const staffGroup = useImage("physical-photo-4");
  return (
    <>
      <VideoHero label="Charleston palmetto / waterway" height="min-h-[60vh]" clips={heroClips}>
        <p className="eyebrow text-gold">{c.hero.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl text-white md:text-7xl"><Rich text={c.hero.title} em="italic text-blue-light" /></h1>
        <p className="mt-5 max-w-xl text-white/85">{c.hero.body}</p>
      </VideoHero>

      <Section bg="white">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <p className="eyebrow text-blue">{c.intro.eyebrow}</p>
            <h2 className="mt-3 text-4xl md:text-5xl"><Rich text={c.intro.title} /></h2>
            <GoldRule className="mt-6" />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-navy/80">
              <Paras text={c.intro.body} />
            </div>
          </div>

          <div className="space-y-6">
            <figure className={`group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.intro.size)}`}>
              <img src={practitionerPatient} alt={c.photos.intro.alt} className={`w-full h-auto block ${toneClass(c.photos.intro)} transition-transform duration-500 group-hover:scale-105`} />
            </figure>
            <blockquote className="rounded-2xl border-l-4 border-gold bg-cream p-6 font-serif text-lg italic leading-relaxed text-navy">
              "{c.intro.quote}"
            </blockquote>
          </div>
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeading eyebrow={c.services.eyebrow} title={<Rich text={c.services.title} />} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.services.items.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 70} y={14} className="flex items-center gap-3 rounded-xl border border-border bg-white px-5 py-4 text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md">
              <HeartBullet className="size-6" />
              <span className="font-medium">{s}</span>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section bg="white">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <figure className={`group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.examRoom.size)}`}>
            <img src={drExamRoom} alt={c.photos.examRoom.alt} className={`w-full h-auto block ${toneClass(c.photos.examRoom)} transition-transform duration-500 group-hover:scale-105`} />
          </figure>
          <div className="space-y-6">
            <figure className={`group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.clinicalTeam.size)}`}>
              <img src={clinicalTeam} alt={c.photos.clinicalTeam.alt} className={`w-full h-auto block ${toneClass(c.photos.clinicalTeam)} transition-transform duration-500 group-hover:scale-105`} />
            </figure>
            <figure className={`group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(c.photos.staff.size)}`}>
              <img src={staffGroup} alt={c.photos.staff.alt} className={`w-full h-auto block ${toneClass(c.photos.staff)} transition-transform duration-500 group-hover:scale-105`} />
            </figure>
          </div>
        </div>
      </Section>
    </>
  );
}
