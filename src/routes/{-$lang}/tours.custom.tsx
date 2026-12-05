import { createFileRoute } from "@tanstack/react-router";
import { dict, toLang, useT } from "@/lib/i18n";
import { seo } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";
import { L, PageHero, Photo } from "@/components/site/Layout";
import { RequestForm } from "@/components/site/Forms";

void SITE; void whatsappLink; void L; void Photo; void RequestForm;

export const Route = createFileRoute("/{-$lang}/tours/custom")({
  head: ({ params }) => {
    const t = dict[toLang(params.lang)];
    return seo(params.lang, "/tours/custom", `${t.tours.customName} | Tuktukpedrolisbon`, t.tours.customSeoDesc);
  },
  component: Page,
});

function Page() {
  const { t } = useT();
  return (
    <main>
      <PageHero title={t.tours.customTitle} intro={t.tours.customText} />
      <section className="mx-auto max-w-3xl px-5 py-20"><RequestForm kind="custom" /></section>
    </main>
  );
}
