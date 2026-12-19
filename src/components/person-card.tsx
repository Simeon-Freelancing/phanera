import Image from "next/image";
import Link from "next/link";

export type Person = {
  name: string;
  role: string;
  biography?: string[];
  initials: string;
  image?: string;
  featured?: boolean;
  slug?: string;
};

type PersonCardProps = {
  person: Person;
  compact?: boolean;
  href?: string;
};

export function PersonCard({
  person,
  compact = false,
  href,
}: PersonCardProps) {
  const card = (
    <article className="overflow-hidden rounded bg-white">
      <div
        className={`relative flex aspect-square items-center justify-center bg-sand-dark font-serif text-[44px] text-teal ${
          person.featured ? "bg-ink text-sand" : ""
        }`}
      >
        {person.image ? (
          <Image
            alt={person.name}
            className="object-cover"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 260px"
            src={person.image}
          />
        ) : (
          <span aria-hidden="true">{person.initials}</span>
        )}
      </div>
      <div className={compact ? "p-5" : "p-[22px]"}>
        <h3 className="text-[21px]">{person.name}</h3>
        <p className="mb-2.5 mt-1 text-[13px] font-bold tracking-wide text-ochre">
          {person.role}
        </p>
        {href && (
          <span className="mt-3 inline-block text-sm font-bold text-teal">
            View profile <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </article>
  );

  if (!href) {
    return card;
  }

  return (
    <Link
      className="group block rounded no-underline transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal focus-visible:outline-offset-2"
      href={href}
    >
      {card}
    </Link>
  );
}
