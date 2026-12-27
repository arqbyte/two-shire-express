import Link from "next/link";

// The text content is from perplexlity AI, asked it to give me text for a support page for a vintage train site that take donations and gives rest to children charities 

export default function Home() {
  return (
    <main className="m-5">
      <section className="mt-5 rounded-2xl p-8">
        <div className="mx-auto max-w-3xl">
          <h1>Support Us</h1>

          <p className="mt-4 text-lg">
            Every journey and every donation helps keep our railway open for
            everyone. Your support allows us to maintain the trains, restore
            historic carriages, and preserve a piece of living history for
            future generations.
          </p>

          <h2 className="mt-10">Make a Donation</h2>

          <p className="mt-4">
            Donations of any size make a real difference. They help us cover the
            everyday costs of keeping the railway safe and operational, from
            fuel and parts to paint, timber, and specialist repairs.
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Make a one-off donation online or at the ticket office</li>
            <li>Set up a regular monthly gift</li>
            <li>Sponsor a component of a locomotive or carriage</li>
            <li>Remember the railway in your will</li>
          </ul>

          <p className="mt-4">
            Every contribution is gratefully received and used where it is
            needed most.
          </p>

          <h2 className="mt-10">
            Our Charitable Purpose
          </h2>

          <p className="mt-4">
            Our railway exists to preserve historic railway heritage for future
            generations. We conserve locomotives and rolling stock, maintain
            traditional skills, and create learning opportunities for visitors,
            schools, and volunteers.
          </p>

          <p className="mt-4">
            We are proud to work with partner charities and community groups
            throughout the year, including heritage skills workshops, accessible
            travel days, and educational visits for local schools.
          </p>

          <p className="mt-4">Any excess from donations and given to the local children's charities to support them.</p>

          <h2 className="mt-10">
            Community Support
          </h2>

          <p className="mt-4">
            Local businesses can support the railway through sponsorship,
            in-kind donations, or staff volunteering days. Community groups are
            welcome to contact us about fundraising events, bucket collections,
            and partnership opportunities.
          </p>

          <p className="mt-4">
            If you would like to discuss a donation, sponsorship, or charitable
            partnership, please get in touch with our support team.
          </p>

          <h2 className="mt-10">Other Ways to Help</h2>

          <p className="mt-4">
            Not everyone can give money, and that is perfectly okay. You can
            still make a difference by volunteering your time, donating unwanted
            railway books and memorabilia, spreading the word about our events,
            or simply visiting and bringing a friend.
          </p>
        </div>
      </section>
    </main>
  );
}