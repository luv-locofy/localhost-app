import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function SectionHeading({ eyebrow = "Explore", title = "Destinations to explore", description, }) {
    return (_jsxs("div", { "data-hexby-source": "section-heading:11:5", className: "mb-6 max-w-2xl", children: [_jsx("p", { "data-hexby-source": "section-heading:12:7", className: "text-xs font-semibold uppercase tracking-widest text-teal-700", children: eyebrow }), _jsx("h2", { "data-hexby-source": "section-heading:13:7", className: "mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl", children: title }), description && _jsx("p", { "data-hexby-source": "section-heading:14:23", className: "mt-2 text-slate-600", children: description })] }));
}
