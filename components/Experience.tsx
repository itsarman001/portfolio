import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experiences } from "@/data/experience";

export const Experience = () => {
  const sorted = [...experiences].sort((a, b) => b.year - a.year);

  return (
    <section id="experience-section" className="py-10">
      <SectionHeading>experience.</SectionHeading>
      <ExperienceTimeline items={sorted} />
    </section>
  );
};
