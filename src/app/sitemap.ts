import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/projects",
    "/transparency",
    "/about",
    "/donate",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const projectPages = projects.map((project) => `/projects/${project.slug}`);

  return [...staticPages, ...projectPages].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));
}
