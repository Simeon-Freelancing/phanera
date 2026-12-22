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
        {/* Flex-wrap + justify-center keeps any incomplete last row centred,
            whatever the number of advisors. Widths mirror a 1/2/4-column grid
            with a 22px gap. */}
        <div className="mt-12 flex flex-wrap justify-center gap-[22px]">
          {advisors.map((person, index) => (
            <div
              className="w-full sm:w-[calc((100%-22px)/2)] lg:w-[calc((100%-66px)/4)]"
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
