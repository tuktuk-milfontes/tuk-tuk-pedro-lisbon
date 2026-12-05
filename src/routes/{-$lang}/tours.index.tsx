import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/tours/")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/tours", t.tours.seoTitle, t.tours.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.tours.title} intro={t.tours.intro} />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-3">
        {([["/{-$lang}/tours/alfama", t.tour1.name, t.tour1.short, `${t.tour1.duration} · ${t.tour1.price}`], ["/{-$lang}/tours/custom", t.tours.customName, t.tours.customShort, t.common.onRequest], ["/{-$lang}/tours/special", t.tours.specialName, t.tours.specialShort, t.common.onRequest]] as const).map(([to, name, text, meta]) => (
          <div key={to} className="flex flex-col overflow-hidden rounded border border-border bg-card">
            <Photo label={name} className="aspect-[4/3] rounded-none" />
            <div className="flex flex-1 flex-col p-6"><h2 className="text-2xl">{name}</h2><p className="mt-2 flex-1 text-sm text-muted-foreground">{text}</p>
              <p className="mt-4 text-sm font-medium text-primary">{meta}</p>
              <L to={to} className="mt-4 rounded bg-primary px-4 py-2 text-center text-sm text-primary-foreground">{t.common.details}</L></div>
          </div>
        ))}
      </section>
    </main>
  );
}
