import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProfileDetail } from "@/components/profile-detail";
import { teamProfiles } from "@/lib/content";

type TeamProfilePageProps = {
  params: Promise<{ slug: string }>;
};

function findProfile(slug: string) {
  return teamProfiles.find((profile) => profile.slug === slug);
}

export function generateStaticParams() {
  return teamProfiles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TeamProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = findProfile(slug);

  if (!profile) {
    return { title: "Team Profile | Phanera Capital" };
  }

  return {
    title: `${profile.name} | Phanera Capital`,
    description: `${profile.name} — ${profile.role} at Phanera Capital.`,
  };
}

export default async function TeamProfilePage({
  params,
}: TeamProfilePageProps) {
  const { slug } = await params;
  const profile = findProfile(slug);

  if (!profile) {
    notFound();
  }

  return (
    <ProfileDetail
      backHref="/team"
      backLabel="Back to our team"
      eyebrow="Team profile"
      profile={profile}
    />
  );
}
