import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Phanera Capital",
  description:
    "Some companies we have shortlisted.",
};

export default function PortfolioPage() {
  return <Portfolio />;
}
