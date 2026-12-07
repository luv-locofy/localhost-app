import { ArrowRight } from "lucide-react";
import { stays } from "./stay-card";
import { setSearch } from "./search-bar";

export type Destination = { name: string; country: string; tagline: string; gradient: string };

export const destinations: Destination[] = [
  { name: "Lisbon", country: "Portugal", tagline: "Hillside lanes and river light", gradient: "from-amber-400 via-orange-400 to-rose-500" },
  { name: "Kyoto", country: "Japan", tagline: "Temples, gardens and tea houses", gradient: "from-rose-400 via-pink-500 to-fuchsia-600" },
  { name: "Cape Town", country: "South Africa", tagline: "Mountain to ocean in a day", gradient: "from-sky-400 via-cyan-500 to-teal-600" },
  { name: "Mexico City", country: "Mexico", tagline: "Leafy streets and late dinners", gradient: "from-lime-500 via-emerald-500 to-teal-700" },
];

export default function DestinationCard({ destination = destinations[0] }: { destination?: Destination }) {
  const count = stays.filter((s) => s.city === destination.name).length;
  return (
    <button
      type="button"
      data-go="search-results"
      onClick={() => setSearch({ destination: destination.name })}
      className={`group relative flex h-56 w-full flex-col justify-end overflow-hidden rounded-2xl bg-linear-to-br ${destination.gradient} p-5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2`}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15" />
      <div className="absolute right-8 top-10 h-12 w-12 rounded-full bg-white/20" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-slate-900/50 to-transparent" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/80">{destination.country}</p>
        <h3 className="mt-1 text-2xl font-semibold text-white">{destination.name}</h3>
        <p className="mt-1 text-sm text-white/85">{destination.tagline}</p>
        <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
          {count} {count === 1 ? "stay" : "stays"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </p>
      </div>
    </button>
  );
}
