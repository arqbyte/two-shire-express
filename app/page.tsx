
import Image from "next/image";
import Link from "next/link";
import EventCard from "@/components/event-card";
import Weather from "@/components/weather";
import eventsData from "@/data/events.json";

type Event = {
  slug: string;
  name: string;
  category: "Passenger day" | "Experience" | "Themed";
  date: string;
  audience: "Everyone" | "Families" | "Adults";
  station: string;
  summary: string;
  details: string;
  image: string;
  alt: string;
};

const events = eventsData as Event[];

export default function Home() {

  // Used AI chagpt comparing dates 
  const upcomingEvents = events
    .filter((event) => event.date >= new Date().toISOString().split("T")[0])
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <main className="m-10">
      <section className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col items-start">
          <h1 className="text-4xl font-bold">
            The Two Shires Express
          </h1>

          <p className="mt-4">
            The Two Shires Express is a heritage railway that runs
            between rural stations in Shropshire and Staffordshire.
            The railway is operated as a charity and uses restored
            steam and diesel locomotives to give visitors the
            experience of vintage railway travel.
          </p>

          <Link
            href="/events"
            className="mt-4 rounded-lg bg-primary px-5 py-3 text-white hover:opacity-90"
          >
            See our events
          </Link>
        </div>

        <Image
          src="/images/hero.webp"
          alt="A vintage train on a railway with arches"
          height={1512}
          width={2688}
          loading="eager"
          className="block h-auto w-full rounded-[20px]"
        />
      </section>

      <section className="mt-12">
        <h2 className="mb-6 text-3xl font-bold">
          Upcoming Events
        </h2>

        {upcomingEvents.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </ul>
        ) : (
          <p className="text-muted">
            No upcoming events scheduled. Check back soon!
          </p>
        )}

        <Link
          href="/events"
          className="mt-6 inline-block underline"
        >
          View all events
        </Link>
      </section>

      <section className="mt-12">
        <Weather />
      </section>


      <section className="mt-16 rounded-2xl bg-card p-8 md:p-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold">
            Help the Community
          </h2>

          <p className="mt-4 text-muted">
            We are a non-profit charity and rely on visitors,
            volunteers and donations to help preserve our
            locomotives, stations and railway lines.

            Any surplus funds and donations go towards
            supporting local children's charities.
          </p>

          <Link
            href="/support-us"
            className="mt-6 rounded-lg bg-donate px-8 py-3 font-semibold text-white hover:opacity-90"
          >
            Support Us
          </Link>
        </div>
      </section>


      <section className="mt-12 rounded-2xl bg-card p-8 md:p-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold">
            Stay on Track
          </h2>

          <p className="mt-4 text-muted">
            Keep up to date with the latest news, upcoming events
            and exciting developments from The Two Shires Express.
            Join our community and never miss an update.
          </p>

          <Link
            href="/register"
            className="mt-6 rounded-lg bg-primary px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Join our Newsletter
          </Link>
        </div>
      </section>


    </main>
  );
}
