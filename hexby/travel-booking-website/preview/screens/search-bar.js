import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useSyncExternalStore } from "react";
import { MapPin, CalendarDays, Users, Search } from "lucide-react";
import TextField from "./text-field.js";
import Button from "./button.js";
let searchState = {
    destination: "",
    checkIn: "2027-03-12",
    checkOut: "2027-03-16",
    guests: 2,
};
const listeners = new Set();
function subscribe(cb) {
    listeners.add(cb);
    return () => {
        listeners.delete(cb);
    };
}
export function setSearch(patch) {
    searchState = { ...searchState, ...patch };
    listeners.forEach((l) => l());
}
export function useSearch() {
    return useSyncExternalStore(subscribe, () => searchState, () => searchState);
}
export function nightsBetween(checkIn, checkOut) {
    if (!checkIn || !checkOut)
        return 0;
    const diff = (new Date(checkOut + "T00:00:00").getTime() - new Date(checkIn + "T00:00:00").getTime()) / 86400000;
    return diff > 0 ? Math.round(diff) : 0;
}
export function formatDate(value) {
    if (!value)
        return "";
    return new Date(value + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
export function formatMoney(amount) {
    return "$" + amount.toLocaleString("en-US");
}
function validate(d) {
    const e = {};
    if (!d.checkIn)
        e.checkIn = "Choose a check-in date";
    if (!d.checkOut)
        e.checkOut = "Choose a check-out date";
    else if (d.checkIn && nightsBetween(d.checkIn, d.checkOut) < 1)
        e.checkOut = "Check-out must be after check-in";
    const g = Number(d.guests);
    if (!d.guests || !Number.isInteger(g) || g < 1)
        e.guests = "Add at least 1 guest";
    else if (g > 16)
        e.guests = "Up to 16 guests per booking";
    return e;
}
export default function SearchBar({ variant = "hero" }) {
    const s = useSearch();
    const [draft, setDraft] = useState({
        destination: s.destination,
        checkIn: s.checkIn,
        checkOut: s.checkOut,
        guests: String(s.guests),
    });
    const [tried, setTried] = useState(false);
    const errors = validate(draft);
    const valid = Object.keys(errors).length === 0;
    const shown = tried ? errors : {};
    const update = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));
    const submit = () => {
        setTried(true);
        if (valid) {
            setSearch({
                destination: draft.destination.trim(),
                checkIn: draft.checkIn,
                checkOut: draft.checkOut,
                guests: Number(draft.guests),
            });
        }
    };
    return (_jsxs("form", { "data-hexby-source": "search-bar:96:5", onSubmit: (e) => {
            e.preventDefault();
            submit();
        }, className: `grid gap-3 rounded-2xl bg-white p-4 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_0.7fr_auto] md:items-start ${variant === "hero" ? "shadow-xl shadow-slate-900/15 sm:p-5" : "border border-slate-200"}`, children: [_jsx("div", { "data-hexby-source": "search-bar:105:7", className: "sm:col-span-2 md:col-span-1", children: _jsx(TextField, { label: "Destination", placeholder: "Anywhere", value: draft.destination, onChange: update("destination"), icon: MapPin }) }), _jsx(TextField, { label: "Check-in", type: "date", placeholder: "Add date", value: draft.checkIn, onChange: update("checkIn"), icon: CalendarDays, error: shown.checkIn }), _jsx(TextField, { label: "Check-out", type: "date", placeholder: "Add date", value: draft.checkOut, min: draft.checkIn, onChange: update("checkOut"), icon: CalendarDays, error: shown.checkOut }), _jsx(TextField, { label: "Guests", type: "number", placeholder: "2", min: "1", inputMode: "numeric", value: draft.guests, onChange: update("guests"), icon: Users, error: shown.guests }), _jsx("div", { "data-hexby-source": "search-bar:111:7", className: "sm:col-span-2 md:col-span-1 md:pt-[22px]", children: _jsxs(Button, { type: "submit", size: "lg", fullWidth: true, go: valid ? "search-results" : undefined, children: [_jsx(Search, { className: "h-4 w-4" }), "Search"] }) })] }));
}
