
import Image from "next/image";
import locomotivesData from "@/data/locomotives.json";
import LocomotiveCard from "@/components/locomotive-card";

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

const locomotives: Locomotive[] = locomotivesData as Locomotive[];

export default function Locomotives() {
  return (
    <main className="m-10">
      <div className="">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {locomotives.map((locomotive) => (
            <LocomotiveCard key={locomotive.slug} locomotive={locomotive} />
          ))}
        </ul>
      </div>
    </main>
  );
}
