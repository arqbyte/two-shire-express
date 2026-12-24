import Image from "next/image";
import Link from "next/link";
type Locomotive = {
  slug: string;
  name: string;
  type: "Steam" | "Diesel";
  built: number;
  status: "Running" | "Under restoration";
  summary: string;
  story: string;
  image: string;
  alt: string;
};

type LocomotiveCardProps = {
  locomotive: Locomotive;
};

export default function LocomotiveCard({ locomotive }: LocomotiveCardProps) {
  return (
    <li className="overflow-hidden rounded-xl bg-card shadow-sm">
      <Image
        src={locomotive.image}
        alt={locomotive.alt}
        width={400}
        height={300}
        loading="eager"
        className="h-56 w-full object-cover"
      />
      <div className="p-5">
        <Link href={`/locomotives/${locomotive.slug}`} className="hover:underline">
          <h2 className="text-2xl">{locomotive.name} - {locomotive.built}</h2>
        </Link>
        <p className="mt-2 text-muted">{locomotive.summary}</p>
      </div>
    </li>
  );
}