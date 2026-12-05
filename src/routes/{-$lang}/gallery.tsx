import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { PageHero, Photo } from "@/components/site/Layout";

export const Route = createFileRoute("/{-$lang}/gallery")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/gallery", t.gallery.seoTitle, t.gallery.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  const [cat, setCat] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const items = t.gallery.cats.flatMap((c) => [1, 2].map((n) => ({ c, id: `${c} ${n}` })));
  return (
    <main>
      <PageHero title={t.gallery.title} intro={t.gallery.intro} />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap gap-2">
          {[null, ...t.gallery.cats].map((c) => (
            <button key={c ?? "all"} onClick={() => setCat(c)} className={`rounded border px-4 py-1.5 text-sm ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c ?? t.gallery.all}</button>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.filter((i) => !cat || i.c === cat).map((i) => (
            <button key={i.id} onClick={() => setOpen(i.id)} className="text-left"><Photo label={i.c} className="aspect-square" /></button>
          ))}
        </div>
        <h2 className="mt-16 text-3xl">{t.gallery.video}</h2>
        <p className="mt-2 text-muted-foreground">{t.gallery.videoSoon}</p>
      </section>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-6" onClick={() => setOpen(null)}>
          <div className="w-full max-w-3xl"><Photo label={open} className="aspect-[4/3]" />
            <button className="mt-4 text-navy-foreground">{t.gallery.close}</button></div>
        </div>
      )}
    </main>
  );
}
