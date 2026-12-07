import { Compass } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 font-semibold text-slate-800">
          <Compass className="h-4 w-4 text-teal-700" />
          Wayfare
        </div>
        <p>Hotels, apartments and homes, booked in a few steps.</p>
      </div>
    </footer>
  );
}
