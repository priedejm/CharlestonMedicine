import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Stethoscope, FlaskConical, Heart, Pill, Droplets, PillBottle, MessageSquare, Check, X } from "lucide-react";
import { Section, SectionHeading, GoldRule, CtaButton, Reveal } from "@/components/site/Primitives";
import { HeartBullet } from "@/components/site/HeartBullet";
import { useContent } from "@/cms/SiteData";
import { safeHref } from "@/cms/SmartLink";
import { Paras, Rich, telHref } from "@/cms/Rich";

export const Route = createFileRoute("/access-plan")({
  head: () => ({
    meta: [
      { title: "Access Plan | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "The Charleston Medicine Access Plan (CMAP) - a direct-pay membership access plan for patients without insurance. CMAP is not insurance." },
      { property: "og:title", content: "Access Plan (CMAP) - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "A direct-pay membership access plan for patients without insurance." },
      { property: "og:url", content: "/access-plan" },
    ],
    links: [{ rel: "canonical", href: "/access-plan" }],
  }),
  component: AccessPlanPage,
});

const INCLUDED_ICONS = [Stethoscope, Heart, Pill, FlaskConical, Droplets, PillBottle];

function AccessPlanPage() {
  const { access: c, site } = useContent();
  const SIGN_UP_HREF = safeHref(c.signUpUrl);
  const textHref = telHref(site.contact.text, "sms");
  return (
    <>
      <Section bg="cream" className="pt-28 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-blue">{c.hero.eyebrow}</p>
          <h1 className="mt-3 text-5xl md:text-6xl">
            <Rich text={c.hero.title} em="not-italic text-blue" />
          </h1>
          <GoldRule className="mx-auto mt-6" />
          <p className="mt-6 text-base leading-relaxed text-navy/80 md:text-lg">
            {c.hero.body}
          </p>
          <div className="mx-auto mt-8 flex max-w-xl items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-left">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold" />
            <p className="text-sm leading-relaxed text-navy/85">
              <span className="font-medium">{c.hero.noticeBold}</span> {c.hero.noticeText}
            </p>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <CtaButton variant="gold" href={SIGN_UP_HREF} target="_blank" rel="noopener noreferrer">{c.hero.signUpLabel}</CtaButton>
            <CtaButton variant="navy-outline" href={textHref}>
              <MessageSquare className="size-4" /> {c.hero.textPrefix} {site.contact.text}
            </CtaButton>
          </div>
        </div>
      </Section>

      {/* What is CMAP */}
      <Section bg="white">
        <SectionHeading eyebrow={c.what.eyebrow} title={<Rich text={c.what.title} />} />
        <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-navy/80">
          <Paras text={c.what.body} />
        </div>
      </Section>

      {/* What's included */}
      <Section bg="cream">
        <SectionHeading eyebrow={c.included.eyebrow} title={<Rich text={c.included.title} />} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.included.items.map((item, i) => {
            const shades = ["bg-blue-light/50", "bg-blue-light/70", "bg-blue/70 text-white", "bg-navy text-white"];
            const shade = shades[i % shades.length];
            const dark = i % shades.length >= 2;
            const Icon = INCLUDED_ICONS[i % INCLUDED_ICONS.length];
            return (
              <Reveal key={i} delay={i * 90} y={20}>
                <div className={`group rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${shade}`}>
                  <div className={`grid size-12 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${dark ? "bg-white/15 text-white" : "border border-navy/15 text-navy"}`}>
                    <Icon className="size-5" strokeWidth={1.5} />
                  </div>
                  <h3 className={`mt-5 text-xl ${dark ? "text-white" : "text-navy"}`}>{item.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/85" : "text-navy/75"}`}>{item.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-7">
            <h3 className="text-lg text-navy">{c.included.preferredTitle}</h3>
            <GoldRule className="mt-3" />
            <ul className="mt-5 space-y-3">
              {c.included.preferred.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-navy/80">
                  <HeartBullet className="mt-0.5 size-5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-navy/50">{c.included.preferredFootnote}</p>
          </div>
          <div className="rounded-2xl bg-navy/5 p-7">
            <h3 className="text-lg text-navy">{c.included.notIncludedTitle}</h3>
            <GoldRule className="mt-3" />
            <ul className="mt-5 space-y-3">
              {c.included.notIncluded.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-navy/70">
                  <X className="mt-0.5 size-4 shrink-0 text-navy/40" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Membership tiers */}
      <Section bg="white">
        <SectionHeading eyebrow={c.tiers.eyebrow} title={<Rich text={c.tiers.title} />} align="center" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-navy/70">
          {c.tiers.intro}
        </p>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {c.tiers.items.map((t, i) => (
            <Reveal key={i} delay={i * 120} y={20}>
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/15 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="border-b border-navy bg-navy px-7 py-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl text-white">{t.name}</h3>
                    {t.tag && <span className="rounded-full bg-gold/90 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-navy">{t.tag}</span>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-7 py-8">
                  <p className="flex items-baseline gap-1">
                    <span className="font-serif text-5xl text-navy">{t.price}</span>
                    <span className="text-sm text-navy/60">{c.tiers.perMonth}</span>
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
                  <div className="mt-auto pt-8">
                    <CtaButton variant="navy-outline" href={SIGN_UP_HREF} target="_blank" rel="noopener noreferrer" className="w-full">{c.tiers.ctaLabel}</CtaButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="cream">
        <SectionHeading eyebrow={c.faq.eyebrow} title={<Rich text={c.faq.title} />} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {c.faq.items.map((f, i) => (
            <Reveal key={i} delay={(i % 4) * 80} y={18}>
              <div className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${i % 2 === 0 ? "bg-blue-light/40" : "bg-white"}`}>
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                  <h3 className="text-base font-medium text-navy">{f.q}</h3>
                </div>
                <p className="mt-3 pl-7 text-sm leading-relaxed text-navy/75">{f.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Closing CTA */}
      <section className="bg-navy py-20 text-white">
        <Reveal y={28} className="container-x text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl text-white md:text-4xl">
            <Rich text={c.closing.title} em="font-serif italic text-blue-light" />
          </h2>
          <GoldRule className="mx-auto mt-8" />
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <CtaButton variant="gold" href={SIGN_UP_HREF} target="_blank" rel="noopener noreferrer">{c.closing.signUpLabel}</CtaButton>
            <CtaButton variant="white-outline" href={textHref}>
              <MessageSquare className="size-4" /> {c.closing.textPrefix} {site.contact.text} {c.closing.textSuffix}
            </CtaButton>
          </div>
          <p className="mx-auto mt-8 max-w-xl text-xs text-white/60">
            {c.closing.disclaimer}
          </p>
        </Reveal>
      </section>
    </>
  );
}
