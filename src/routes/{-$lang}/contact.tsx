import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/contact")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/contact", t.contact.seoTitle, t.contact.seoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.contact.title} intro={t.contact.intro} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <div><h2 className="text-xl">{t.contact.phone}</h2><a href={SITE.phoneHref} className="text-primary">{SITE.phone}</a> · <a href={whatsappLink(t.common.whatsappMsg)} target="_blank" rel="noreferrer" className="text-primary">{t.common.whatsapp}</a></div>
          <div><h2 className="text-xl">Email</h2><a href={`mailto:${SITE.email}`} className="text-primary">{SITE.email}</a></div>
          <div><h2 className="text-xl">Instagram</h2><a href={SITE.instagram} target="_blank" rel="noreferrer" className="text-primary">@tuktukpedrolisbon</a></div>
          <div><h2 className="text-xl">{t.contact.hoursTitle}</h2><p className="text-muted-foreground">{t.common.hours}</p></div>
          <div><h2 className="text-xl">{t.contact.meeting}</h2><p className="text-muted-foreground">{SITE.address}</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block rounded border border-primary px-4 py-2 text-sm text-primary">{t.common.viewMap}</a></div>
          <iframe title={t.contact.meeting} src={SITE.mapEmbed} loading="lazy" className="h-72 w-full rounded border border-border" />
        </div>
        <div><h2 className="mb-6 text-3xl">{t.contact.formTitle}</h2><RequestForm kind="contact" /></div>
      </section>
    </main>
  );
}
