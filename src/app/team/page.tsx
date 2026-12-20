import { PersonCard } from "@/components/person-card";
import { analysts, generalPartner, teamMembers } from "@/lib/content";

export const metadata = {
  title: "Our Team | Phanera Capital",
};

export default function TeamPage() {
  return (
    <main className="section-space">
      <div className="site-container">
        <p className="eyebrow">Our team</p>
        <h1 className="section-title">The people building Phanera Capital.</h1>
        <p className="section-lead">
          Operators and specialists working alongside founders in African
          consumer health.
        </p>

        <section aria-labelledby="general-partner-title" className="mt-14">
          <h2 className="mb-6 font-serif text-2xl" id="general-partner-title">
            General Partner
          </h2>
          <div className="max-w-[280px]">
            <PersonCard href={`/team/${generalPartner.slug}`} person={generalPartner} />
          </div>
        </section>

        <section aria-labelledby="partners-title" className="mt-14">
          <h2 className="mb-6 font-serif text-2xl" id="partners-title">
            Partners
          </h2>
          <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((person) => (
              <PersonCard
                href={`/team/${person.slug}`}
                key={person.slug}
                person={person}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="analysts-title" className="mt-14">
          <h2 className="mb-6 font-serif text-2xl" id="analysts-title">
            Analysts
          </h2>
          <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {analysts.map((person) => (
              <PersonCard
                href={`/team/${person.slug}`}
                key={person.slug}
                person={person}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
