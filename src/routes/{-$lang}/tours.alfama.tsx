import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/tours/alfama")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/tours/alfama", `${t.tour1.name} | Tuktukpedrolisbon`, t.tour1.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero kicker={t.common.private} title={t.tour1.name} intro={t.tour1.short} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.tour1.long}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {([[t.tour1.route, t.tour1.routeItems], [t.tour1.features, t.tour1.featureItems], [t.tour1.included, t.tour1.includedItems], [t.tour1.notIncluded, t.tour1.notIncludedItems]] as const).map(([h, items]) => (
              <div key={h}><h2 className="text-2xl">{h}</h2><ul className="mt-3 space-y-1 text-sm text-muted-foreground">{items.map((i) => <li key={i}>— {i}</li>)}</ul></div>
            ))}
          </div>
        </div>
        <aside className="h-fit space-y-4 rounded border border-border bg-secondary p-6 text-sm">
          <p><span className="text-muted-foreground">{t.common.duration}:</span> {t.tour1.duration}</p>
          <p><span className="text-muted-foreground">{t.common.price}:</span> <span className="font-serif text-2xl">{t.tour1.price}</span></p>
          <p className="text-xs text-muted-foreground">{t.common.priceNote}</p>
          <p><span className="text-muted-foreground">{t.common.capacity}:</span> {t.common.upTo6}</p>
          <p><span className="text-muted-foreground">{t.common.languages}:</span> {t.common.langList}</p>
          <p><span className="text-muted-foreground">{t.tour1.availability}:</span> {t.common.hours}</p>
          <p><span className="text-muted-foreground">{t.common.meeting}:</span> {SITE.address}</p>
          <L to="/{-$lang}/booking" className="block rounded bg-primary px-4 py-3 text-center text-primary-foreground">{t.nav.bookNow}</L>
        </aside>
      </section>
    </main>
  );
}
