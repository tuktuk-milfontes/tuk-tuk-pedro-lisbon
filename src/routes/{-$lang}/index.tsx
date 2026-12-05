import { createFileRoute } from "@tanstack/react-router";
import { Star, ShieldCheck, Users, Zap, BadgeCheck } from "lucide-react";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { L, Photo } from "@/components/site/Layout";

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/", t.home.seoTitle, t.home.seoDesc);
  },
  component: Home,
});

function Home() {
  const { t } = useT();
  const h = t.home;
  const badges = [[BadgeCheck, t.common.certifiedGuide], [ShieldCheck, `RNAAT ${SITE.rnaat}`], [Users, t.common.private], [Zap, t.common.electric], [Users, t.common.upTo6]] as const;
  return (
    <main>
      <section className="photo-placeholder flex min-h-[85vh] items-center px-6 text-navy-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] opacity-80">{SITE.name}</p>
          <h1 className="mt-5 text-5xl leading-tight md:text-7xl">Lisbon Premium Private Tours</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">{h.heroSub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <L to="/{-$lang}/booking" className="rounded bg-background px-7 py-3 font-medium text-primary hover:bg-background/90">{h.ctaBook}</L>
            <L to="/{-$lang}/tours" className="rounded border border-navy-foreground/50 px-7 py-3 hover:bg-navy-foreground/10">{h.ctaTours}</L>
          </div>
        </div>
      </section>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-4 px-5 py-6 text-sm text-secondary-foreground">
          {badges.map(([Icon, label]) => <span key={label} className="flex items-center gap-2"><Icon className="size-4 text-primary" />{label}</span>)}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">{h.expKicker}</p>
          <h2 className="mt-3 text-4xl md:text-5xl">{h.expTitle}</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{h.expText}</p>
        </div>
        <Photo label="Alfama" className="aspect-[4/5]" />
      </section>
      <section className="bg-secondary px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Photo label={t.tour1.name} className="aspect-[4/3]" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">{h.featuredKicker}</p>
            <h2 className="mt-3 text-4xl">{t.tour1.name}</h2>
            <p className="mt-4 text-muted-foreground">{t.tour1.short}</p>
            <div className="mt-6 flex gap-8 text-sm">
              <div><p className="text-muted-foreground">{t.common.duration}</p><p className="font-serif text-2xl">{t.tour1.duration}</p></div>
              <div><p className="text-muted-foreground">{t.common.price}</p><p className="font-serif text-2xl">{t.tour1.price}</p></div>
              <div><p className="text-muted-foreground">{t.common.capacity}</p><p className="font-serif text-2xl">6</p></div>
            </div>
            <L to="/{-$lang}/tours/alfama" className="mt-8 inline-block rounded bg-primary px-6 py-3 text-primary-foreground">{h.discoverTour}</L>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-primary">{h.whyKicker}</p>
        <h2 className="mt-3 text-center text-4xl">{h.whyTitle}</h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.map(([title, text]) => (
            <div key={title} className="border-t-2 border-primary pt-5"><h3 className="text-xl">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></div>
          ))}
        </div>
      </section>
      <section className="bg-navy px-5 py-24 text-navy-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Photo label="Pedro Azevedo Lemos" className="aspect-square" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] opacity-70">{h.guideKicker}</p>
            <h2 className="mt-3 text-4xl">Pedro Azevedo Lemos</h2>
            <p className="mt-5 leading-relaxed opacity-85">{h.guideText}</p>
            <L to="/{-$lang}/about" className="mt-8 inline-block rounded border border-navy-foreground/50 px-6 py-3">{h.guideCta}</L>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">{h.reviewsKicker}</p>
        <div className="mt-4 flex justify-center gap-1 text-primary">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-6 fill-current" />)}</div>
        <p className="mt-4 text-lg text-muted-foreground">{h.reviewsText}</p>
        <L to="/{-$lang}/reviews" className="mt-6 inline-block text-primary underline underline-offset-4">{h.reviewsCta}</L>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">{h.galleryKicker}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.gallery.cats.slice(0, 4).map((c) => <Photo key={c} label={c} className="aspect-square" />)}
        </div>
        <L to="/{-$lang}/gallery" className="mt-6 inline-block text-primary underline underline-offset-4">{h.galleryCta}</L>
      </section>
      <section className="photo-placeholder px-5 py-24 text-center text-navy-foreground">
        <h2 className="text-4xl md:text-5xl">{h.finalTitle}</h2>
        <L to="/{-$lang}/booking" className="mt-8 inline-block rounded bg-background px-8 py-3 font-medium text-primary">{h.finalCta}</L>
      </section>
    </main>
  );
}
