import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <main className="m-10">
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
    </main>
  );
}
