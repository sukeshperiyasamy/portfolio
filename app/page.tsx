import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { Prose } from "@/components/Prose";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { getContent, getFeaturedProjects } from "@/lib/content";
import { formatPeriod } from "@/lib/dates";

const textLink =
  "text-[15px] font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline";

export default function Home() {
  const { site, bio, skills, experience, education, achievements } = getContent();
  const featured = getFeaturedProjects();
  const labels = site.home;
  const resumeHref = `/${site.resumeMaster}`;
  const latestDegree = education[0];

  const facts = [
    { label: labels.facts.location, value: site.location },
    latestDegree
      ? { label: labels.facts.education, value: `${latestDegree.degree}, ${latestDegree.school}` }
      : null,
    { label: labels.facts.availability, value: site.availability },
  ].filter((fact) => fact !== null);

  return (
    <>
      <section aria-labelledby="hero-heading">
        <div className="mx-auto grid max-w-grid gap-10 px-5 pb-12 pt-16 md:grid-cols-[1fr_auto] md:items-center md:gap-16 md:px-8 md:pb-16 md:pt-24">
          <div className="max-w-[680px]">
            <h1 id="hero-heading" className="md:text-[3.25rem] md:leading-[3.75rem]">
              {site.name}
            </h1>
            <p className="mt-3 font-serif text-2xl leading-8 text-accent md:text-[1.75rem] md:leading-9">
              {site.headline}
            </p>
            <p className="mt-5 max-w-[560px] text-lg leading-8 text-muted">{site.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects" variant="primary">
                {labels.buttons.projects}
              </Button>
              <Button href={resumeHref} download>
                {labels.buttons.resume}
              </Button>
              <Button href="/contact">{labels.buttons.contact}</Button>
            </div>
          </div>

          {site.photo ? (
            <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-card border border-border md:w-[300px] md:max-w-none">
              <Image
                src={`/${site.photo}`}
                alt={labels.photoAlt}
                fill
                priority
                sizes="(min-width: 768px) 300px, 280px"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>

        <div className="mx-auto max-w-grid px-5 pb-14 md:px-8 md:pb-20">
          <dl
            aria-label={labels.facts.label}
            className="grid gap-x-10 gap-y-6 border-t border-border pt-8 md:grid-cols-[1fr_1.4fr_1.6fr]"
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[13px] uppercase tracking-[0.08em] text-muted">{fact.label}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {featured.length > 0 ? (
        <Section
          id="featured"
          title={labels.featured.title}
          action={
            <Link href="/projects" className={textLink}>
              {labels.featured.all} <span aria-hidden="true">&rarr;</span>
            </Link>
          }
        >
          <ul className="grid gap-5 md:grid-cols-6">
            {/* Rows of three; a last row of two fills the full width. */}
            {featured.map((project, index) => (
              <li
                key={project.slug}
                className={
                  featured.length % 3 === 2 && index >= featured.length - 2
                    ? "md:col-span-3"
                    : "md:col-span-2"
                }
              >
                <ProjectCard project={project} linkLabel={labels.featured.cardLink} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {bio.short ? (
        <Section id="about" title={labels.about.title} layout="split">
          <div className="text-lg leading-8">
            <Prose markdown={bio.short} />
          </div>
          <p className="mt-6">
            <Link href="/journey" className={textLink}>
              {labels.about.more} <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </Section>
      ) : null}

      {experience.length > 0 ? (
        <Section id="experience" title={labels.experience.title} layout="split">
          <ol className="divide-y divide-border border-y border-border">
            {experience.map((item) => (
              <li
                key={`${item.role}-${item.org}`}
                className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[150px_minmax(0,1fr)]"
              >
                <p className="text-sm leading-7 text-muted">
                  {formatPeriod(item.from, item.to, labels.periodJoiner)}
                </p>
                <div>
                  <h3 className="text-lg leading-7">{item.role}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.org}</p>
                  {item.project ? (
                    <p className="mt-1 text-[15px] leading-relaxed">{item.project}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            <a href={resumeHref} download className={textLink}>
              {labels.experience.resume} <span aria-hidden="true">&darr;</span>
            </a>
          </p>
        </Section>
      ) : null}

      {education.length > 0 ? (
        <Section id="education" title={labels.education.title} layout="split">
          <ol className="divide-y divide-border border-y border-border">
            {education.map((item) => (
              <li
                key={item.degree}
                className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[150px_minmax(0,1fr)]"
              >
                <p className="text-sm leading-7 text-muted">
                  {formatPeriod(item.from, item.to, labels.periodJoiner)}
                </p>
                <div>
                  <h3 className="text-lg leading-7">{item.degree}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.school}</p>
                  <p className="mt-1 text-[15px] leading-relaxed">
                    {labels.education.cgpa} {item.cgpa}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {achievements.achievements.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-lg leading-7">{labels.education.achievements}</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-accent">
                {achievements.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </Section>
      ) : null}

      <Section id="skills" title={labels.skills.title} layout="split">
        <dl className="space-y-7">
          {skills.map((group) => (
            <div key={group.name}>
              <dt className="font-serif text-lg leading-7">{group.name}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title={labels.contact.title} layout="split">
        <p className="text-lg leading-8">{site.availability}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${site.email}`} variant="primary">
            {labels.contact.email}
          </Button>
          <Button href={site.links.linkedin}>{labels.contact.linkedin}</Button>
          <Button href={site.links.github}>{labels.contact.github}</Button>
        </div>
      </Section>
    </>
  );
}
