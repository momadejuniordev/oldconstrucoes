import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://oldconstrucoes.co.mz";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/team",
    "/cotacao",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
