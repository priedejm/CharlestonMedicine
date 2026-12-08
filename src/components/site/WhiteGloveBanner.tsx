import { Reveal, GoldRule, CtaButton } from "@/components/site/Primitives";
import { useContent, useImage } from "@/cms/SiteData";
import { focusClass, toneClass } from "@/cms/photo";

export function WhiteGloveBanner() {
  const { site } = useContent();
  const w = site.whiteGlove;
  const ph = site.photos.whiteGlove;
  // "Middle" keeps the original framing (subject on the right on phones).
  const fit = ph.showWholePhoto
    ? "object-contain"
    : `object-cover ${ph.focus === "center" ? "object-[80%_center] md:object-center" : focusClass(ph.focus)}`;
  const wordmark = useImage("site-logo");
  const whiteGlove = useImage("white-glove");
  return (
    <section className="relative isolate overflow-hidden bg-gold/25">
      <div className="absolute bottom-6 right-6 z-10 hidden rounded-full bg-white p-3 shadow-lg ring-1 ring-navy/10 md:block">
        <img src={wordmark} alt={site.contact.name} className="h-9 w-auto md:h-11" />
      </div>
      <Reveal y={28} className="flex flex-col md:flex-row md:items-center">
        <div className="relative aspect-[16/11] w-full overflow-hidden md:aspect-[58/31] md:w-[58%]">
          <img
            src={whiteGlove}
            alt={ph.alt}
            className={`absolute inset-0 size-full ${fit} ${toneClass(ph)}`}
          />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center md:items-start md:px-14 md:py-24 md:text-left">
          <h2 className="font-serif text-5xl italic text-blue md:text-7xl">{w.title}</h2>
          <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-navy/60 md:text-xs">
            {w.byline}
          </p>
          <GoldRule className="mx-auto mt-6 md:mx-0" />
          <p className="mx-auto mt-6 max-w-sm text-sm text-navy/70 md:mx-0 md:text-base">
            {w.body}
          </p>
          <div className="mt-8 flex justify-center md:justify-start">
            <CtaButton variant="gold" to="/new-patients">{w.ctaLabel}</CtaButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
