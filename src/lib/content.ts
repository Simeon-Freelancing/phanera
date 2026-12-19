export const thesisStats = [
  {
    figure: "58%",
    text: "of Nigeria's health spending is paid out of pocket by households",
  },
  {
    figure: "70%+",
    text: "of medicines are sold through informal channels such as patent medicine vendors and open markets",
  },
  {
    figure: "~240M",
    text: "people in Africa's largest consumer market",
  },
];

export const investmentThemes = [
  {
    title: "Access and distribution",
    description:
      "Pharmacies, e-pharmacy, and last-mile delivery of medicines and diagnostics.",
  },
  {
    title: "Affordability",
    description:
      "Health insurance, health savings and pay-later products, and employer health benefits.",
  },
  {
    title: "Prevention and everyday health",
    description:
      "Wellness products, nutrition, chronic disease management, and women's and maternal health.",
  },
  {
    title: "Care delivery",
    description: "Telehealth and home care, where regulation allows.",
  },
];

export type TeamProfile = {
  slug: string;
  name: string;
  role: string;
  biography: string[];
  initials: string;
  image?: string;
  featured?: boolean;
};

export const teamMembers: TeamProfile[] = [
  {
    slug: "fund-administrator",
    name: "Name to come",
    role: "Fund administrator",
    biography: [],
    initials: "FA",
  },
  {
    slug: "austin-elumeze",
    name: "Austin Elumeze",
    role: "Investment partner",
    biography: [],
    initials: "AE",
    image: "/assets/profiles/austine_elumeze.jpeg",
  },
  {
    slug: "clinical-partner",
    name: "Name to come",
    role: "Clinical partner",
    biography: [],
    initials: "CP",
  },
  {
    slug: "gray-and-silicon",
    name: "Gray and Silicon",
    role: "Legal counsel",
    biography: ["Canada."],
    initials: "GS",
  },
];

export const generalPartner: TeamProfile = {
  slug: "rolu-adebola",
  name: "Rolu Adebola",
  role: "General Partner · Strategy and operations",
  biography: [],
  initials: "RA",
  featured: true,
  image: "/assets/profiles/rolu.jpeg",
};

export const analysts: TeamProfile[] = [
  {
    slug: "timilehin-olaiwola",
    name: "Timilehin Olaiwola",
    role: "Investment analyst",
    biography: [],
    initials: "TO",
    image: "/assets/profiles/timi.jpeg"
  },
  {
    slug: "tersoom-louis-adanyi",
    name: "Tersoom Louis Adanyi",
    role: "Investment analyst",
    biography: [],
    initials: "TA",
    image: "/assets/profiles/louis.jpeg"
  },
];

export const teamProfiles: TeamProfile[] = [
  generalPartner,
  ...teamMembers,
  ...analysts,
];

export const advisors: TeamProfile[] = [
  {
    slug: "vidya-more",
    name: "Vidya More",
    role: "Advisory board member",
    biography: [],
    initials: "VM",
    image: "/assets/profiles/vidya.jpeg",
  },
  {
    slug: "dayo-obisan",
    name: "Dayo Obisan",
    role: "Advisory board member",
    biography: [],
    initials: "DO",
    image: "/assets/profiles/obisan.jpeg",
  },
  {
    slug: "advisor-3",
    name: "Advisor name to come",
    role: "Advisory board member",
    biography: [],
    initials: "AB",
  },
  {
    slug: "advisor-4",
    name: "Advisor name to come",
    role: "Advisory board member",
    biography: [],
    initials: "AB",
  },
  {
    slug: "advisor-5",
    name: "Advisor name to come",
    role: "Advisory board member",
    biography: [],
    initials: "AB",
  },
  {
    slug: "advisor-6",
    name: "Advisor name to come",
    role: "Advisory board member",
    biography: [],
    initials: "AB",
  },
];

export const portfolioCompanies: {
  name: string;
  theme: string;
  logo?: string;
}[] = [
  { name: "Company name", theme: "Access and distribution" },
  { name: "Company name", theme: "Affordability" },
  { name: "Company name", theme: "Prevention and everyday health" },
  { name: "Company name", theme: "Care delivery" },
  { name: "Company name", theme: "Access and distribution" },
  { name: "Company name", theme: "Prevention and everyday health" },
];
