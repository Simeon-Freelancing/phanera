import { PersonCard } from "@/components/person-card";
import { advisors } from "@/lib/content";

export const metadata = {
  title: "Advisory Board | Phanera Capital",
};

export default function AdvisoryPage() {
  return (
    <main className="section-space">
      <div className="site-container">
        <p className="eyebrow">Advisory board</p>
        <h1 className="section-title">Experienced perspectives, shared purpose.</h1>
        <p className="section-lead">
          Meet our advisory board. Further member profiles will be added as
          they are announced.
        </p>
        <div className="mt-12 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {advisors.map((person, index) => (
            <div
              className={
                index === advisors.length - 2
                  ? "lg:col-start-2"
                  : index === advisors.length - 1
                    ? "lg:col-start-3"
                    : undefined
              }
              key={`${person.role}-${index}`}
            >
              <PersonCard
                href={`/advisory/${person.slug}`}
                person={person}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
