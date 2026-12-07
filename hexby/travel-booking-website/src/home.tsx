import { Search, Scale, CalendarCheck } from "lucide-react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import SearchBar from "./search-bar";
import SectionHeading from "./section-heading";
import DestinationCard, { destinations } from "./destination-card";
import StayCard, { stays } from "./stay-card";

const steps = [
  { icon: Search, title: "Search", text: "Tell us where and when. Filter by the kind of place you want." },
  { icon: Scale, title: "Compare", text: "See nightly rates and the total for your dates side by side." },
  { icon: CalendarCheck, title: "Book", text: "Add the lead guest's details and confirm in one step." },
];

export default function Home() {
  const featured = [stays[0], stays[3], stays[6]];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader current="home" />

      <section className="relative overflow-hidden bg-linear-to-br from-teal-800 via-teal-700 to-cyan-700">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:pb-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-100">Stays around the world</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Find a place to stay, wherever you're headed.
          </h1>
          <p className="mt-4 max-w-xl text-base text-teal-50/90 sm:text-lg">
            Search hotels, apartments and homes, compare them side by side, and book in a few steps.
          </p>
          <div className="mt-8">
            <SearchBar variant="hero" />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        <section>
          <SectionHeading eyebrow="Explore" title="Destinations to explore" description="Pick a city to see every stay we have there." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <DestinationCard key={d.name} destination={d} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Stays" title="Featured stays" description="A few places to start with. Prices are per night." />
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((s) => (
              <StayCard key={s.id} stay={s} layout="stacked" />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <SectionHeading eyebrow="How it works" title="Booked in three steps" />
          <ol className="grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <step.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">
                    {i + 1}. {step.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
