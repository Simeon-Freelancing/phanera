import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProfileDetail } from "@/components/profile-detail";
import { advisors } from "@/lib/content";

type AdvisorProfilePageProps = {
  params: Promise<{ slug: string }>;
};

function findAdvisor(slug: string) {
  return advisors.find((advisor) => advisor.slug === slug);
}

export function generateStaticParams() {
  return advisors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: AdvisorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const advisor = findAdvisor(slug);

  if (!advisor) {
    return { title: "Advisory Profile | Phanera Capital" };
  }

  return {
    title: `${advisor.name} | Phanera Capital`,
    description: `${advisor.name} — ${advisor.role} at Phanera Capital.`,
  };
}

export default async function AdvisorProfilePage({
  params,
}: AdvisorProfilePageProps) {
  const { slug } = await params;
  const advisor = findAdvisor(slug);

  if (!advisor) {
    notFound();
  }

  return (
    <ProfileDetail
      backHref="/advisory"
      backLabel="Back to the advisory board"
      eyebrow="Advisory board profile"
      profile={advisor}
    />
  );
}
