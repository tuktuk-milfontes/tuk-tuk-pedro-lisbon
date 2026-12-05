import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/reviews")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/reviews", t.reviews.seoTitle, t.reviews.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.reviews.title} />
      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="font-serif text-7xl text-primary">{t.reviews.rating}</p>
        <p className="mt-2 text-2xl text-primary">★★★★★</p>
        <p className="mt-2 text-lg">{t.reviews.count}</p>
        <p className="mt-4 text-sm text-muted-foreground">{t.reviews.note}</p>
        <a href={SITE.googleReviews} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded bg-primary px-6 py-3 text-primary-foreground">{t.reviews.cta}</a>
        <h2 className="mt-20 text-3xl">{t.reviews.testimonials}</h2>
        <p className="mt-3 text-muted-foreground">{t.reviews.testimonialsSoon}</p>
      </section>
    </main>
  );
}
