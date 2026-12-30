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
  /** Post-nominal letters, shown after the name on the profile page only. */
  credentials?: string;
  image?: string;
  featured?: boolean;
};

export const teamMembers: TeamProfile[] = [
  {
    slug: "fund-administrator",
    name: "Name to come",
    role: "Fund Administrator",
    biography: [],
    initials: "FA",
  },
  {
    slug: "austine-elumeze",
    name: "Austine Elumeze",
    role: "Investment Partner",
    biography: [
      "Austine Elumeze is a finance and strategy executive with more than 20 years' experience across investment banking, corporate finance, management consulting and energy. He is Group Chief Operating Officer of CET Energy, an integrated power, oil and gas group, and Lead Consultant at Gwetine Limited. He was previously a Partner at Nextzon Business Services, a Nigerian management consulting firm, where he headed the Financial Services and Payment business unit from 2009 to 2014. Earlier, he held investment and corporate banking roles at Standard Trust Bank, now part of UBA, before leaving in 2005 to run his family's real estate and construction company.",
      "At Nextzon, Austine advised banks, insurers, the Central Bank of Nigeria and the National Insurance Commission. He also supports new founders as a facilitator on the Fate Foundation's Aspiring Entrepreneur Programme, where he teaches start-up financing, budgeting and bookkeeping, and he serves on the advisory board of Franchise Business Development Services Nigeria. His expertise covers financial analysis, capital raising, corporate finance, investment strategy and business advisory. He holds a First Class degree in Engineering from the University of Ibadan and a Master's in Financial Services Management from the University of Salford, UK.",
    ],
    initials: "AE",
    image: "/assets/profiles/austine_elumeze.jpeg",
  },
  {
    slug: "clinical-partner",
    name: "Name to come",
    role: "Clinical Partner",
    biography: [],
    initials: "CP",
  },
  {
    slug: "gray-and-silicon",
    name: "Gray & Silicon Legal Advisors",
    role: "Legal Counsel · Lagos and Toronto",
    biography: [
      "Gray & Silicon Legal Advisors is a cross-border law firm connecting Africa and North America. It advises startups, technology companies, creative businesses and investors from its offices in Nigeria and Canada, with a network of trusted partners in more than 20 African jurisdictions. In October 2025, the firm merged with Lexfin Partners, a finance, corporate and commercial law practice founded in 2013, and opened its first North American office. The combined firm supports African companies seeking North American partners and financing, and North American businesses expanding into Africa.",
      "The firm's expertise covers corporate and commercial law, finance and investment, private equity, mergers and acquisitions, intellectual property, data protection and privacy, and AI governance. Its Managing Partner, Ngozi Aderibigbe, is ranked by Chambers Global 2026 for Intellectual Property and TMT (technology, media and telecoms) in Nigeria, and is named a Trade Mark Star in Managing IP's 2026 IP Stars. As Legal Counsel to Phanera Capital, Gray & Silicon brings experience in investment, company and technology law across the markets where our founders build and raise capital.",
    ],
    initials: "GS",
    image: "/assets/profiles/gray_and_silicon.jpeg"
  },
];

export const generalPartner: TeamProfile = {
  slug: "rolu-adebola",
  name: "Rolu Adebola",
  role: "General Partner",
  biography: [
    "Rolu Adebola is an operator and three-time founder with more than 15 years' leadership experience building and running businesses in Nigeria and West Africa. Rolu is the founder and CEO of Zanantis Inc., a health and wellness technology fund investing in Consumer Health businesses in Nigeria. Earlier ventures include Diversiboard, a Techstars-backed US company, as co-founder and Nigeria Country Manager, and Branch360, as co-founder and West Africa Regional Director. Before that came eight years at CFS West Africa, first as Chief Operating Officer and then as Country Manager and Chief Executive. Rolu's career began in consulting at Deloitte Nigeria, followed by project management at Ericsson Nigeria.",
    "At Branch360, Rolu built the partnership base that supported the company's growth to a successful exit. At CFS West Africa, Rolu held full profit and loss responsibility for five years, recruited the executive team and built the company's risk and compliance framework from scratch. That experience now supports Phanera's founders in market entry, operations, partnerships, governance and investor relations. Rolu completed the General Management Program at Harvard Business School and holds a Master of International Business from The Fletcher School at Tufts University and a First Class degree in Classics from the University of Ibadan. Rolu is a certified Project Management Professional (PMP) and Certified Customer Experience Professional (CCXP), and a Techstars alumnus.",
  ],
  initials: "RA",
  featured: true,
  image: "/assets/profiles/rolu.jpeg",
};

