import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: site.contact.title,
    description: site.contact.description,
    path: "/contact",
  });
}

/** Shows a web address without its protocol, for example "github.com/name". */
function shortUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function ContactPage() {
  const labels = site.contact;
  // Email, LinkedIn and GitHub only. A phone number is never shown.
  const links = [
    { label: labels.email, text: site.email, href: `mailto:${site.email}`, external: false },
    {
      label: labels.linkedin,
      text: shortUrl(site.links.linkedin),
      href: site.links.linkedin,
      external: true,
    },
    {
      label: labels.github,
      text: shortUrl(site.links.github),
      href: site.links.github,
      external: true,
    },
  ];

  return (
    <div className="mx-auto max-w-prose px-5 py-14 md:px-8 md:py-20">
      <h1>{labels.title}</h1>
      <p className="mt-5 text-muted">{site.availability}</p>

      <dl aria-label={labels.linksLabel} className="mt-10 border-t border-border">
        {links.map((link) => (
          <div
            key={link.label}
            className="flex flex-col gap-1 border-b border-border py-4 sm:flex-row sm:items-center sm:gap-6"
          >
            <dt className="text-sm text-muted sm:w-28">{link.label}</dt>
            <dd className="min-w-0">
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="inline-flex min-h-11 items-center break-all text-accent underline underline-offset-4 hover:text-accent-hover sm:min-h-0"
              >
                {link.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="contact-form-heading" className="mt-16">
        <h2 id="contact-form-heading">{labels.formTitle}</h2>
        <div className="mt-8">
          <ContactForm email={site.email} labels={labels} />
        </div>
      </section>
    </div>
  );
}
