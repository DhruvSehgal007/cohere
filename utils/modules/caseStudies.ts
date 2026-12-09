import defaults from "@/utils/caseStudyDefaults.json";
import type { CaseStudyEntry } from "@/utils/caseStudies";
import CaseStudy from "@/utils/models/CaseStudy";
import { connectDB } from "@/utils/modules/db";

let seedPromise: Promise<void> | undefined;

async function initializeCaseStudies() {
  const now = new Date();
  await CaseStudy.bulkWrite(defaults.map(({ id, ...fields }, position) => ({
    updateOne: {
      filter: { _id: id },
      update: {
        $setOnInsert: { ...fields, position, deleted: false, created_at: now, updated_at: now },
      },
      upsert: true,
      timestamps: false,
    },
  })));

  // Custom records already use their creation time as the sort position.
  await CaseStudy.collection.updateMany(
    { $or: [{ created_at: null }, { updated_at: null }] },
    [{
      $set: {
        created_at: {
          $ifNull: ["$created_at", {
            $cond: [{ $gte: ["$position", 1_000_000_000_000] }, { $toDate: "$position" }, now],
          }],
        },
        updated_at: { $ifNull: ["$updated_at", now] },
      },
    }],
  );
}

export async function openCaseStudies() {
  await connectDB();
  seedPromise ??= initializeCaseStudies().catch((error: unknown) => {
    seedPromise = undefined;
    throw error;
  });
  await seedPromise;
  return CaseStudy;
}

export async function getCaseStudies(): Promise<CaseStudyEntry[]> {
  if (!process.env.MONGO_URI) return defaults;
  const model = await openCaseStudies();
  const records = await model.find({ deleted: false }).sort({ position: 1, _id: 1 }).lean();
  return records.map(({ _id, category, title, details, summary, problem, approach, goodPractice, learnings }) => ({
    id: _id, category, title, details, summary, problem, approach, goodPractice, learnings,
  }));
}
