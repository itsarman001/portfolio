import { about } from "@/data/about";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { SITE_TIMEZONE, SITE_URL } from "@/data/site";
import { skills } from "@/data/skills";

export function buildLlmsTxt(age: number): string {
  const visibleProjects = projects.filter((project) => project.show);
  const exp = experiences[0];

  const lines: string[] = [
    `# ${about.name}`,
    "",
    `> ${about.role} (${age}) based in ${about.location}. Previously a ${exp?.role ?? "Frontend Developer"} at ${exp?.company.name ?? "Wiseboxs Softworks Pvt Ltd"} (${exp?.employment.startDate ?? "20 Jan 2025"} – ${exp?.employment.endDate ?? "1 Oct 2026"}). Open to new roles. Currently building ${about.currentlyBuilding}.`,
    "",
    "## Full Portfolio",
    `- [Full Markdown Portfolio](${SITE_URL}/index.md): Complete structured portfolio (about, experience, projects, tech stack, contact)`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): Overview and all sections`,
    `- [Experience](${SITE_URL}/#experience-section): Work history`,
    `- [Projects](${SITE_URL}/projects): Selected work`,
    `- [About](${SITE_URL}/about): Background and age`,
    `- [Skills](${SITE_URL}/#skills): Tech stack`,
    "",
    "## Selected Projects",
    ...visibleProjects.map((project) => {
      const status = project.status ? ` (${project.status})` : "";
      const refUrl = project.links.live || project.links.source || `${SITE_URL}/projects/${project.id}`;
      return `- [${project.name}${status}](${SITE_URL}/projects/${project.id}): ${project.description} (${refUrl})`;
    }),
    "",
    "## Links",
    `- [GitHub](${about.social.github})`,
    `- [LinkedIn](${about.social.linkedin})`,
    `- [X](${about.social.twitter})`,
    `- [Email](mailto:${about.social.email})`,
  ];

  return lines.join("\n");
}

export function buildIndexMarkdown(age: number): string {
  const visibleProjects = projects.filter((project) => project.show);
  const visibleSkills = skills.filter((group) => group.visible);
  const githubBase = about.social.github.replace(/\/$/, "");

  const lines: string[] = [
    `# ${about.name}`,
    "",
    `> ${about.role} · ${about.location} · Open to new roles`,
    "",
    `- **Currently building:** ${about.currentlyBuilding}`,
    `- **Open-source repositories:** ${about.openSourceRepos.map((repo) => `[${repo}](${githubBase}/${repo})`).join(", ")}`,
    `- **Timezone:** ${SITE_TIMEZONE}`,
    "",
    "## About",
    "",
    `- **Age:** ${age}`,
    `- **Location:** ${about.location}`,
    `- **Role:** ${about.role}`,
    "",
    about.summary,
    "",
    about.expertise,
    "",
    "## Experience",
  ];

  for (const item of experiences) {
    lines.push(
      "",
      `### ${item.role} — [${item.company.name}](${item.company.website})`,
      `*${item.employment.startDate} – ${item.employment.endDate ?? "Present"} · ${item.employment.type} · ${item.employment.location}*`,
      "",
      item.summary ?? "",
      "",
      ...item.responsibilities.map((task) => `- ${task}`),
      "",
      `**Technologies:** ${item.technologies.join(", ")}`,
    );
  }

  lines.push("", "## Projects");

  for (const project of visibleProjects) {
    const status = project.status ? ` (${project.status})` : "";
    const links = [
      project.links.landing ? `[Landing](${project.links.landing})` : "",
      project.links.live ? `[Live](${project.links.live})` : "",
      project.links.source ? `[Source](${project.links.source})` : "",
      `[Details](${SITE_URL}/projects/${project.id})`,
    ]
      .filter(Boolean)
      .join(" · ");

    lines.push(
      "",
      `### ${project.name}${status}`,
      links,
      "",
      project.description,
      "",
      ...project.features.map((feature) => `- ${feature}`),
      "",
      `**Stack:** ${project.technologies.join(", ")}`,
    );
  }

  lines.push("", "## Tech Stack");

  for (const group of visibleSkills) {
    lines.push(`- **${group.category}:** ${group.items.join(", ")}`);
  }

  lines.push(
    "",
    "## Connect",
    "",
    `- **Email:** ${about.social.email}`,
    `- **GitHub:** ${about.social.github}`,
    `- **LinkedIn:** ${about.social.linkedin}`,
    `- **X:** ${about.social.twitter}`,
  );

  return lines.join("\n");
}
