import mongoose, { Schema } from "mongoose";

const schema = new Schema({
  name: { type: String, required: true },
  organization: { type: String, required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true },
  section: { type: String, required: true },
  documentId: { type: String, required: true },
  fileId: { type: String, required: true },
  filename: { type: String, required: true },
  requestedAt: { type: Date, default: Date.now },
}, { collection: "pdf_form_data", versionKey: false });

type Submission = mongoose.InferSchemaType<typeof schema>;
export const PdfFormData = (mongoose.models.PdfFormData as mongoose.Model<Submission> | undefined)
  ?? mongoose.model("PdfFormData", schema);
