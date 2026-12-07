import { BedDouble, Building2, Home, Hotel } from "lucide-react";

type StayPhotoProps = {
  gradient?: string;
  type?: "Hotel" | "Apartment" | "House" | "Guesthouse";
  label?: string;
  className?: string;
};

const icons = { Hotel: Hotel, Apartment: Building2, House: Home, Guesthouse: BedDouble };

export default function StayPhoto({
  gradient = "from-amber-200 via-orange-200 to-rose-300",
  type = "Guesthouse",
  label,
  className = "h-44 w-full",
}: StayPhotoProps) {
  const Icon = icons[type];
  return (
    <div role="img" aria-label={label ?? `${type} photo`} className={`relative overflow-hidden bg-linear-to-br ${gradient} ${className}`}>
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/25" />
      <div className="absolute -bottom-12 left-4 h-28 w-48 rounded-full bg-white/20" />
      <div className="absolute bottom-6 right-10 h-10 w-10 rounded-full bg-white/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon className="h-10 w-10 text-white/85" strokeWidth={1.5} />
      </div>
    </div>
  );
}
