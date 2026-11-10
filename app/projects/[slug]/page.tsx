import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Prose } from "@/components/Prose";
import { Tag } from "@/components/Tag";
import { getProject, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

// Every case study is prerendered at build time, so the page may read its slug directly.
export const instant = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const labels = site.projects;
  const projects = getProjects();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;
  const hasLinks = Boolean(project.links.live || project.links.github);

  return (
    <article>
      <div className="mx-auto max-w-prose px-5 pt-10 pb-16 md:px-8 md:pt-14 md:pb-24">
        <p>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center text-[15px] text-muted underline-offset-4 hover:text-accent hover:underline"
          >
            <span aria-hidden="true">&larr;&nbsp;</span>
            {labels.back}
          </Link>
        </p>

        <header className="mt-6">
          <h1>{project.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{project.summary}</p>
        </header>

        <dl className="mt-10 grid gap-x-8 gap-y-5 border-y border-border py-6 text-[15px] sm:grid-cols-[110px_1fr]">
          {project.role ? (
            <div className="sm:contents">
              <dt className="mb-1 text-muted sm:mb-0">{labels.role}</dt>
              <dd>{project.role}</dd>
            </div>
          ) : null}
          {project.status ? (
            <div className="sm:contents">
              <dt className="mb-1 text-muted sm:mb-0">{labels.status}</dt>
              <dd>{project.status}</dd>
            </div>
          ) : null}
          {project.stack.length > 0 ? (
            <div className="sm:contents">
              <dt className="mb-1 text-muted sm:mb-0">{labels.stack}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>

        {hasLinks ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.live ? (
              <Button href={project.links.live} variant="primary">
                {labels.live}
              </Button>
            ) : null}
            {project.links.github ? (
              <Button href={project.links.github}>{labels.github}</Button>
            ) : null}
          </div>
        ) : null}

        {project.screenshots.length > 0 ? (
          <section aria-labelledby="screenshots-heading" className="mt-14">
            <h2 id="screenshots-heading">{labels.screenshots}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((path, position) => (
                <li
                  key={path}
                  className="relative aspect-[16/10] overflow-hidden rounded-card border border-border bg-bg"
                >
                  <Image
                    src={`/${path}`}
                    alt={`${project.title}: ${labels.screenshotAlt} ${position + 1}`}
                    fill
                    sizes="(min-width: 640px) 360px, 100vw"
                    className="object-contain"
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.sections.map((section) => (
          <section key={section.heading} className="mt-14">
            <h2>{section.heading}</h2>
            <div className="mt-5">
              <Prose markdown={section.markdown} />
            </div>
          </section>
        ))}
      </div>

      {previous || next ? (
        <nav aria-label={labels.pagination} className="border-t border-border">
          <div className="mx-auto grid max-w-prose gap-4 px-5 py-10 sm:grid-cols-2 md:px-8">
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group rounded-card border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="text-[13px] text-muted">
                  <span aria-hidden="true">&larr; </span>
                  {labels.previous}
                </span>
                <span className="mt-1 block font-serif text-lg leading-snug group-hover:text-accent">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group rounded-card border border-border bg-surface p-5 transition-colors hover:border-accent sm:text-right"
              >
                <span className="text-[13px] text-muted">
                  {labels.next}
                  <span aria-hidden="true"> &rarr;</span>
                </span>
                <span className="mt-1 block font-serif text-lg leading-snug group-hover:text-accent">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
    </article>
  );
}
