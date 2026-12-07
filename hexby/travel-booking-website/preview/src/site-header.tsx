import { Compass } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "search-results", label: "Browse stays" },
];

export default function SiteHeader({ current = "home" }: { current?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#home" data-go="home" className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Compass className="h-4 w-4" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">Wayfare</span>
        </a>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-go={l.id}
              aria-current={current === l.id ? "page" : undefined}
              className={`rounded-lg px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                current === l.id ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
