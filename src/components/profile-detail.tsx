import Image from "next/image";
import Link from "next/link";
import type { TeamProfile } from "@/lib/content";

type ProfileDetailProps = {
  profile: TeamProfile;
  eyebrow: string;
  backHref: string;
  backLabel: string;
};

export function ProfileDetail({
  profile,
  eyebrow,
  backHref,
  backLabel,
}: ProfileDetailProps) {
  return (
    <main className="section-space">
      <div className="site-container">
        <Link
          className="font-bold text-teal no-underline hover:underline"
          href={backHref}
        >
          <span aria-hidden="true">← </span>
          {backLabel}
        </Link>

        <article className="mt-8 grid max-w-5xl items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div
            className={`relative flex aspect-[4/5] items-center lg:sticky lg:top-28 justify-center overflow-hidden rounded-3xl bg-sand-dark font-serif shadow-lift text-6xl text-teal ${
              profile.featured ? "bg-ink text-sand" : ""
            }`}
          >
            {profile.image ? (
              <Image
                alt={profile.name}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 400px"
                src={profile.image}
              />
            ) : (
              <span aria-hidden="true">{profile.initials}</span>
            )}
          </div>

          <div className={profile.biography.length ? "" : "self-center"}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="section-title">
              {profile.name}
              {profile.credentials && (
                <span className="text-muted">, {profile.credentials}</span>
              )}
            </h1>
            <p className="mt-3 text-base font-bold tracking-wide text-ochre">
              {profile.role}
            </p>

            <section aria-labelledby="biography-title" className="mt-10">
              <h2 className="font-serif text-2xl" id="biography-title">
                Biography
              </h2>
              {profile.biography.length ? (
                <div className="mt-4 max-w-[62ch] space-y-5 leading-[1.75]">
                  {profile.biography.map((paragraph, index) => (
                    <p
                      className={`m-0 ${index === 0 ? "text-[18.5px] text-ink" : "text-muted"}`}
                      key={paragraph}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-muted">
                  This profile is being prepared. Please check back soon.
                </p>
              )}
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