export const analysts: TeamProfile[] = [
  {
    slug: "tersoom-louis-adanyi",
    name: "Tersoom Louis Adanyi",
    role: "Senior Analyst",
    biography: [
      "Tersoom Louis Adanyi is a finance and accounting professional with eight years' experience across advisory, consumer finance, securities and technology startups. He works in Accounting Advisory at KPMG Nigeria and is Head of Finance and Accounting at Earlybean, a Techstars-backed startup he has been with since 2021. He was previously a Financial Analyst at Page Financials. Earlier, he held accounting roles at two securities firms, Interstate Securities Limited and FBC Trust and Securities.",
      "At Phanera, Tersoom supports financial analysis, the review of founders' financial models and accounts, financial due diligence and portfolio reporting. At Earlybean, Tersoom has led finance and accounting from inside an early-stage, accelerator-backed company, which gives him first-hand knowledge of the financial controls and reporting young companies need. His skills include financial analysis, financial reporting, accounting advisory and startup finance. He holds a bachelor's degree in Accounting from the University of Mkar.",
    ],
    initials: "TA",
    image: "/assets/profiles/louis.jpeg"
  },
  {
    slug: "nosa-aigbe",
    name: "Nosa Aigbe",
    credentials: "MBA",
    role: "Senior Analyst",
    biography: [
      "Nosa Aigbe is a business and market analyst whose experience spans accounting, customer success, entrepreneurship and consumer wellness. She began her career in finance as an Accounting Officer at the Grooming People for Better Livelihood Centre, where for three years she maintained the daily ledgers, balanced accounts and organised annual sales and executive meetings. She went on to run her own career and business coaching practice, then spent six years as Customer Success Lead at Top Content Agency in Canada, working with its creative team to keep clients satisfied. She has also founded a consumer wellness company in Nigeria, and gained early corporate experience at ExxonMobil in Lagos.",
      "At Phanera, Nosa supports market analysis, customer assessment, marketing planning and the evaluation of go-to-market strategies. She combines an accountant's attention to detail with a founder's understanding of what African health consumers need and how to reach them. Her skills include customer insight, budgeting and cost control, project planning, accounting and team leadership, and she is also a keynote speaker. She holds an MBA from the Quantic School of Business and Technology, and a Bachelor of Engineering in Mechanical Engineering from the University of Benin.",
    ],
    initials: "NA",
    image: "/assets/profiles/nosa.png",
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
    role: "Advisor, AI and Technology",
    biography: [
      "Vidya More is a technology executive with more than 20 years' experience in software engineering, data and artificial intelligence. She is Director of Cloud, Data and AI at Capgemini. Before that, she was Head of Engineering, Data and AI at Xero, the global accounting software company, where she led teams in the US and UK responsible for its global and EMEA tax products. She began her career at Citibank and went on to hold software engineering, solution architecture and engineering leadership roles at firms including PwC, EY, KPMG and Bank of America Merrill Lynch. Her career has taken her from Mumbai to Ireland, London and the United States.",
      "In healthcare, Vidya led the development and launch of an AI-powered platform for the cell and gene therapy supply chain, built to help the right treatment reach cancer patients at the right time. She was named among the Women Leaders in Tech to Watch in 2024 and gave a keynote on responsible AI at the IARIA Congress 2026 in Nice. Her expertise covers AI and data strategy, cloud engineering, technology transformation, product innovation and building engineering teams. She holds a degree in Electronics Engineering from Mumbai University, which she attended on a full scholarship, and completed a management programme at Harvard Business School.",
    ],
    initials: "VM",
    image: "/assets/profiles/vidya.jpeg",
  },
  {
    slug: "dayo-obisan",
    name: "Dayo Obisan (PhD)",
    credentials: "PhD",
    role: "Advisor, Financial Regulation and Compliance",
    biography: [
      "Dayo Obisan is a capital markets and regulatory executive with about 20 years' experience in Nigeria's investment industry. He is a former Executive Commissioner (Operations) of the Securities and Exchange Commission, Nigeria, and joined the board of Canary Point Holdings in 2025. Before his appointment to the Commission in 2020, he was Managing Director of Greenwich Asset Management and President of the Fund Managers Association of Nigeria. Earlier, he was head of investments and lead portfolio manager at Chapel Hill Denham Management, and Head of Wealth and Portfolio Management at Afrinvest West Africa.",
      "At the Commission, Dayo was a public voice for clear rules on fintech and digital assets, during the period when it issued its rules for digital assets. He also chaired the Regulation and Ethics sub-committee of the Fund Managers Association of Nigeria. His expertise covers securities regulation, compliance, fund management, portfolio management and valuation. He holds a PhD in Management from the Swiss School of Business Research and an MSc in Business and Financial Economics from the University of Greenwich, as well as a BSc in Economics. He is a Fellow of the Institute of Investment Advisers and Portfolio Managers and a member of the Chartered Institute of Stockbrokers and the Chartered Institute of Bankers.",
    ],
    initials: "DO",
    image: "/assets/profiles/obisan.jpeg",
  },
  {
    slug: "laura-thomas",
    name: "Laura Thomas",
    role: "Advisor, Operations and Market Expansion",
    biography: [
      "Laura Thomas is an operations and project leadership executive with more than 30 years' experience across financial services, wellness, technology, telecommunications and mining. She is Vice President of the Enterprise Project Management Office at America First Credit Union in the United States, where she leads the organisation's portfolio of strategic projects. Before that, she delivered industrial technology projects at Rio Tinto, was Vice President of Project Management at Jive Communications, and held a vice president role covering information security projects at the Royal Bank of Scotland. She also has a strong background in wellness, having led expansion into Europe and Mexico for LifeVantage and into Europe for FreeLife, worked on product marketing and regulation in Latin America for Tahitian Noni, and set up the first project management office at Modere.",
      "At America First, Laura built the project management office from the ground up and delivered a core system upgrade that cut transaction processing time by 30%. At the Royal Bank of Scotland, she directed a large international project that saved the bank up to $50 million. Her expertise covers operations, international market entry, digital transformation, governance, risk and regulatory compliance. She studied Global Business at Saïd Business School, University of Oxford, and holds an MA in Diplomatic Studies from the University of Westminster and a BA in International Relations from Brigham Young University. She is a certified Project Management Professional (PMP), holds an Agile Scrum certification, and speaks Spanish and German.",
    ],
    initials: "LT",
    image: "/assets/profiles/laura.jpeg",
  },
  {
    slug: "advisor-4",
    name: "Advisor name to come",
    role: "Advisory Board Member",
    biography: [],
    initials: "AB",
  },
];

