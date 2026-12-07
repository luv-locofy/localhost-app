import { MapPin, AlertTriangle, ArrowRight, Moon, Users } from "lucide-react";
import { useSelectedStay } from "./stay-card";
import { useSearch, nightsBetween, formatMoney } from "./search-bar";

function dayParts(value: string) {
  if (!value) return { weekday: "—", day: "—", month: "" };
  const d = new Date(value + "T00:00:00");
  return {
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
    day: d.toLocaleDateString("en-US", { day: "2-digit" }),
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
  };
}

export default function BookingSummary() {
  const stay = useSelectedStay();
  const s = useSearch();
  const nights = nightsBetween(s.checkIn, s.checkOut);
  const subtotal = stay.nightly * nights;
  const tooSmall = s.guests > stay.sleeps;
  const inDay = dayParts(s.checkIn);
  const outDay = dayParts(s.checkOut);

  return (
    <aside className="relative overflow-hidden rounded-3xl bg-teal-900 text-white shadow-xl shadow-teal-900/20">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-700/50" />
      <div className="absolute -left-10 top-24 h-24 w-24 rounded-full bg-cyan-500/10" />

      <div className="relative p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal-100">{stay.type}</span>
          <span className="text-xs font-medium uppercase tracking-widest text-teal-200">Your stay</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold leading-tight">{stay.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-teal-100/80">
          <MapPin className="h-3.5 w-3.5" />
          {stay.area}, {stay.city}, {stay.country}
        </p>

        <div className="mt-6 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">Check-in</p>
            <p className="mt-1 font-mono text-4xl font-bold tracking-tight">{inDay.day}</p>
            <p className="text-sm font-medium text-teal-100">{inDay.month} · {inDay.weekday}</p>
          </div>
          <div className="flex flex-1 flex-col items-center px-2">
            <div className="flex w-full items-center gap-1 text-teal-300">
              <span className="h-px flex-1 border-t border-dashed border-teal-400/60" />
              <ArrowRight className="h-4 w-4" />
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-teal-100">
              <Moon className="h-3 w-3" />
              {nights} {nights === 1 ? "night" : "nights"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">Check-out</p>
            <p className="mt-1 font-mono text-4xl font-bold tracking-tight">{outDay.day}</p>
            <p className="text-sm font-medium text-teal-100">{outDay.month} · {outDay.weekday}</p>
          </div>
        </div>

        <p className={`mt-5 inline-flex items-center gap-1.5 text-sm ${tooSmall ? "font-semibold text-amber-300" : "text-teal-100"}`}>
          <Users className="h-4 w-4" />
          {s.guests} {s.guests === 1 ? "guest" : "guests"} · sleeps {stay.sleeps}
        </p>
        {tooSmall && (
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-400/15 p-3 text-xs font-medium text-amber-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            This stay sleeps {stay.sleeps}. Choose a larger place or fewer guests.
          </p>
        )}
      </div>

      <div className="relative flex items-center">
        <span className="absolute -left-3 h-6 w-6 rounded-full bg-slate-50" />
        <span className="mx-5 h-px flex-1 border-t-2 border-dashed border-teal-700" />
        <span className="absolute -right-3 h-6 w-6 rounded-full bg-slate-50" />
      </div>

      <div className="relative space-y-2 p-6 text-sm">
        <div className="flex justify-between gap-3 text-teal-100">
          <span>{formatMoney(stay.nightly)} × {nights} {nights === 1 ? "night" : "nights"}</span>
          <span className="text-white">{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between gap-3 text-teal-100">
          <span>Taxes and fees</span>
          <span className="text-teal-200">To be confirmed</span>
        </div>
        <div className="flex items-end justify-between gap-3 pt-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-200">Total before taxes</span>
          <span className="font-mono text-3xl font-bold">{formatMoney(subtotal)}</span>
        </div>
      </div>
    </aside>
  );
}
