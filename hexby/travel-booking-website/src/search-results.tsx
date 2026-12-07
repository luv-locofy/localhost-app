import { useState } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import SearchBar, { useSearch, setSearch, nightsBetween, formatDate } from "./search-bar";
import StayCard, { stays, stayTypes } from "./stay-card";
import type { StayType } from "./stay-card";
import FilterChip from "./filter-chip";
import EmptyState from "./empty-state";

type Sort = "recommended" | "price-asc" | "price-desc";

export default function SearchResults() {
  const s = useSearch();
  const [type, setType] = useState<StayType | "All">("All");
  const [sort, setSort] = useState<Sort>("recommended");

  const q = s.destination.trim().toLowerCase();
  const matching = stays.filter(
    (st) =>
      (!q || [st.city, st.country, st.area, st.name].some((f) => f.toLowerCase().includes(q))) &&
      st.sleeps >= s.guests
  );
  const filtered = matching.filter((st) => type === "All" || st.type === type);
  const results =
    sort === "recommended"
      ? filtered
      : [...filtered].sort((a, b) => (sort === "price-asc" ? a.nightly - b.nightly : b.nightly - a.nightly));

  const nights = nightsBetween(s.checkIn, s.checkOut);
  const place = s.destination.trim() || "all destinations";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader current="search-results" />

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <SearchBar key={`${s.destination}|${s.checkIn}|${s.checkOut}|${s.guests}`} variant="compact" />
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {results.length} {results.length === 1 ? "stay" : "stays"} in {place}
          </h1>
          <p className="text-sm text-slate-500">
            {formatDate(s.checkIn)} – {formatDate(s.checkOut)} · {nights} {nights === 1 ? "night" : "nights"} · {s.guests}{" "}
            {s.guests === 1 ? "guest" : "guests"}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Type of place">
            <FilterChip label="All" count={matching.length} active={type === "All"} onClick={() => setType("All")} />
            {stayTypes.map((t) => (
              <FilterChip
                key={t}
                label={t}
                count={matching.filter((st) => st.type === t).length}
                active={type === t}
                onClick={() => setType(t)}
              />
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="mt-6 space-y-4">
          {results.length > 0 ? (
            results.map((st) => <StayCard key={st.id} stay={st} layout="row" />)
          ) : matching.length > 0 ? (
            <EmptyState
              title={`No ${type.toLowerCase()} stays here`}
              description="Other types of place are available for these dates."
              actionLabel="Show all types"
              onAction={() => setType("All")}
            />
          ) : (
            <EmptyState
              title="No stays match your search"
              description={`Nothing in “${s.destination || "anywhere"}” sleeps ${s.guests} ${s.guests === 1 ? "guest" : "guests"}. Try another destination or fewer guests.`}
              actionLabel="Search all destinations"
              onAction={() => setSearch({ destination: "" })}
            />
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
