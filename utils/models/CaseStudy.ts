import mongoose, { Schema, type Model } from "mongoose";
import type { CaseStudyContent } from "@/utils/caseStudies";

type CaseStudyRecord = CaseStudyContent & {
  _id: string;
  position: number;
  deleted: boolean;
  created_at: Date;
  updated_at: Date;
};

const schema = new Schema<CaseStudyRecord>({
  _id: String,
  category: String,
  title: String,
  details: [{ _id: false, label: String, value: String }],
  summary: Schema.Types.Mixed,
  problem: Schema.Types.Mixed,
  approach: Schema.Types.Mixed,
  goodPractice: Schema.Types.Mixed,
  learnings: [Schema.Types.Mixed],
  position: Number,
  deleted: { type: Boolean, default: false },
}, {
  collection: "casestudy",
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
});

export default (mongoose.models.CaseStudy as Model<CaseStudyRecord> | undefined)
  ?? mongoose.model<CaseStudyRecord>("CaseStudy", schema);
