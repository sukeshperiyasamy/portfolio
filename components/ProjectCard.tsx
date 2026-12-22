import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/Tag";
import type { Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
  /** Text for the link at the bottom of the card, from content. */
  linkLabel: string;
  /** Heading level for the title: h3 under a section heading, h2 directly under the page title. */
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, linkLabel, headingLevel = "h3" }: ProjectCardProps) {
  const Heading = headingLevel;
  return (
    <article className="relative group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-accent">
      <div className="relative aspect-[16/10] border-b border-border bg-accent-soft">
        {project.cover ? (
          <Image
            src={`/${project.cover}`}
            alt=""
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="object-cover"
          />
        ) : (
          <p
            aria-hidden="true"
            className="flex h-full items-center justify-center px-6 text-center font-serif text-2xl text-accent"
          >
            {project.title.split(":")[0]}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[13px] text-muted">{project.status}</p>
        <Heading className="mt-2 text-xl leading-7">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 3).map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
        <p aria-hidden="true" className="mt-auto pt-6 text-[15px] font-medium text-accent">
          {linkLabel} <span>&rarr;</span>
        </p>
      </div>
    </article>
  );
}
