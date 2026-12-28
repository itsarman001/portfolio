import type { Metadata } from "next";

import { AboutPageContent } from "@/components/AboutPageContent";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "Md Arman is a frontend developer in Kolkata, India building SaaS dashboards, internal tools, and interactive web apps with Vue, Nuxt, React, Next.js, and TypeScript.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <AboutPageContent skillsSlot={<Skills className="max-w-2xl py-2" />} />
  );
}
