import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/about")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/about", t.about.seoTitle, t.about.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.about.title} intro={t.about.intro} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <Photo label="Pedro Azevedo Lemos" className="aspect-[4/5]" />
        <div className="space-y-10">
          <div><h2 className="text-3xl">{t.about.storyTitle}</h2><p className="mt-3 text-muted-foreground">{t.about.storyText}</p></div>
          <div><h2 className="text-3xl">{t.about.philosophyTitle}</h2><p className="mt-3 text-muted-foreground">{t.about.philosophyText}</p></div>
          <div><h2 className="text-3xl">{t.about.languagesTitle}</h2><p className="mt-3 text-muted-foreground">{t.common.langList}</p></div>
          <div className="rounded border border-border bg-secondary p-6"><h2 className="text-2xl">{t.about.certTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm">{t.about.certItems.map((c) => <li key={c}>✓ {c}</li>)}</ul></div>
        </div>
      </section>
    </main>
  );
}
