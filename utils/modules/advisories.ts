import advisoryDefaults from "@/utils/advisoryDefaults.json";
import judgmentDefaults from "@/utils/judgmentDefaults.json";
import resourceDefaults from "@/utils/resourceDefaults.json";
import type { AdvisoryEntry, AdvisorySummary } from "@/utils/advisories";
import Advisory, { Judgment, Resource, type AdvisoryRecord } from "@/utils/models/Advisory";
import { connectDB } from "@/utils/modules/db";

function createRepository(model: typeof Advisory, defaults: typeof advisoryDefaults) {
  let seed: Promise<unknown> | undefined;

  async function openAdvisories() {
    await connectDB();
    const now = new Date();
    seed ??= model.bulkWrite(defaults.map(({ id, ...fields }) => ({
      updateOne: {
        filter: { _id: id },
        update: { $setOnInsert: { ...fields, created_at: now, updated_at: now, deleted: false } },
        upsert: true,
        timestamps: false,
      },
    }))).catch((error: unknown) => {
      seed = undefined;
      throw error;
    });
    await seed;
    return model;
  }

  function toSummary({ _id, title, description, source }: Pick<AdvisoryRecord, "_id" | "title" | "description" | "source">): AdvisorySummary {
    return { id: _id, title, description, source };
  }

  async function getAdvisories(): Promise<AdvisorySummary[]> {
    if (!process.env.MONGO_URI) return defaults.map(({ id, title, description, source }) => ({ id, title, description, source }));
    const model = await openAdvisories();
    const records = await model.find({ deleted: false }).select("_id title description source image.id").sort({ position: 1, _id: 1 }).lean();
    return records.map((record) => ({ ...toSummary(record), imageId: record.image?.id }));
  }

  async function getAdvisory(id: string): Promise<AdvisoryEntry | undefined> {
    if (!process.env.MONGO_URI) return defaults.find((item) => item.id === id);
    const model = await openAdvisories();
    const record = await model.findOne({ _id: id, deleted: false }).lean();
    if (!record) return;
    return { ...toSummary(record), documents: record.documents, image: record.image };
  }

  async function getAdvisoryFile(id: string, file: string) {
    if (!process.env.MONGO_URI) {
      return defaults.find((item) => item.id === id)?.documents.find((item) => item.id === file);
    }
    const model = await openAdvisories();
    const record = await model.findOne({
      _id: id,
      deleted: false,
      $or: [{ "documents.id": file }, { "image.id": file }],
    }).select("+documents.data +image.data");
    return record?.image?.id === file ? record.image : record?.documents.find((item) => item.id === file);
  }

  return { openAdvisories, getAdvisories, getAdvisory, getAdvisoryFile };
}

export const { openAdvisories, getAdvisories, getAdvisory, getAdvisoryFile } =
  createRepository(Advisory, advisoryDefaults);

export const {
  openAdvisories: openResources,
  getAdvisories: getResources,
  getAdvisory: getResource,
  getAdvisoryFile: getResourceFile,
} = createRepository(Resource, resourceDefaults);

export const {
  openAdvisories: openJudgments,
  getAdvisories: getJudgments,
  getAdvisory: getJudgment,
  getAdvisoryFile: getJudgmentFile,
} = createRepository(Judgment, judgmentDefaults);
