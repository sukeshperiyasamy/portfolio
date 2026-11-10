import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
import { PROJECT_CATEGORIES, getContent, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: site.projects.title,
    description: site.projects.description,
    path: "/projects",
  });
}

export default function ProjectsPage() {
  const { site: content } = getContent();
  const labels = content.projects;
  const projects = getProjects();
  // Only offer categories that have at least one published project.
  const categories = PROJECT_CATEGORIES.filter((category) =>
    projects.some((project) => project.category.includes(category)),
  );

  return (
    <div className="mx-auto max-w-grid px-5 py-14 md:px-8 md:py-20">
      <h1>{labels.title}</h1>
      <div className="mt-8 md:mt-10">
        <ProjectFilter
          projects={projects}
          categories={categories}
          labels={{
            filterLabel: labels.filterLabel,
            all: labels.all,
            empty: labels.empty,
            cardLink: content.home.featured.cardLink,
          }}
        />
      </div>
    </div>
  );
}
