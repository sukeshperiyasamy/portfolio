import type { Metadata } from "next";
import { Letter } from "@/components/Letter";
import { Timeline } from "@/components/Timeline";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: getContent().journey.title,
    description: site.journey.description,
    path: "/journey",
  });
}

export default function JourneyPage() {
  const { journey, motivationLetter } = getContent();
  const labels = site.journey;

  return (
    <div className="mx-auto max-w-prose px-5 py-14 md:px-8 md:py-20">
      <div className="print:hidden">
        <h1>{journey.title}</h1>
        <div className="mt-10 md:mt-14">
          <Timeline entries={journey.entries} label={labels.timelineLabel} />
        </div>
      </div>

      {/* The letter stays off the site while any of its paragraphs still has a TODO. */}
      {motivationLetter.complete ? (
        <div className="mt-20 border-t border-border pt-16 md:mt-28 md:pt-24 print:mt-0 print:border-0 print:pt-0">
          <Letter
            title={labels.letterTitle}
            printLabel={labels.print}
            markdown={motivationLetter.markdown}
          />
        </div>
      ) : null}
    </div>
  );
}
