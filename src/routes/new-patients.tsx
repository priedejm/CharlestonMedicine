import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Section, SectionHeading, GoldRule, CtaButton, Reveal } from "@/components/site/Primitives";
import { LeadForm } from "@/components/site/LeadForm";
import { useContent } from "@/cms/SiteData";
import { Paras, Rich, telHref } from "@/cms/Rich";

export const Route = createFileRoute("/new-patients")({
  head: () => ({
    meta: [
      { title: "New Patients | Charleston Medicine and Behavioral Health" },
      { name: "description", content: "Now accepting new patients for primary care, concierge membership, and behavioral health on James Island, Charleston." },
      { property: "og:title", content: "New Patients - Charleston Medicine and Behavioral Health" },
      { property: "og:description", content: "Schedule your complimentary welcome visit." },
      { property: "og:url", content: "/new-patients" },
    ],
    links: [{ rel: "canonical", href: "/new-patients" }],
  }),
  component: NewPatientsPage,
});

function NewPatientsPage() {
  const { newPatients: c, site } = useContent();
  const phoneHref = telHref(site.contact.phone);
  return (
    <>
      <Section bg="cream" className="pt-28 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-blue">{c.hero.eyebrow}</p>
          <h1 className="mt-3 text-5xl md:text-6xl"><Rich text={c.hero.title} /></h1>
          <GoldRule className="mx-auto mt-6" />
          <p className="mt-6 text-base leading-relaxed text-navy/80 md:text-lg">
            {c.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton variant="gold" href="#welcome-visit">{c.hero.ctaPrimary}</CtaButton>
            <CtaButton variant="navy-outline" href={phoneHref}>
              <Phone className="size-4" /> {c.hero.callPrefix} {site.contact.phone}
            </CtaButton>
          </div>
        </div>
      </Section>

      <Section bg="white">
        <SectionHeading eyebrow={c.steps.eyebrow} title={<Rich text={c.steps.title} />} align="center" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {c.steps.items.map((s, i) => {
            const shades = ["bg-blue-light/50", "bg-blue-light/70", "bg-blue/70 text-white"];
            const dark = i % 3 === 2;
            const n = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={i} delay={i * 110} y={20}>
                <div className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${shades[i % 3]}`}>
                  <p className={`font-serif text-5xl ${dark ? "text-white/70" : "text-navy/30"}`}>{n}</p>
                  <h3 className={`mt-3 text-2xl ${dark ? "text-white" : "text-navy"}`}>{s.title}</h3>
                  <GoldRule className="mt-4" />
                  <p className={`mt-5 text-sm leading-relaxed ${dark ? "text-white/85" : "text-navy/75"}`}>{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section bg="cream" id="welcome-visit">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-blue">{c.welcome.eyebrow}</p>
            <h2 className="mt-3 text-4xl md:text-5xl"><Rich text={c.welcome.title} /></h2>
            <GoldRule className="mt-6" />
            <p className="mt-6 text-base leading-relaxed text-navy/80">
              {c.welcome.body}{" "}
              {c.welcome.phonePrompt && (
                <>
                  {c.welcome.phonePrompt}{" "}
                  <a className="text-blue underline-offset-4 hover:underline" href={phoneHref}>{site.contact.phone}</a>.
                </>
              )}
            </p>
          </div>
          <div className="rounded-3xl border border-navy/15 bg-white p-7 shadow-sm md:p-10">
            <LeadForm />
          </div>
        </div>
      </Section>
    </>
  );
}
