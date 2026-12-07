import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useSyncExternalStore } from "react";
import { MapPin, Users } from "lucide-react";
import AmenityBadge from "./amenity-badge.js";
import Button from "./button.js";
import StayPhoto from "./stay-photo.js";
import { useSearch, nightsBetween, formatMoney } from "./search-bar.js";
export const stayTypes = ["Hotel", "Apartment", "House", "Guesthouse"];
export const stays = [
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
const listeners = new Set();
function subscribe(cb) {
    listeners.add(cb);
    return () => {
        listeners.delete(cb);
    };
}
export function selectStay(id) {
    selectedId = id;
    listeners.forEach((l) => l());
}
export function useSelectedStay() {
    const id = useSyncExternalStore(subscribe, () => selectedId, () => selectedId);
    return stays.find((s) => s.id === id) ?? stays[0];
}
export default function StayCard({ stay = stays[0], layout = "row" }) {
    const { checkIn, checkOut, guests } = useSearch();
    const nights = nightsBetween(checkIn, checkOut);
    const row = layout === "row";
    const tooSmall = guests > stay.sleeps;
    return (_jsxs("article", { "data-hexby-source": "stay-card:65:5", className: `flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-900/5 ${row ? "sm:flex-row" : ""}`, children: [_jsx(StayPhoto, { gradient: stay.gradient, type: stay.type, label: stay.name, className: `h-44 w-full shrink-0 ${row ? "sm:h-auto sm:w-60" : ""}` }), _jsxs("div", { "data-hexby-source": "stay-card:71:7", className: "flex flex-1 flex-col gap-3 p-5", children: [_jsxs("div", { "data-hexby-source": "stay-card:72:9", children: [_jsx("p", { "data-hexby-source": "stay-card:73:11", className: "text-xs font-semibold uppercase tracking-wide text-teal-700", children: stay.type }), _jsx("h3", { "data-hexby-source": "stay-card:74:11", className: "mt-1 text-lg font-semibold text-slate-900", children: stay.name }), _jsxs("p", { "data-hexby-source": "stay-card:75:11", className: "mt-0.5 flex items-center gap-1 text-sm text-slate-500", children: [_jsx(MapPin, { className: "h-3.5 w-3.5 shrink-0" }), stay.area, ", ", stay.city] })] }), _jsx("div", { "data-hexby-source": "stay-card:80:9", className: "flex flex-wrap gap-1.5", children: stay.amenities.map((a) => (_jsx(AmenityBadge, { label: a }, a))) }), _jsxs("div", { "data-hexby-source": "stay-card:85:9", className: "mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4", children: [_jsxs("div", { "data-hexby-source": "stay-card:86:11", children: [_jsxs("p", { "data-hexby-source": "stay-card:87:13", className: "text-lg font-semibold text-slate-900", children: [formatMoney(stay.nightly), _jsx("span", { "data-hexby-source": "stay-card:89:15", className: "text-sm font-normal text-slate-500", children: " / night" })] }), nights > 0 && (_jsxs("p", { "data-hexby-source": "stay-card:92:15", className: "text-xs text-slate-500", children: [formatMoney(stay.nightly * nights), " for ", nights, " ", nights === 1 ? "night" : "nights"] })), _jsxs("p", { "data-hexby-source": "stay-card:96:13", className: `mt-1 flex items-center gap-1 text-xs ${tooSmall ? "font-medium text-amber-700" : "text-slate-500"}`, children: [_jsx(Users, { className: "h-3.5 w-3.5" }), "Sleeps ", stay.sleeps] })] }), _jsx(Button, { go: "checkout", onClick: () => selectStay(stay.id), children: "Book" })] })] })] }));
}
