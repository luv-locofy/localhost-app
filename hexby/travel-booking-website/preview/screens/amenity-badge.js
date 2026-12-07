import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Wifi, Coffee, Waves, UtensilsCrossed, WashingMachine, Trees, Eye, Droplets, Car, Wind, Sparkles } from "lucide-react";
const icons = {
    "Wi-Fi": Wifi,
    Breakfast: Coffee,
    Pool: Waves,
    Kitchen: UtensilsCrossed,
    Washer: WashingMachine,
    Garden: Trees,
    "River view": Eye,
    "Ocean view": Eye,
    "Hot spring": Droplets,
    Parking: Car,
    "Air conditioning": Wind,
};
export default function AmenityBadge({ label = "Wi-Fi" }) {
    const Icon = icons[label] ?? Sparkles;
    return (_jsxs("span", { "data-hexby-source": "amenity-badge:21:5", className: "inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600", children: [_jsx(Icon, { className: "h-3.5 w-3.5 text-slate-500" }), label] }));
}
