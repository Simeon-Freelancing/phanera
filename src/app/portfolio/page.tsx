import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Phanera Capital",
  description:
    "Meet the consumer health companies building accessible healthcare solutions across Africa.",
};

export default function PortfolioPage() {
  return <Portfolio />;
}
