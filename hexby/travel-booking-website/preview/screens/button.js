import { jsx as _jsx } from "react/jsx-runtime";
const variants = {
    primary: "bg-teal-700 text-white shadow-sm hover:bg-teal-800",
    secondary: "border border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50",
    ghost: "text-teal-800 hover:bg-teal-50",
};
const sizes = {
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
};
export default function Button({ children = "Search stays", variant = "primary", size = "md", type = "button", go, fullWidth = false, disabled = false, className = "", onClick, }) {
    return (_jsx("button", { "data-hexby-source": "button:38:5", type: type, "data-go": disabled ? undefined : go, disabled: disabled, onClick: onClick, className: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`, children: children }));
}
