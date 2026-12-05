import { useState, type FormEvent, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/i18n";

type Kind = "booking" | "custom" | "contact";
const input = "w-full rounded border border-input bg-background px-3 py-2.5 text-foreground outline-hidden focus:border-primary";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm"><span className="mb-1.5 block text-muted-foreground">{label}</span>{children}</label>;
}

export function RequestForm({ kind }: { kind: Kind }) {
  const { t, lang } = useT();
  const f = t.form;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [pickup, setPickup] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (d.website) return; // honeypot
    setState("sending");
    const base = { name: d.name.slice(0, 150), email: d.email.slice(0, 200), site_language: lang };
    let res;
    if (kind === "booking") {
      res = await supabase.from("booking_requests").insert({
        ...base, phone: d.phone, tour: d.tour, preferred_date: d.date, preferred_time: d.time,
        passengers: Number(d.passengers), language: d.language, hotel_pickup: pickup,
        pickup_location: pickup ? d.pickup_location || null : null, notes: d.notes || null,
      });
    } else if (kind === "custom") {
      res = await supabase.from("custom_tour_requests").insert({
        ...base, phone: d.phone || null, duration: d.duration, places: d.places, preferred_date: d.date,
        passengers: Number(d.passengers), language: d.language, notes: d.notes || null,
      });
    } else {
      res = await supabase.from("contact_messages").insert({ ...base, phone: d.phone || null, message: d.message.slice(0, 4000) });
    }
    setState(res.error ? "error" : "ok");
  }

  if (state === "ok") {
    return (
      <div className="rounded border border-primary/30 bg-accent p-8">
        <h3 className="text-2xl text-primary">{f.successTitle}</h3>
        <p className="mt-3 text-foreground">{kind === "contact" ? f.contactSuccess : f.successText}</p>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {kind === "booking" && (
        <Field label={f.tour}>
          <select name="tour" required className={input}>
            <option>{t.tour1.name}</option><option>{t.tours.customName}</option><option>{t.tours.specialName}</option>
          </select>
        </Field>
      )}
      {kind === "custom" && <Field label={f.duration}><input name="duration" required maxLength={60} className={input} /></Field>}
      {kind !== "contact" && (
        <>
          <Field label={f.date}><input type="date" name="date" min={today} required className={input} /></Field>
          {kind === "booking" && <Field label={f.time}><input type="time" name="time" required className={input} /></Field>}
          <Field label={f.passengers}>
            <select name="passengers" required className={input}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select>
          </Field>
          <Field label={f.language}>
            <select name="language" required className={input}>{f.langOptions.map((l) => <option key={l}>{l}</option>)}</select>
          </Field>
        </>
      )}
      <Field label={f.name}><input name="name" required maxLength={150} className={input} /></Field>
      <Field label={f.email}><input type="email" name="email" required maxLength={200} className={input} /></Field>
      <Field label={f.phone}><input type="tel" name="phone" required={kind === "booking"} maxLength={40} className={input} /></Field>
      {kind === "booking" && (
        <Field label={f.pickup}>
          <div className="flex gap-4 py-2.5">
            <label className="flex items-center gap-2"><input type="radio" checked={pickup} onChange={() => setPickup(true)} />{f.yes}</label>
            <label className="flex items-center gap-2"><input type="radio" checked={!pickup} onChange={() => setPickup(false)} />{f.no}</label>
          </div>
        </Field>
      )}
      {kind === "booking" && pickup && <Field label={f.pickupLocation}><input name="pickup_location" maxLength={200} className={input} /></Field>}
      {kind === "custom" && <div className="sm:col-span-2"><Field label={f.places}><textarea name="places" required rows={3} maxLength={1000} className={input} /></Field></div>}
      <div className="sm:col-span-2">
        {kind === "contact"
          ? <Field label={f.message}><textarea name="message" required rows={5} maxLength={4000} className={input} /></Field>
          : <Field label={f.notes}><textarea name="notes" rows={3} maxLength={2000} className={input} /></Field>}
      </div>
      <div className="sm:col-span-2">
        {state === "error" && <p className="mb-3 text-sm text-destructive">{f.error}</p>}
        <button disabled={state === "sending"} className="rounded bg-primary px-8 py-3 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
          {state === "sending" ? f.sending : kind === "contact" ? f.send : f.submit}
        </button>
        <p className="mt-3 text-xs text-muted-foreground">{f.privacy}</p>
      </div>
    </form>
  );
}
