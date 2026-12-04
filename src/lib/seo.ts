import { HTML_LANG, LANGS, type Lang, toLang } from "./i18n";
import { SITE } from "./site";

function urlFor(lang: Lang, path: string) {
  const p = path === "/" ? "" : path;
  return `${SITE.url}${lang === "pt" ? "" : `/${lang}`}${p}` || SITE.url;
}

/** Per-page title, description, Open Graph, canonical and hreflang links. */
export function seo(rawLang: unknown, path: string, title: string, description: string) {
  const lang = toLang(rawLang);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: HTML_LANG[lang] },
      { property: "og:url", content: urlFor(lang, path) },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: urlFor(lang, path) },
      ...LANGS.map((l) => ({ rel: "alternate", hrefLang: HTML_LANG[l], href: urlFor(l, path) })),
      { rel: "alternate", hrefLang: "x-default", href: urlFor("pt", path) },
    ],
  };
}
