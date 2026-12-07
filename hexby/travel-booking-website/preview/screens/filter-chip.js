import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FilterChip({ label = "Hotel", count, active = false, onClick, }) {
    return (_jsxs("button", { "data-hexby-source": "filter-chip:13:5", type: "button", "aria-pressed": active, onClick: onClick, className: `inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${active
            ? "border-teal-700 bg-teal-700 text-white"
            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`, children: [label, count !== undefined && _jsx("span", { "data-hexby-source": "filter-chip:24:31", className: `text-xs ${active ? "text-teal-100" : "text-slate-400"}`, children: count })] }));
}
