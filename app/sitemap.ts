import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/journey", "/resume", "/contact"];
  // Only published projects are listed.
  const projects = getProjects().map((project) => `/projects/${project.slug}`);

  return [...pages, ...projects].map((path) => ({
    url: `${siteUrl}${path}`,
    priority: path === "" ? 1 : path.startsWith("/projects/") ? 0.6 : 0.8,
  }));
}
