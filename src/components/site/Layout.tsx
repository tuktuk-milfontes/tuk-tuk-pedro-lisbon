import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, Phone, Mail, Instagram, MapPin } from "lucide-react";
import { LANGS, LANG_LABEL, langParams, useT, type Lang } from "@/lib/i18n";
import { SITE, whatsappLink } from "@/lib/site";

export type Path =
  | "/{-$lang}" | "/{-$lang}/about" | "/{-$lang}/tours" | "/{-$lang}/tours/alfama" | "/{-$lang}/tours/custom"
  | "/{-$lang}/tours/special" | "/{-$lang}/fleet" | "/{-$lang}/gallery" | "/{-$lang}/reviews" | "/{-$lang}/booking"
  | "/{-$lang}/contact" | "/{-$lang}/terms" | "/{-$lang}/privacy" | "/{-$lang}/cookies";

export function L({ to, children, className, lang }: { to: Path; children: ReactNode; className?: string; lang?: Lang }) {
  const { lang: cur } = useT();
  return <Link to={to} params={langParams(lang ?? cur)} className={className}>{children}</Link>;
}

function useNav() {
  const { t } = useT();
  return [
    ["/{-$lang}", t.nav.home], ["/{-$lang}/about", t.nav.about], ["/{-$lang}/tours", t.nav.tours],
    ["/{-$lang}/fleet", t.nav.fleet], ["/{-$lang}/gallery", t.nav.gallery], ["/{-$lang}/reviews", t.nav.reviews],
    ["/{-$lang}/contact", t.nav.contact],
  ] as [Path, string][];
}

export function Header() {
  const { t, lang } = useT();
  const nav = useNav();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <L to="/{-$lang}" className="font-serif text-2xl font-semibold text-primary">Tuktukpedro<span className="text-foreground">lisbon</span></L>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map(([to, label]) => (
            <L key={to} to={to} className="text-sm text-muted-foreground transition-colors hover:text-primary">{label}</L>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1 text-xs sm:flex">
            {LANGS.map((l) => (
              <L key={l} to="/{-$lang}" lang={l} className={`px-1.5 py-1 ${l === lang ? "font-semibold text-primary" : "text-muted-foreground"}`}>{LANG_LABEL[l]}</L>
            ))}
          </div>
          <L to="/{-$lang}/booking" className="hidden rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:inline-block">{t.nav.bookNow}</L>
          <button aria-label={t.nav.menu} className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-5 py-4 lg:hidden" onClick={() => setOpen(false)}>
          {nav.map(([to, label]) => <L key={to} to={to} className="block py-2 text-foreground">{label}</L>)}
          <L to="/{-$lang}/booking" className="mt-3 block rounded bg-primary px-4 py-2 text-center text-primary-foreground">{t.nav.bookNow}</L>
          <div className="mt-4 flex gap-3 text-sm">
            {LANGS.map((l) => <L key={l} to="/{-$lang}" lang={l} className={l === lang ? "font-semibold text-primary" : "text-muted-foreground"}>{LANG_LABEL[l]}</L>)}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useT();
  const nav = useNav();
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <p className="font-serif text-2xl">{SITE.name}</p>
          <p className="mt-3 text-sm opacity-80">{t.footer.tagline}</p>
          <p className="mt-3 text-sm opacity-80">RNAAT {SITE.rnaat}</p>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest opacity-60">{t.footer.navigation}</p>
          {nav.map(([to, label]) => <L key={to} to={to} className="block py-1 text-sm opacity-90 hover:opacity-100">{label}</L>)}
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-3 text-xs uppercase tracking-widest opacity-60">{t.nav.contact}</p>
          <a href={SITE.phoneHref} className="flex items-center gap-2"><Phone className="size-4" />{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2"><Mail className="size-4" />{SITE.email}</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2"><Instagram className="size-4" />@tuktukpedrolisbon</a>
          <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2"><MapPin className="size-4" />{SITE.address}</a>
        </div>
        <div className="space-y-1 text-sm">
          <p className="mb-3 text-xs uppercase tracking-widest opacity-60">{t.footer.legal}</p>
          <L to="/{-$lang}/terms" className="block py-1">{t.footer.terms}</L>
          <L to="/{-$lang}/privacy" className="block py-1">{t.footer.privacy}</L>
          <L to="/{-$lang}/cookies" className="block py-1">{t.footer.cookies}</L>
          <a href={SITE.complaints} target="_blank" rel="noreferrer" className="block py-1">{t.footer.complaints}</a>
        </div>
      </div>
      <p className="border-t border-navy-foreground/15 py-6 text-center text-xs opacity-60">© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}</p>
    </footer>
  );
}

export function WhatsAppButton() {
  const { t } = useT();
  return (
    <a href={whatsappLink(t.common.whatsappMsg)} target="_blank" rel="noreferrer" aria-label={t.common.whatsapp}
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition-transform hover:scale-105">
      <MessageCircle className="size-7" />
    </a>
  );
}

export function CookieNotice() {
  const { t } = useT();
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(localStorage.getItem("cookie-ok") !== "1"); }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-xl rounded border border-border bg-card p-4 text-sm shadow-lg sm:bottom-5">
      <p className="text-foreground">{t.cookie.text} <L to="/{-$lang}/cookies" className="text-primary underline">{t.cookie.more}</L></p>
      <button onClick={() => { localStorage.setItem("cookie-ok", "1"); setShow(false); }} className="mt-3 rounded bg-primary px-4 py-1.5 text-primary-foreground">{t.cookie.ok}</button>
    </div>
  );
}

export function PageHero({ kicker, title, intro }: { kicker?: string; title: string; intro?: string }) {
  return (
    <section className="photo-placeholder px-5 py-24 text-navy-foreground">
      <div className="mx-auto max-w-4xl text-center">
        {kicker && <p className="text-xs uppercase tracking-[0.3em] opacity-80">{kicker}</p>}
        <h1 className="mt-3 text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg opacity-90">{intro}</p>}
      </div>
    </section>
  );
}

export function Photo({ label, className = "" }: { label: string; className?: string }) {
  const { t } = useT();
  return (
    <div className={`photo-placeholder relative flex items-end overflow-hidden rounded p-4 text-navy-foreground ${className}`}>
      <span className="text-sm">{label}</span>
      <span className="absolute right-3 top-3 rounded bg-background/20 px-2 py-0.5 text-[10px] uppercase tracking-wider">{t.common.placeholder}</span>
    </div>
  );
}
