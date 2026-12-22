import { PictureRow } from "@/components/PictureRow";
import { Prose } from "@/components/Prose";
import type { JourneyEntry } from "@/lib/content";

/** A vertical timeline: a thin rail with one dot per entry. */
export function Timeline({ entries, label }: { entries: JourneyEntry[]; label: string }) {
  return (
    <ol aria-label={label} className="relative border-l border-border">
      {entries.map((entry) => (
        <li key={entry.title} className="relative pb-12 pl-7 last:pb-0 md:pl-10">
          <span
            aria-hidden="true"
            className="absolute top-[7px] -left-[5px] h-[9px] w-[9px] rounded-full border border-accent bg-bg"
          />
          {entry.period ? <p className="text-sm text-muted">{entry.period}</p> : null}
          <h2 className="mt-1 text-[1.375rem] leading-8">{entry.title}</h2>
          <div className="mt-3 text-muted">
            <Prose markdown={entry.markdown} />
          </div>
          {entry.photos.length > 0 ? (
            <div className="mt-6">
              <PictureRow pictures={entry.photos} />
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
