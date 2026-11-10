import { PrintButton } from "@/components/PrintButton";
import { Prose } from "@/components/Prose";

type LetterProps = {
  title: string;
  printLabel: string;
  markdown: string;
};

/**
 * The motivation letter as a readable sheet. In print, only the sheet's text
 * is kept (see the print rules in app/globals.css).
 */
export function Letter({ title, printLabel, markdown }: LetterProps) {
  return (
    <section id="motivation-letter" aria-labelledby="letter-heading" className="scroll-mt-8">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <h2 id="letter-heading">{title}</h2>
        <PrintButton label={printLabel} />
      </div>
      <div className="letter-sheet mt-8 rounded-card border border-border bg-surface px-6 py-8 md:px-12 md:py-12">
        <Prose markdown={markdown} />
      </div>
    </section>
  );
}
