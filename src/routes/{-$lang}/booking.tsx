import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/booking")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/booking", t.booking.seoTitle, t.booking.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.booking.title} intro={t.booking.intro} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[2fr_1fr]">
        <RequestForm kind="booking" />
        <aside className="h-fit rounded border border-border bg-secondary p-6">
          <h2 className="text-2xl">{t.booking.conditionsTitle}</h2>
          <dl className="mt-4 space-y-3 text-sm">{t.booking.conditions.map(([k, v]) => <div key={k}><dt className="font-medium">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>)}</dl>
        </aside>
      </section>
    </main>
  );
}
