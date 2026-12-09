import mongoose, { Schema, type Model } from "mongoose";
import type { AdvisoryDocument, AdvisoryEntry, AdvisoryFile } from "@/utils/advisories";

type StoredFile = AdvisoryFile & { path?: string; data?: Buffer };
export type AdvisoryRecord = Omit<AdvisoryEntry, "id" | "documents" | "image"> & {
  _id: string;
  documents: (AdvisoryDocument & StoredFile)[];
  image?: StoredFile;
  position: number;
  deleted: boolean;
};

const fileFields = {
  id: String, name: String, type: String, size: Number, path: String,
  data: { type: Buffer, select: false },
};

const schema = new Schema<AdvisoryRecord>({
  _id: String,
  title: String,
  description: String,
  source: String,
  documents: [new Schema({ ...fileFields, label: String }, { _id: false })],
  image: new Schema(fileFields, { _id: false }),
  position: Number,
  deleted: { type: Boolean, default: false },
}, {
  collection: "advisory",
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
});

export default (mongoose.models.Advisory as Model<AdvisoryRecord> | undefined)
  ?? mongoose.model<AdvisoryRecord>("Advisory", schema);
