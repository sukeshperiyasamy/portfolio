import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: site.resume.title,
    description: site.resume.description,
    path: "/resume",
  });
}

export default function ResumePage() {
  const labels = site.resume;
  // Only the public resume (no phone number) is ever copied into public/.
  const file = `/${getContent().site.resumeMaster}`;

  return (
    <div className="mx-auto max-w-grid px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h1>{labels.title}</h1>
        <div className="flex flex-wrap gap-3">
          <Button href={file} variant="primary" download>
            {labels.download}
          </Button>
          <Button href={file} newTab>
            {labels.open}
          </Button>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-card border border-border bg-surface">
        <object
          data={`${file}#view=FitH`}
          type="application/pdf"
          aria-label={labels.viewerTitle}
          className="block h-[70vh] min-h-[480px] w-full md:h-[1100px]"
        >
          <p className="p-6 text-muted">{labels.fallback}</p>
        </object>
      </div>
    </div>
  );
}
