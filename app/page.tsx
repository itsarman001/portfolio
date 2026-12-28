import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { ToolsMarquee } from "@/components/ToolsMarquee";
import { GithubContributions } from "@/components/GithubContributions";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <ToolsMarquee />
      <GithubContributions />
    </>
  );
}