export const portfolioCompanies: {
  name: string;
  theme: string;
  description: string;
  logo?: string;
}[] = [
    {
      name: "Cerise Health",
      theme: "Prevention and everyday health",
      description:
        "Middle-aged women will find precise answers and resources to manage menopausal and pre-menopausal issues with Cerise’s platform.",
      logo: "/assets/companies/cerise.jpg",
    },
    {
      name: "Helpa",
      theme: "Affordability",
      description:
        "Raising money for medical expenses is simpler with Helpa, a dedicated crowdfunding platform supporting patients facing urgent bills.",
      logo: "/assets/companies/helpa.png",
    },
    {
      name: "Rapi Health",
      theme: "Care delivery",
      description:
        "For Africans living abroad, Rapi Health lets them effortlessly coordinate reliable healthcare for their loved ones back home.",
      logo: "/assets/companies/rapi.jpg",
    },
    {
      name: "Chartreuse",
      theme: "Access and distribution",
      description:
        "Young women can quickly find and restock their everyday care essentials without hassle using Chartreuse’s streamlined ordering platform.",
      logo: "/assets/companies/chartreuse.png",
    },
    {
      name: "Cassia Health",
      theme: "Prevention and everyday health",
      description:
        "Achieve sustainable weight goals while boosting digestion, metabolism, and gut flora through Cassia’s tailored solutions for everyone.",
      logo: "/assets/companies/cassia.jpg",
    },
    {
      name: "Klariti",
      theme: "Prevention and everyday health",
      description:
        "Through holistic mental wellness strategies, Klariti empowers individuals to sleep deeper, reduce daily stress, and unlock peak performance.",
      logo: "/assets/companies/klariti.jpg",
    },
  ];
