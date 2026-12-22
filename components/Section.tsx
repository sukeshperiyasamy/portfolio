type SectionProps = {
  id: string;
  title: string;
  kicker?: string;
  /** Optional link or button shown beside the title. */
  action?: React.ReactNode;
  /**
   * "stack" puts the title above full-width content (for card grids).
   * "split" puts the title in a left column and the content at reading width beside it.
   */
  layout?: "stack" | "split";
  children: React.ReactNode;
};

export function Section({ id, title, kicker, action, layout = "stack", children }: SectionProps) {
  const headingId = `${id}-heading`;
  const heading = (
    <div>
      {kicker ? <p className="mb-2 text-sm text-muted">{kicker}</p> : null}
      <h2 id={headingId}>{title}</h2>
    </div>
  );

  return (
    <section aria-labelledby={headingId} className="border-t border-border">
      {layout === "split" ? (
        <div className="mx-auto max-w-grid px-5 py-14 md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-16 md:px-8 md:py-20 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div>
            {heading}
            {action ? <div className="mt-3">{action}</div> : null}
          </div>
          <div className="mt-7 max-w-prose md:mt-1.5">{children}</div>
        </div>
      ) : (
        <div className="mx-auto max-w-grid px-5 py-14 md:px-8 md:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            {heading}
            {action}
          </div>
          <div className="mt-8 md:mt-10">{children}</div>
        </div>
      )}
    </section>
  );
}
