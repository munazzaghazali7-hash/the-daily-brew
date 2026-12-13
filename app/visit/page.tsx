import type { Metadata } from "next";
import { VisitSection } from "@/components/sections/VisitSection";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Placeholder address, hours, and contact details for The Daily Brew, a fictional cafe. Directions are added only when a real address exists.",
};

export default function VisitPage() {
  return <VisitSection heading="h1" detailed />;
}
