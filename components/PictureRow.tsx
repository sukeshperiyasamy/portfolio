import Image from "next/image";
import type { Picture } from "@/lib/content";

/**
 * Pictures side by side at equal height: each one is as wide as its shape needs.
 * Wide screen captures stack instead, so their text stays readable.
 * On phones, tall screenshots sit two to a row and other pictures stack.
 */
export function PictureRow({ pictures }: { pictures: Picture[] }) {
  const tall = pictures.every((picture) => picture.height > picture.width * 1.6);
  const wide = pictures.every((picture) => picture.width >= picture.height * 1.55);

  return (
    <ul className={`grid ${wide ? "gap-8" : "gap-4 sm:flex"} ${tall ? "grid-cols-2" : ""}`}>
      {pictures.map((picture) => {
        const ratio = picture.width / picture.height;
        return (
          <li key={picture.src} className="min-w-0" style={{ flex: `${ratio} 1 0%` }}>
            <figure>
              <Image
                src={`/${picture.src}`}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                sizes={tall ? "(min-width: 640px) 180px, 50vw" : "(min-width: 640px) 700px, 100vw"}
                className="h-auto w-full rounded-card border border-border"
              />
              {picture.caption ? (
                <figcaption className="mt-2 text-sm leading-6 text-muted">{picture.caption}</figcaption>
              ) : null}
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
