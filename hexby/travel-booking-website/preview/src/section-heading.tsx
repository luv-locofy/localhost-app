export default function SectionHeading({
  eyebrow = "Explore",
  title = "Destinations to explore",
  description,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <div className="mb-6 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-slate-600">{description}</p>}
    </div>
  );
}
