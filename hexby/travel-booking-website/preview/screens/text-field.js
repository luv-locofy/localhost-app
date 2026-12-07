import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { MapPin } from "lucide-react";
export default function TextField({ label = "Destination", placeholder = "City, region or country", value, onChange, type = "text", error, hint, icon = MapPin, min, autoComplete, inputMode, maxLength, }) {
    const id = useId();
    const [inner, setInner] = useState("");
    const current = value ?? inner;
    const Icon = icon;
    const msgId = `${id}-msg`;
    return (_jsxs("div", { "data-hexby-source": "text-field:41:5", className: "flex min-w-0 flex-col gap-1.5", children: [_jsx("label", { "data-hexby-source": "text-field:42:7", htmlFor: id, className: "text-xs font-semibold uppercase tracking-wide text-slate-500", children: label }), _jsxs("div", { "data-hexby-source": "text-field:45:7", className: `flex h-12 items-center gap-2 rounded-xl border bg-white px-3 transition-colors focus-within:ring-2 ${error
                    ? "border-rose-400 focus-within:ring-rose-100"
                    : "border-slate-200 focus-within:border-teal-600 focus-within:ring-teal-100"}`, children: [Icon && _jsx(Icon, { className: "h-4 w-4 shrink-0 text-slate-400" }), _jsx("input", { "data-hexby-source": "text-field:53:9", id: id, type: type, value: current, min: min, placeholder: placeholder, autoComplete: autoComplete, inputMode: inputMode, maxLength: maxLength, "aria-invalid": !!error, "aria-describedby": error || hint ? msgId : undefined, onChange: (e) => {
                            setInner(e.target.value);
                            onChange?.(e.target.value);
                        }, className: "w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none" })] }), error ? (_jsx("p", { "data-hexby-source": "text-field:72:9", id: msgId, className: "text-xs font-medium text-rose-600", children: error })) : hint ? (_jsx("p", { "data-hexby-source": "text-field:74:9", id: msgId, className: "text-xs text-slate-500", children: hint })) : null] }));
}
