import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/{-$lang}/privacy")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/privacy", `${t.legal.privacyTitle} | Tuktukpedrolisbon`, t.legal.privacyTitle);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.legal.privacyTitle} />
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-muted-foreground">
        <p className="rounded bg-accent px-4 py-2 text-sm text-accent-foreground">{t.legal.draft}</p>
        {t.legal.privacyBody.map((p) => <p key={p}>{p}</p>)}
      </section>
    </main>
  );
}
