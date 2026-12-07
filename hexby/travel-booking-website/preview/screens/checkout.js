import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowLeft, User, Mail, Phone, CreditCard, CalendarDays, Lock, CheckCircle2 } from "lucide-react";
import SiteHeader from "./site-header.js";
import SiteFooter from "./site-footer.js";
import TextField from "./text-field.js";
import Button from "./button.js";
import BookingSummary from "./booking-summary.js";
import { useSelectedStay } from "./stay-card.js";
import { useSearch, nightsBetween, formatDate, formatMoney } from "./search-bar.js";
function validate(f) {
    const e = {};
    if (f.name.trim().length < 2)
        e.name = "Enter the lead guest's full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
        e.email = "Enter a valid email address";
    const phone = f.phone.replace(/\D/g, "");
    if (phone.length < 7 || phone.length > 15)
        e.phone = "Enter a phone number with country code";
    if (!/^\d{13,19}$/.test(f.card.replace(/\s/g, "")))
        e.card = "Enter the 13–19 digit card number";
    const m = f.expiry.match(/^(\d{2})\s*\/\s*(\d{2})$/);
    if (!m)
        e.expiry = "Use MM/YY";
    else {
        const month = Number(m[1]);
        const year = 2000 + Number(m[2]);
        const now = new Date();
        if (month < 1 || month > 12)
            e.expiry = "Month must be 01–12";
        else if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1))
            e.expiry = "This card has expired";
    }
    if (!/^\d{3,4}$/.test(f.cvc))
        e.cvc = "3 or 4 digits";
    return e;
}
const formatCard = (v) => v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
export default function Checkout() {
    const stay = useSelectedStay();
    const s = useSearch();
    const nights = nightsBetween(s.checkIn, s.checkOut);
    const subtotal = stay.nightly * nights;
    const canBook = nights > 0 && s.guests <= stay.sleeps;
    const [form, setForm] = useState({ name: "", email: "", phone: "", card: "", expiry: "", cvc: "" });
    const [tried, setTried] = useState(false);
    const [confirmed, setConfirmed] = useState(false);
    const errors = validate(form);
    const shown = tried ? errors : {};
    const set = (key, fmt) => (v) => setForm((f) => ({ ...f, [key]: fmt ? fmt(v) : v }));
    const submit = () => {
        setTried(true);
        if (canBook && Object.keys(errors).length === 0)
            setConfirmed(true);
    };
    if (confirmed) {
        const ref = `WF-${stay.id.slice(0, 4).toUpperCase()}${s.checkIn.replace(/-/g, "").slice(4)}`;
        return (_jsxs("div", { "data-hexby-source": "checkout:63:7", className: "min-h-screen bg-slate-50 text-slate-900", children: [_jsx(SiteHeader, { current: "checkout" }), _jsxs("main", { "data-hexby-source": "checkout:65:9", className: "mx-auto max-w-xl px-4 py-14 sm:px-6", children: [_jsxs("div", { "data-hexby-source": "checkout:66:11", className: "text-center", children: [_jsx("span", { "data-hexby-source": "checkout:67:13", className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700", children: _jsx(CheckCircle2, { className: "h-8 w-8" }) }), _jsx("h1", { "data-hexby-source": "checkout:70:13", className: "mt-4 text-3xl font-semibold tracking-tight", children: "Booking confirmed" }), _jsxs("p", { "data-hexby-source": "checkout:71:13", className: "mt-2 text-slate-600", children: [stay.name, ", ", formatDate(s.checkIn), " \u2013 ", formatDate(s.checkOut), ". Details are on their way to", " ", _jsx("span", { "data-hexby-source": "checkout:73:15", className: "font-medium text-slate-900", children: form.email.trim() }), "."] }), _jsxs("p", { "data-hexby-source": "checkout:75:13", className: "mt-4 inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200", children: ["Booking reference ", ref] })] }), _jsx("div", { "data-hexby-source": "checkout:79:11", className: "mt-8", children: _jsx(BookingSummary, {}) }), _jsx("div", { "data-hexby-source": "checkout:82:11", className: "mt-6 flex justify-center", children: _jsx(Button, { size: "lg", go: "home", children: "Back to home" }) })] }), _jsx(SiteFooter, {})] }));
    }
    return (_jsxs("div", { "data-hexby-source": "checkout:92:5", className: "min-h-screen bg-slate-50 text-slate-900", children: [_jsx(SiteHeader, { current: "checkout" }), _jsxs("main", { "data-hexby-source": "checkout:94:7", className: "mx-auto max-w-6xl px-4 py-8 sm:px-6", children: [_jsxs("a", { "data-hexby-source": "checkout:95:9", href: "#search-results", "data-go": "search-results", className: "inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600", children: [_jsx(ArrowLeft, { className: "h-4 w-4" }), "Back to results"] }), _jsx("h1", { "data-hexby-source": "checkout:103:9", className: "mt-3 text-2xl font-semibold tracking-tight sm:text-3xl", children: "Confirm your booking" }), _jsxs("div", { "data-hexby-source": "checkout:105:9", className: "mt-6 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start", children: [_jsxs("form", { "data-hexby-source": "checkout:106:11", noValidate: true, onSubmit: (e) => {
                                    e.preventDefault();
                                    submit();
                                }, className: "space-y-6", children: [_jsxs("section", { "data-hexby-source": "checkout:114:13", className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6", children: [_jsx("h2", { "data-hexby-source": "checkout:115:15", className: "text-lg font-semibold", children: "Lead guest" }), _jsx("p", { "data-hexby-source": "checkout:116:15", className: "mt-1 text-sm text-slate-500", children: "The property will use these details to get in touch." }), _jsxs("div", { "data-hexby-source": "checkout:117:15", className: "mt-5 grid gap-4 sm:grid-cols-2", children: [_jsx("div", { "data-hexby-source": "checkout:118:17", className: "sm:col-span-2", children: _jsx(TextField, { label: "Full name", placeholder: "As shown on your ID", icon: User, autoComplete: "name", value: form.name, onChange: set("name"), error: shown.name }) }), _jsx(TextField, { label: "Email", type: "email", placeholder: "you@example.com", icon: Mail, inputMode: "email", autoComplete: "email", value: form.email, onChange: set("email"), error: shown.email }), _jsx(TextField, { label: "Phone", type: "tel", placeholder: "+65 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022", icon: Phone, inputMode: "tel", autoComplete: "tel", value: form.phone, onChange: set("phone"), error: shown.phone })] })] }), _jsxs("section", { "data-hexby-source": "checkout:126:13", className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6", children: [_jsxs("div", { "data-hexby-source": "checkout:127:15", className: "flex items-center justify-between gap-3", children: [_jsx("h2", { "data-hexby-source": "checkout:128:17", className: "text-lg font-semibold", children: "Payment" }), _jsxs("span", { "data-hexby-source": "checkout:129:17", className: "inline-flex items-center gap-1 text-xs text-slate-500", children: [_jsx(Lock, { className: "h-3.5 w-3.5" }), "Encrypted"] })] }), _jsxs("div", { "data-hexby-source": "checkout:134:15", className: "mt-5 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]", children: [_jsx(TextField, { label: "Card number", placeholder: "1234 5678 9012 3456", icon: CreditCard, inputMode: "numeric", autoComplete: "cc-number", value: form.card, onChange: set("card", formatCard), error: shown.card }), _jsx(TextField, { label: "Expiry", placeholder: "MM/YY", icon: CalendarDays, inputMode: "numeric", autoComplete: "cc-exp", maxLength: 5, value: form.expiry, onChange: set("expiry", formatExpiry), error: shown.expiry }), _jsx(TextField, { label: "CVC", placeholder: "123", icon: Lock, inputMode: "numeric", autoComplete: "cc-csc", maxLength: 4, value: form.cvc, onChange: set("cvc", (v) => v.replace(/\D/g, "")), error: shown.cvc })] })] }), tried && !canBook && (_jsx("p", { "data-hexby-source": "checkout:142:15", className: "rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-800", children: nights < 1 ? "Choose valid dates before booking." : `This stay sleeps ${stay.sleeps}. Go back and pick a larger place or fewer guests.` })), _jsxs(Button, { type: "submit", size: "lg", fullWidth: true, children: ["Confirm booking \u00B7 ", formatMoney(subtotal)] }), _jsx("p", { "data-hexby-source": "checkout:150:13", className: "text-center text-xs text-slate-500", children: "Taxes and fees are confirmed before you're charged." })] }), _jsx("div", { "data-hexby-source": "checkout:153:11", className: "order-first lg:sticky lg:top-24 lg:order-none", children: _jsx(BookingSummary, {}) })] })] }), _jsx(SiteFooter, {})] }));
}
