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

export type Programme = ProgrammeInput & { id: string };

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
