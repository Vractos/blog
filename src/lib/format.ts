import { site } from "@/lib/site";

const short = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: site.timezone,
});

const long = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: site.timezone,
});

const yearOnly = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  timeZone: site.timezone,
});

/** "3 Apr 2025" — used in lists. */
export const formatShortDate = (date: Date) => short.format(date);

/** "April 3, 2025" — used on the post page. */
export const formatLongDate = (date: Date) => long.format(date);

export const getYear = (date: Date) => yearOnly.format(date);
