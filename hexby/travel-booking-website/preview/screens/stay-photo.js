import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BedDouble, Building2, Home, Hotel } from "lucide-react";
const icons = { Hotel: Hotel, Apartment: Building2, House: Home, Guesthouse: BedDouble };
export default function StayPhoto({ gradient = "from-amber-200 via-orange-200 to-rose-300", type = "Guesthouse", label, className = "h-44 w-full", }) {
    const Icon = icons[type];
    return (_jsxs("div", { "data-hexby-source": "stay-photo:20:5", role: "img", "aria-label": label ?? `${type} photo`, className: `relative overflow-hidden bg-linear-to-br ${gradient} ${className}`, children: [_jsx("div", { "data-hexby-source": "stay-photo:21:7", className: "absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/25" }), _jsx("div", { "data-hexby-source": "stay-photo:22:7", className: "absolute -bottom-12 left-4 h-28 w-48 rounded-full bg-white/20" }), _jsx("div", { "data-hexby-source": "stay-photo:23:7", className: "absolute bottom-6 right-10 h-10 w-10 rounded-full bg-white/30" }), _jsx("div", { "data-hexby-source": "stay-photo:24:7", className: "absolute inset-0 flex items-center justify-center", children: _jsx(Icon, { className: "h-10 w-10 text-white/85", strokeWidth: 1.5 }) })] }));
}
