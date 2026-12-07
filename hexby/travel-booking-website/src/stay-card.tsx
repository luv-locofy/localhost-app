import { useSyncExternalStore } from "react";
import { MapPin, Users } from "lucide-react";
import AmenityBadge from "./amenity-badge";
import Button from "./button";
import StayPhoto from "./stay-photo";
import { useSearch, nightsBetween, formatMoney } from "./search-bar";

export type StayType = "Hotel" | "Apartment" | "House" | "Guesthouse";

export type Stay = {
  id: string;
  name: string;
  city: string;
  country: string;
  area: string;
  type: StayType;
  sleeps: number;
  nightly: number;
  amenities: string[];
  gradient: string;
};

export const stayTypes: StayType[] = ["Hotel", "Apartment", "House", "Guesthouse"];

export const stays: Stay[] = [
  { id: "casa-miradouro", name: "Casa do Miradouro", city: "Lisbon", country: "Portugal", area: "Alfama", type: "Guesthouse", sleeps: 2, nightly: 142, amenities: ["Wi-Fi", "Breakfast", "River view"], gradient: "from-amber-200 via-orange-200 to-rose-300" },
  { id: "rua-nova-lofts", name: "Rua Nova Lofts", city: "Lisbon", country: "Portugal", area: "Cais do Sodré", type: "Apartment", sleeps: 4, nightly: 188, amenities: ["Wi-Fi", "Kitchen", "Washer"], gradient: "from-sky-200 via-indigo-200 to-violet-300" },
  { id: "belem-garden", name: "Hotel Belém Garden", city: "Lisbon", country: "Portugal", area: "Belém", type: "Hotel", sleeps: 2, nightly: 210, amenities: ["Wi-Fi", "Pool", "Breakfast"], gradient: "from-emerald-200 via-teal-200 to-cyan-300" },
  { id: "gion-machiya", name: "Gion Machiya House", city: "Kyoto", country: "Japan", area: "Gion", type: "House", sleeps: 5, nightly: 265, amenities: ["Kitchen", "Garden", "Wi-Fi"], gradient: "from-rose-200 via-pink-200 to-fuchsia-300" },
  { id: "arashiyama-inn", name: "Arashiyama Riverside Inn", city: "Kyoto", country: "Japan", area: "Arashiyama", type: "Hotel", sleeps: 2, nightly: 320, amenities: ["Breakfast", "Hot spring", "River view"], gradient: "from-lime-200 via-emerald-200 to-teal-300" },
  { id: "kamogawa-guesthouse", name: "Kamogawa Guesthouse", city: "Kyoto", country: "Japan", area: "Demachiyanagi", type: "Guesthouse", sleeps: 3, nightly: 118, amenities: ["Wi-Fi", "Breakfast", "River view"], gradient: "from-violet-200 via-purple-200 to-fuchsia-300" },
  { id: "camps-bay-villa", name: "Camps Bay Ocean Villa", city: "Cape Town", country: "South Africa", area: "Camps Bay", type: "House", sleeps: 8, nightly: 540, amenities: ["Pool", "Ocean view", "Parking"], gradient: "from-cyan-200 via-sky-200 to-blue-300" },
  { id: "bo-kaap-studio", name: "Bo-Kaap Studio", city: "Cape Town", country: "South Africa", area: "Bo-Kaap", type: "Apartment", sleeps: 2, nightly: 96, amenities: ["Wi-Fi", "Kitchen", "Air conditioning"], gradient: "from-yellow-200 via-amber-200 to-orange-300" },
  { id: "roma-norte-suites", name: "Roma Norte Suites", city: "Mexico City", country: "Mexico", area: "Roma Norte", type: "Hotel", sleeps: 3, nightly: 128, amenities: ["Wi-Fi", "Breakfast", "Air conditioning"], gradient: "from-orange-200 via-rose-200 to-pink-300" },
  { id: "coyoacan-courtyard", name: "Coyoacán Courtyard Home", city: "Mexico City", country: "Mexico", area: "Coyoacán", type: "House", sleeps: 6, nightly: 175, amenities: ["Kitchen", "Garden", "Parking"], gradient: "from-teal-200 via-emerald-200 to-lime-300" },
];

let selectedId = stays[0].id;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function selectStay(id: string) {
  selectedId = id;
  listeners.forEach((l) => l());
}

export function useSelectedStay(): Stay {
  const id = useSyncExternalStore(subscribe, () => selectedId, () => selectedId);
  return stays.find((s) => s.id === id) ?? stays[0];
}

export default function StayCard({ stay = stays[0], layout = "row" }: { stay?: Stay; layout?: "row" | "stacked" }) {
  const { checkIn, checkOut, guests } = useSearch();
  const nights = nightsBetween(checkIn, checkOut);
  const row = layout === "row";
  const tooSmall = guests > stay.sleeps;

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-900/5 ${
        row ? "sm:flex-row" : ""
      }`}
    >
      <StayPhoto gradient={stay.gradient} type={stay.type} label={stay.name} className={`h-44 w-full shrink-0 ${row ? "sm:h-auto sm:w-60" : ""}`} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{stay.type}</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">{stay.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {stay.area}, {stay.city}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {stay.amenities.map((a) => (
            <AmenityBadge key={a} label={a} />
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-lg font-semibold text-slate-900">
              {formatMoney(stay.nightly)}
              <span className="text-sm font-normal text-slate-500"> / night</span>
            </p>
            {nights > 0 && (
              <p className="text-xs text-slate-500">
                {formatMoney(stay.nightly * nights)} for {nights} {nights === 1 ? "night" : "nights"}
              </p>
            )}
            <p className={`mt-1 flex items-center gap-1 text-xs ${tooSmall ? "font-medium text-amber-700" : "text-slate-500"}`}>
              <Users className="h-3.5 w-3.5" />
              Sleeps {stay.sleeps}
            </p>
          </div>
          <Button go="checkout" onClick={() => selectStay(stay.id)}>
            Book
          </Button>
        </div>
      </div>
    </article>
  );
}
