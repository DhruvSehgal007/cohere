import mongoose, { Schema } from "mongoose";
import { programmeCategories, type ProgrammeInput } from "@/utils/programmes";

const schema = new Schema<ProgrammeInput>({
  title: { type: String, required: true },
  date: { type: String, required: true, index: true },
  category: { type: String, required: true, enum: programmeCategories },
  description: { type: String, default: "" },
  location: { type: String, default: "" },
  format: { type: String, default: "" },
  audience: { type: String, default: "" },
  bookingUrl: { type: String, default: "" },
});

const ProgrammeModel = (mongoose.models.Programme as mongoose.Model<ProgrammeInput> | undefined)
  ?? mongoose.model<ProgrammeInput>("Programme", schema);

export default ProgrammeModel;
