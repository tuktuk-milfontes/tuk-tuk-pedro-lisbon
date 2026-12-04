import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/", t.home.seoTitle, t.home.seoDesc);
  },
  component: Home,
});

function Home() {
  const { t } = useT();
  return (
    <main className="min-h-screen bg-background">
      <section className="photo-placeholder flex min-h-[80vh] items-center px-6 text-navy-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em]">{SITE.name}</p>
          <h1 className="mt-4 text-5xl md:text-7xl">Lisbon Premium Private Tours</h1>
          <p className="mt-6 text-lg">{t.home.heroSub}</p>
          <a href={whatsappLink(t.common.whatsappMsg)} className="mt-8 inline-block rounded bg-primary px-6 py-3 text-primary-foreground">
            {t.home.ctaBook}
          </a>
          <p className="mt-6 text-sm">{t.common.certifiedGuide} · RNAAT {SITE.rnaat} · {t.common.electric} · {t.common.upTo6}</p>
        </div>
      </section>
    </main>
  );
}
