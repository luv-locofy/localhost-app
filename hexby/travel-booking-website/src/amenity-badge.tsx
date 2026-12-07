import { Wifi, Coffee, Waves, UtensilsCrossed, WashingMachine, Trees, Eye, Droplets, Car, Wind, Sparkles } from "lucide-react";
import type { ComponentType } from "react";

const icons: Record<string, ComponentType<{ className?: string }>> = {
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

export default function AmenityBadge({ label = "Wi-Fi" }: { label?: string }) {
  const Icon = icons[label] ?? Sparkles;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
      <Icon className="h-3.5 w-3.5 text-slate-500" />
      {label}
    </span>
  );
}
