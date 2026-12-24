
import Image from "next/image";
import eventsData from "@/data/events.json";
import EventCard from "@/components/event-card";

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
const locomotives: Event[] = eventsData as Event[];

export default function Locomotives() {
  return (
    <div className="p-10">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {locomotives.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </ul>
    </div>
  );
}
