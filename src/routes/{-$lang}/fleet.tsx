import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/fleet")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/fleet", t.fleet.seoTitle, t.fleet.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.fleet.title} intro={t.fleet.intro} />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-4xl">TukTuk Factory Limo</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2"><Photo label={t.fleet.exterior} className="aspect-[4/3]" /><Photo label={t.fleet.interior} className="aspect-[4/3]" /></div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{t.fleet.specs.map(([h, x]) => <div key={h} className="border-t-2 border-primary pt-4"><h3 className="text-xl">{h}</h3><p className="mt-2 text-sm text-muted-foreground">{x}</p></div>)}</div>
        <p className="mx-auto mt-14 max-w-2xl text-center text-lg text-muted-foreground">{t.fleet.comfort}</p>
      </section>
    </main>
  );
}
