import { createFileRoute } from "@tanstack/react-router";
import { Section, GoldRule, Reveal } from "@/components/site/Primitives";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { resolveImage, useContent, useImage, useMediaList } from "@/cms/SiteData";
import { Paras, Rich } from "@/cms/Rich";
import { photoClass, photoWidth, toneClass } from "@/cms/photo";
import type { Content } from "@/content/defaults";

function GroupPhotoSlideshow() {
  const GROUP_PHOTOS = useMediaList("team-group");
  const opts = useContent().team.photos.group;
  const count = GROUP_PHOTOS.length;
  const [idx, setIdx] = useState(0);
  const active = count ? idx % count : 0;
  const activeIsVideo = GROUP_PHOTOS[active]?.kind === "video";
  // Photos advance every 5 seconds; a video advances when it finishes playing.
  useEffect(() => {
    if (count < 2 || activeIsVideo) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % count), 5000);
    return () => clearTimeout(t);
  }, [count, active, activeIsVideo]);
  if (!count) return null;
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-cream ${photoWidth(opts.size)}`}>
      {GROUP_PHOTOS.map((m, i) =>
        m.kind === "video" ? (
          // Only the showing video is mounted, so hidden ones don't play in the background.
          i === active && (
            <video
              key={m.id}
              autoPlay
              muted
              playsInline
              loop={count < 2}
              onEnded={() => setIdx((n) => (n + 1) % count)}
              className={`block h-auto w-full ${toneClass(opts)}`}
              aria-label={opts.alt}
            >
              {m.mp4 && <source src={m.mp4} type="video/mp4" />}
              {m.webm && <source src={m.webm} type="video/webm" />}
            </video>
          )
        ) : (
          <img
            key={m.id}
            src={m.url}
            alt={opts.alt}
            className={cn(
              "w-full h-auto block transition-opacity duration-[1500ms] ease-in-out",
              toneClass(opts),
              i === active ? "opacity-100" : "hidden",
            )}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ),
      )}
      <div className="flex justify-center gap-2 py-3">
        {GROUP_PHOTOS.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${GROUP_PHOTOS[i].kind === "video" ? "video" : "photo"} ${i + 1}`}
            onClick={() => setIdx(i)}
            className={cn(
              "size-2 rounded-full shadow transition-colors duration-300",
              i === active ? "bg-navy" : "bg-navy/30 hover:bg-navy/50",
            )}
          />
        ))}
      </div>
    </div>
  );
}



export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "The Team | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Meet the providers and staff of Charleston Medicine and Behavioral Health on James Island." },
      { property: "og:title", content: "The Team - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Concierge medicine providers and team." },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  const c = useContent().team;
  const ownerBg = useImage("team-owner-bg");
  return (
    <>
      <Section bg="cream" className="pt-28 md:pt-32">
        <div className="text-center">
          <p className="eyebrow text-blue">{c.hero.eyebrow}</p>
          <h1 className="mt-3 text-5xl md:text-6xl"><Rich text={c.hero.title} /></h1>
          <GoldRule className="mx-auto mt-6" />
        </div>
        <div className="mt-14">
          <GroupPhotoSlideshow />
        </div>
      </Section>

      <Section bg="white">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {c.members.map((m, i) => (
            <Reveal key={i} delay={(i % 3) * 100} y={24}>
              <TeamMemberCard member={m} ownerBg={m.ownerBackground ? ownerBg : undefined} ownerBgTone={toneClass(c.photos.ownerBg)} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

function TeamMemberCard({
  member,
  ownerBg,
  ownerBgTone,
}: {
  member: Content["team"]["members"][number];
  ownerBg?: string;
  ownerBgTone?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const photo = resolveImage(member.photo);
  return (
    <button
      type="button"
      onClick={() => setExpanded((v) => !v)}
      aria-pressed={expanded}
      className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border text-left"
    >
      {/* Its own layer so black & white can apply to the background alone. */}
      {ownerBg && (
        <div aria-hidden className={`absolute inset-0 bg-cover bg-center ${ownerBgTone ?? ""}`} style={{ backgroundImage: `url(${ownerBg})` }} />
      )}
      {photo ? (
        <img
          src={photo}
          alt={`${member.name} - portrait`}
          className={`${photoClass(member, "relative size-full")} transition-transform duration-500 group-hover:scale-[1.03]`}
          loading="lazy"
        />
      ) : (
        <div className="relative size-full bg-gradient-to-br from-blue-light/60 to-cream" />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent p-5 pt-16">
        <h3 className="text-lg text-white">{member.name}</h3>
        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-blue-light">{member.title}</p>
      </div>

      <div
        className={cn(
          "absolute inset-0 z-10 flex flex-col overflow-y-auto bg-navy/95 p-7 opacity-0 transition-opacity duration-300",
          "md:group-hover:opacity-100",
          expanded && "opacity-100",
        )}
      >
        <h3 className="text-2xl text-white">{member.name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-blue-light">{member.title}</p>
        <GoldRule className="mt-3" />
        <div className="mt-4 space-y-3 text-base leading-relaxed text-white/85">
          <Paras text={member.bio} />
        </div>
      </div>
    </button>
  );
}
