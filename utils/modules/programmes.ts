import { cache } from "react";
import ProgrammeModel from "@/utils/models/Programme";
import { programmeSlug, type Programme } from "@/utils/programmes";
import { connectDB } from "./db";

export const getProgrammes = cache(async (): Promise<Programme[]> => {
  await connectDB();
  const records = await ProgrammeModel.find()
    .select("title date category description location format audience bookingUrl")
    .sort({ date: 1, _id: 1 })
    .lean();
  const slugCounts = new Map<string, number>();
  return records.map(({ _id, ...programme }) => {
    const base = programmeSlug(programme);
    const count = (slugCounts.get(base) ?? 0) + 1;
    slugCounts.set(base, count);
    return { ...programme, id: String(_id), slug: count === 1 ? base : `${base}-${count}` };
  });
});

export async function getProgramme(slugOrId: string): Promise<Programme | null> {
  const programmes = await getProgrammes();
  return programmes.find(({ id, slug }) => slug === slugOrId || id === slugOrId) ?? null;
}
