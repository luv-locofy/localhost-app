import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Compass } from "lucide-react";
const links = [
    { id: "home", label: "Home" },
    { id: "search-results", label: "Browse stays" },
];
export default function SiteHeader({ current = "home" }) {
    return (_jsx("header", { "data-hexby-source": "site-header:10:5", className: "sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur", children: _jsxs("div", { "data-hexby-source": "site-header:11:7", className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6", children: [_jsxs("a", { "data-hexby-source": "site-header:12:9", href: "#home", "data-go": "home", className: "flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600", children: [_jsx("span", { "data-hexby-source": "site-header:13:11", className: "flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white", children: _jsx(Compass, { className: "h-4 w-4" }) }), _jsx("span", { "data-hexby-source": "site-header:16:11", className: "text-lg font-semibold tracking-tight text-slate-900", children: "Wayfare" })] }), _jsx("nav", { "data-hexby-source": "site-header:18:9", className: "flex items-center gap-1 text-sm font-medium", children: links.map((l) => (_jsx("a", { "data-hexby-source": "site-header:20:13", href: `#${l.id}`, "data-go": l.id, "aria-current": current === l.id ? "page" : undefined, className: `rounded-lg px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${current === l.id ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`, children: l.label }, l.id))) })] }) }));
}
