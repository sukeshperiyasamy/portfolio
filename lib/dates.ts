const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Turns "2026-05" into "May 2026". Years and words such as "Present" are returned unchanged. */
export function formatDate(value: string | number): string {
  const text = String(value);
  const match = /^(\d{4})-(\d{2})$/.exec(text);
  if (!match) return text;
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : text;
}

/** A period such as "May 2026 to Present". A single date is shown when both ends match. */
export function formatPeriod(from: string | number, to: string | number, joiner: string): string {
  const start = formatDate(from);
  const end = formatDate(to);
  return start === end ? start : `${start} ${joiner} ${end}`;
}
