import { useState } from "react";
import { ArrowLeft, User, Mail, Phone, CreditCard, CalendarDays, Lock, CheckCircle2 } from "lucide-react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import TextField from "./text-field";
import Button from "./button";
import BookingSummary from "./booking-summary";
import { useSelectedStay } from "./stay-card";
import { useSearch, nightsBetween, formatDate, formatMoney } from "./search-bar";

type Form = { name: string; email: string; phone: string; card: string; expiry: string; cvc: string };
type Errors = Partial<Record<keyof Form, string>>;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter the lead guest's full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address";
  const phone = f.phone.replace(/\D/g, "");
  if (phone.length < 7 || phone.length > 15) e.phone = "Enter a phone number with country code";
  if (!/^\d{13,19}$/.test(f.card.replace(/\s/g, ""))) e.card = "Enter the 13–19 digit card number";
  const m = f.expiry.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) e.expiry = "Use MM/YY";
  else {
    const month = Number(m[1]);
    const year = 2000 + Number(m[2]);
    const now = new Date();
    if (month < 1 || month > 12) e.expiry = "Month must be 01–12";
    else if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) e.expiry = "This card has expired";
  }
  if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = "3 or 4 digits";
  return e;
}

const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export default function Checkout() {
  const stay = useSelectedStay();
  const s = useSearch();
  const nights = nightsBetween(s.checkIn, s.checkOut);
  const subtotal = stay.nightly * nights;
  const canBook = nights > 0 && s.guests <= stay.sleeps;

  const [form, setForm] = useState<Form>({ name: "", email: "", phone: "", card: "", expiry: "", cvc: "" });
  const [tried, setTried] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const errors = validate(form);
  const shown: Errors = tried ? errors : {};
  const set = (key: keyof Form, fmt?: (v: string) => string) => (v: string) =>
    setForm((f) => ({ ...f, [key]: fmt ? fmt(v) : v }));

  const submit = () => {
    setTried(true);
    if (canBook && Object.keys(errors).length === 0) setConfirmed(true);
  };

  if (confirmed) {
    const ref = `WF-${stay.id.slice(0, 4).toUpperCase()}${s.checkIn.replace(/-/g, "").slice(4)}`;
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <SiteHeader current="checkout" />
        <main className="mx-auto max-w-xl px-4 py-14 sm:px-6">
          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">Booking confirmed</h1>
            <p className="mt-2 text-slate-600">
              {stay.name}, {formatDate(s.checkIn)} – {formatDate(s.checkOut)}. Details are on their way to{" "}
              <span className="font-medium text-slate-900">{form.email.trim()}</span>.
            </p>
            <p className="mt-4 inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
              Booking reference {ref}
            </p>
          </div>
          <div className="mt-8">
            <BookingSummary />
          </div>
          <div className="mt-6 flex justify-center">
            <Button size="lg" go="home">Back to home</Button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader current="checkout" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <a
          href="#search-results"
          data-go="search-results"
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to results
        </a>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Confirm your booking</h1>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="space-y-6"
          >
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-semibold">Lead guest</h2>
              <p className="mt-1 text-sm text-slate-500">The property will use these details to get in touch.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <TextField label="Full name" placeholder="As shown on your ID" icon={User} autoComplete="name" value={form.name} onChange={set("name")} error={shown.name} />
                </div>
                <TextField label="Email" type="email" placeholder="you@example.com" icon={Mail} inputMode="email" autoComplete="email" value={form.email} onChange={set("email")} error={shown.email} />
                <TextField label="Phone" type="tel" placeholder="+65 •••• ••••" icon={Phone} inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} error={shown.phone} />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Payment</h2>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Lock className="h-3.5 w-3.5" />
                  Encrypted
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                <TextField label="Card number" placeholder="1234 5678 9012 3456" icon={CreditCard} inputMode="numeric" autoComplete="cc-number" value={form.card} onChange={set("card", formatCard)} error={shown.card} />
                <TextField label="Expiry" placeholder="MM/YY" icon={CalendarDays} inputMode="numeric" autoComplete="cc-exp" maxLength={5} value={form.expiry} onChange={set("expiry", formatExpiry)} error={shown.expiry} />
                <TextField label="CVC" placeholder="123" icon={Lock} inputMode="numeric" autoComplete="cc-csc" maxLength={4} value={form.cvc} onChange={set("cvc", (v) => v.replace(/\D/g, ""))} error={shown.cvc} />
              </div>
            </section>

            {tried && !canBook && (
              <p className="rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-800">
                {nights < 1 ? "Choose valid dates before booking." : `This stay sleeps ${stay.sleeps}. Go back and pick a larger place or fewer guests.`}
              </p>
            )}

            <Button type="submit" size="lg" fullWidth>
              Confirm booking · {formatMoney(subtotal)}
            </Button>
            <p className="text-center text-xs text-slate-500">Taxes and fees are confirmed before you're charged.</p>
          </form>

          <div className="order-first lg:sticky lg:top-24 lg:order-none">
            <BookingSummary />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
