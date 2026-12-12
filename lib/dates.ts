const DATE_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

/** Formats a Date as `03 Apr 2025` in America/Sao_Paulo. */
export function formatPostDate(date: Date): string {
  return DATE_FORMATTER.format(date);
}

/** Formats experience ranges as `2024 – Present` or `2022 – 2024`. */
export function formatExperienceRange({
  start,
  end,
}: {
  start: string;
  end: string | null;
}): string {
  const startYear = start.slice(0, 4);
  const endLabel = end === null ? "Present" : end.slice(0, 4);
  return `${startYear} – ${endLabel}`;
}
