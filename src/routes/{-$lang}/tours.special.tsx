import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/tours/special")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/tours/special", `${t.tours.specialName} | Tuktukpedrolisbon`, t.tours.specialSeoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.tours.specialName} intro={t.tours.specialText} />
      <section className="mx-auto max-w-4xl px-5 py-20">
        <div className="grid gap-4 sm:grid-cols-2">{t.tours.specialItems.map((i) => <div key={i} className="rounded border border-border p-6 font-serif text-xl">{i}</div>)}</div>
        <L to="/{-$lang}/contact" className="mt-10 inline-block rounded bg-primary px-6 py-3 text-primary-foreground">{t.tours.specialCta}</L>
      </section>
    </main>
  );
}
