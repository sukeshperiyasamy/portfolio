"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/content";

type ProjectFilterProps = {
  projects: Project[];
  categories: readonly string[];
  labels: { filterLabel: string; all: string; empty: string; cardLink: string };
};

export function ProjectFilter({ projects, categories, labels }: ProjectFilterProps) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active
    ? projects.filter((project) => (project.category as string[]).includes(active))
    : projects;
  const options: { key: string | null; label: string }[] = [
    { key: null, label: labels.all },
    ...categories.map((category) => ({ key: category, label: category })),
  ];

  return (
    <>
      <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.key === active;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(option.key)}
              className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
                selected
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface text-text hover:border-accent hover:text-accent"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-8 md:mt-10">
        {visible.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} linkLabel={labels.cardLink} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">{labels.empty}</p>
        )}
      </div>
    </>
  );
}
