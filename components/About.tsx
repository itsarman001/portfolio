import { SectionHeading } from "@/components/shared/SectionHeading";
import { about } from "@/data/about";
import { getCurrentAge } from "@/lib/age";

export const About = async () => {
  const age = await getCurrentAge(about.birthDate);

  return (
    <section id="about-me" className="py-10">
      <SectionHeading>about me.</SectionHeading>

      <div className="mt-4 space-y-4 text-base font-normal leading-relaxed text-foreground/90">
        <p className="font-mono text-xs text-muted-foreground">
          {age} · {about.location} · {about.role}
        </p>

        <p>{about.summary}</p>
        <p className="text-muted-foreground">{about.expertise}</p>
      </div>
    </section>
  );
};
