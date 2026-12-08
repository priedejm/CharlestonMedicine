import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  Brain,
  Sparkles,
  Droplet,
  Star,
  Clock,
  FlaskConical,
  PhoneCall,
  UserCheck,
} from "lucide-react";
import { Section, SectionHeading, VideoHero, CtaButton, GoldRule, PhotoPlaceholder, Reveal } from "@/components/site/Primitives";
import { HeartBullet } from "@/components/site/HeartBullet";
import { WhiteGloveBanner } from "@/components/site/WhiteGloveBanner";
import { useContent, useImage, useVideos } from "@/cms/SiteData";
import { photoWidth, toneClass } from "@/cms/photo";
import { Rich, telHref } from "@/cms/Rich";
import { SmartLink } from "@/cms/SmartLink";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Brand heart that satisfies the lucide-style icon signature used across SERVICES/WHY.
const BrandHeart = ({ className }: { className?: string; strokeWidth?: number }) => (
  <HeartBullet className={className} />
);


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charleston Medicine and Behavioral Health | Whole-Person Care in Charleston" },
      {
        name: "description",
        content:
          "Integrated primary care, behavioral health, women's health, and wellness — welcoming patients across the Charleston area.",
      },
      { property: "og:title", content: "Charleston Medicine and Behavioral Health | Whole-Person Care in Charleston" },
      {
        property: "og:description",
        content:
          "Integrated primary care, behavioral health, women's health, and wellness — welcoming patients across the Charleston area.",
      },
      { property: "og:url", content: "https://charlestonmedicine.com/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

// Icons stay in code; they pair with the editable items by position (and cycle if more are added).
const SERVICE_ICONS = [BrandHeart, Stethoscope, Brain, Sparkles, Droplet];
const WHY_ICONS = [UserCheck, Clock, FlaskConical, PhoneCall];

function HomePage() {
  const { home, site } = useContent();
  const heroClips = useVideos("home-hero-video");
  const teamPhoto = useImage("home-team-photo");
  const h = home.hero;
  return (
    <>
      <VideoHero label="Charleston aerial / waterway" clips={heroClips}>
        <p className="eyebrow text-gold">{h.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] text-white md:text-7xl">
          <Rich text={h.title} em="italic text-blue-light" />
          {h.titleAccent && <span className="block italic text-blue-light">{h.titleAccent}</span>}
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/85 md:text-lg">
          {h.body}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <CtaButton variant="gold" to="/new-patients">{h.ctaLabel}</CtaButton>
          <CtaButton variant="white-outline" href={telHref(site.contact.phone)}>
            {h.callPrefix} {site.contact.phone}
          </CtaButton>
        </div>
      </VideoHero>

      {/* Team photo */}
      <Section bg="cream">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-blue">{home.teamPhoto.eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl"><Rich text={home.teamPhoto.title} /></h2>
        </div>
        <figure className={`mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm ${photoWidth(home.photos.team.size)}`}>
          <img
            src={teamPhoto}
            alt={home.photos.team.alt}
            className={`w-full h-auto block ${toneClass(home.photos.team)}`}
          />
        </figure>
      </Section>


      {/* Services */}
      <Section bg="white">
        <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <SectionHeading
            eyebrow={home.services.eyebrow}
            title={<Rich text={home.services.title} />}
          />
          <p className="text-navy/70 md:text-right">
            {home.services.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {home.services.items.map(({ title, link, blurb }, i) => {
            const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
            return (
            <Reveal key={i} delay={i * 90} y={20}>
              <SmartLink
                to={link}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
              >
                <div className="grid size-12 place-items-center rounded-full border border-navy/15 text-navy transition group-hover:border-gold group-hover:text-gold">
                  <Icon className="size-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">{blurb}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.18em] text-blue transition-all group-hover:gap-2 group-hover:text-gold">
                  {home.services.learnMore} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </SmartLink>
            </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Why us */}
      <Section bg="cream">
        <SectionHeading
          eyebrow={home.why.eyebrow}
          title={<Rich text={home.why.title} />}
          align="center"
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {home.why.items.map(({ title }, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length];
            return (
            <Reveal key={i} delay={i * 120} y={18} className="text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-white text-navy ring-1 ring-navy/10 transition-transform duration-500 hover:scale-105">
                <Icon className="size-5" strokeWidth={1.5} />
              </div>
              <p className="mx-auto mt-5 max-w-[18ch] text-base leading-snug text-navy">{title}</p>
            </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 5-star trust banner */}
      <section className="bg-navy py-20 text-white">
        <Reveal className="container-x text-center">
          <div className="flex justify-center gap-1.5 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-6 fill-gold" strokeWidth={1} />
            ))}
          </div>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl text-white md:text-4xl">
            <Rich text={home.banner.title} />
          </h2>
          <GoldRule className="mx-auto mt-8" />
        </Reveal>
      </section>

      {/* Reviews */}
      <Section bg="white">
        <SectionHeading
          eyebrow={home.reviews.eyebrow}
          title={<Rich text={home.reviews.title} />}
          align="center"
        />
        <ReviewsCarousel reviews={home.reviews.items} />

      </Section>

      {/* Team preview */}
      <Section bg="cream">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionHeading eyebrow={home.teamPreview.eyebrow} title={<Rich text={home.teamPreview.title} />} />
          <Link to="/team" className="text-sm font-medium uppercase tracking-[0.18em] text-blue hover:text-gold">
            {home.teamPreview.linkLabel}
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {home.teamPreview.members.map((m, i) => (
            <Reveal key={i} delay={i * 120} y={20}>
              <h3 className="text-2xl">{m.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-navy/70">{m.title}</p>
            </Reveal>
          ))}
        </div>
      </Section>



      <WhiteGloveBanner />
    </>
  );
}

function ReviewsCarousel({ reviews }: { reviews: { name: string; body: string }[] }) {
  const autoplay = useRef(Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }));
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay.current]);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
    onSelect();
  }, [emblaApi]);

  return (
    <div className="mt-14">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4 first:pl-0 md:basis-1/2 lg:basis-1/3"
            >
              <figure className="flex h-full flex-col rounded-2xl border border-navy/15 bg-white p-7 shadow-sm">
                <blockquote className="flex-1 text-sm leading-relaxed text-navy/85">
                  "{r.body}"
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4 text-sm font-medium uppercase tracking-[0.18em] text-blue">
                  - {r.name}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous reviews"
          className="grid size-10 place-items-center rounded-full border border-navy/20 text-navy transition hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <div className="flex gap-2">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === selected ? "w-8 bg-blue" : "w-3 bg-navy/20 hover:bg-navy/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next reviews"
          className="grid size-10 place-items-center rounded-full border border-navy/20 text-navy transition hover:border-gold hover:text-gold"
        >
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
