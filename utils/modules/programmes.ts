import ProgrammeModel from "@/utils/models/Programme";
import type { Programme } from "@/utils/programmes";
import { connectDB } from "./db";

export async function getProgrammes(): Promise<Programme[]> {
  await connectDB();
  const records = await ProgrammeModel.find()
    .select("title date category description location format audience bookingUrl")
    .sort({ date: 1, _id: 1 })
    .lean();
  return records.map(({ _id, ...programme }) => ({ ...programme, id: String(_id) }));
}
