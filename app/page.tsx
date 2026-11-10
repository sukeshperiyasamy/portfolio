import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { Prose } from "@/components/Prose";
import { Section } from "@/components/Section";
import { getContent, getFeaturedProjects } from "@/lib/content";

const textLink =
  "text-[15px] font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline";

export default function Home() {
  const { site, bio, skills } = getContent();
  const featured = getFeaturedProjects();
  const labels = site.home;

  return (
    <>
      <section aria-labelledby="hero-heading">
        <div className="mx-auto grid max-w-grid gap-10 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center md:gap-16 md:px-8 md:py-24">
          <div className="max-w-[640px]">
            <h1 id="hero-heading">{site.name}</h1>
            <p className="mt-3 font-serif text-2xl leading-8 text-accent">{site.headline}</p>
            <p className="mt-5 text-muted">{site.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects" variant="primary">
                {labels.buttons.projects}
              </Button>
              <Button href={`/${site.resumeMaster}`} download>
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
          <ul className="grid gap-5 md:grid-cols-3">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} linkLabel={labels.featured.cardLink} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {bio.short ? (
        <Section id="about" title={labels.about.title} width="prose">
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

      <Section id="skills" title={labels.skills.title}>
        <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.name}>
              <dt className="font-serif text-xl">{group.name}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title={labels.contact.title} width="prose">
        <p className="text-muted">{site.availability}</p>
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
