
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import locomotivesData from "@/data/locomotives.json";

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

const locomotives = locomotivesData as Locomotive[];

export function generateStaticParams() {
  return locomotives.map((l) => ({ slug: l.slug }));
}

export default async function LocomotivePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locomotive = locomotives.find((l) => l.slug === slug);

  if (!locomotive) notFound();

  return (
    <main className="mx-auto max-w-5xl px-5 py-5">

      <Link
        href="/locomotives"
        className="flex items-center gap-1 text-sm text-muted hover:text-primary"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5.5 12.002H19" />
          <path d="M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195" />
        </svg>
        <span>Back</span>
      </Link>

      <div className="mt-8 overflow-hidden rounded-2xl bg-card shadow-sm">

        <Image
          src={locomotive.image}
          alt={locomotive.alt}
          width={1200}
          height={800}
          loading="eager"
          className="h-64 w-full object-cover md:h-96"
        />

        <div className="p-6 md:p-10">

          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-background px-3 py-1">
              {locomotive.type}
            </span>

            <span className="rounded-full bg-background px-3 py-1">
              Built {locomotive.built}
            </span>

            <span className="rounded-full bg-background px-3 py-1">
              {locomotive.status}
            </span>
          </div>

          <h1 className="mt-6">
            {locomotive.name}
          </h1>

          <p className="mt-4 text-lg text-muted">
            {locomotive.summary}
          </p>

          <div className="mt-8 border-t border-black/10 pt-8 dark:border-white/10">
            <h2 className="text-2xl">History</h2>

            <p className="mt-4 leading-8 text-muted whitespace-pre-line">
              {locomotive.story}
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
