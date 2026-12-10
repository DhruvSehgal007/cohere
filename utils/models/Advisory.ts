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

function createSchema(collection: string) {
  return new Schema<AdvisoryRecord>({
    _id: String,
    title: String,
    description: String,
    source: String,
    documents: [new Schema({ ...fileFields, label: String }, { _id: false })],
    image: new Schema(fileFields, { _id: false }),
    position: Number,
    deleted: { type: Boolean, default: false },
  }, {
    collection,
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  });
}

export default (mongoose.models.Advisory as Model<AdvisoryRecord> | undefined)
  ?? mongoose.model<AdvisoryRecord>("Advisory", createSchema("advisory"));

export const Resource = (mongoose.models.Resource as Model<AdvisoryRecord> | undefined)
  ?? mongoose.model<AdvisoryRecord>("Resource", createSchema("resource"));

export const Judgment = (mongoose.models.Judgment as Model<AdvisoryRecord> | undefined)
  ?? mongoose.model<AdvisoryRecord>("Judgment", createSchema("judgment"));
