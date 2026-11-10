import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.common.notFound.title,
  robots: { index: false },
};

export default function NotFound() {
  const labels = site.common.notFound;

  return (
    <div className="mx-auto max-w-prose px-5 py-20 md:px-8 md:py-28">
      <h1>{labels.title}</h1>
      <p className="mt-5 text-muted">{labels.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" variant="primary">
          {labels.home}
        </Button>
        <Button href="/projects">{labels.projects}</Button>
      </div>
    </div>
  );
}
