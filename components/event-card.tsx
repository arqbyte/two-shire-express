
import Image from "next/image";
import Link from "next/link";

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

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  return (
    <li className="overflow-hidden rounded-xl bg-card shadow-sm">
      <Image
        src={event.image}
        alt={event.alt}
        width={400}
        height={300}
        className="h-56 w-full object-cover"
        loading="eager"
      />

      <div className="p-5">
        <h2 className="text-2xl font-semibold">
          {event.name}
        </h2>

        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-background px-3 py-1">
            {event.category}
          </span>

          <span className="rounded-full bg-background px-3 py-1">
            {event.audience}
          </span>
        </div>

        <time
          dateTime={event.date}
          className="mt-3 block text-sm"
        >
          {/* Used AI for the date system. Prompt chatgpt: change JSON date formate to long date in react */}
          {new Date(`${event.date}T12:00:00`).toLocaleDateString(
            "en-GB",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )}
        </time>

        <p className="mt-2 text-muted">
          {event.summary}
        </p>
      </div>
    </li>
  );
}
