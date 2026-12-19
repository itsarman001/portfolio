import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projects
    .filter((project) => project.show && Boolean(project.caseStudy))
    .map((project) => `/projects/${project.id}`);

  const routes = [
    "",
    "/experience",
    "/projects",
    "/about",
    "/skills",
    ...projectRoutes,
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
