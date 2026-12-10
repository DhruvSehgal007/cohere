export const programmeCategories = [
  "PoSH+ Masterclasses",
  "Workshops",
  "Employee Awareness",
  "Internal Committee Training",
  "Expert Sessions",
] as const;

export type ProgrammeInput = {
  title: string;
  date: string;
  category: (typeof programmeCategories)[number];
  description: string;
  location: string;
  format: string;
  audience: string;
  bookingUrl: string;
};

export type Programme = ProgrammeInput & { id: string; slug?: string };

export function programmeSlug({ title, date }: Pick<Programme, "title" | "date">) {
  const name = title.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").slice(0, 150).replace(/^-|-$/g, "");
  return `${name || "programme"}-${date}`;
}

export function programmeEventPath(programme: Programme) {
  return `/events/${programme.slug ?? programmeSlug(programme)}`;
}

export function formatProgrammeDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(date));
}

export function programmeToday() {
  const calendar = new Intl.DateTimeFormat("en", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Kolkata",
  });
  const parts = calendar.formatToParts();
  return ["year", "month", "day"].map((part) => parts.find(({ type }) => type === part)?.value).join("-");
}
