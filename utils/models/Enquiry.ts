import mongoose, { Schema } from "mongoose";
import { enquiryFields, enquiryOptions, type EnquiryInput } from "@/utils/enquiries";

interface Enquiry extends EnquiryInput {
  _id: string;
  createdAt: Date;
  notificationStatus: "pending" | "sent" | "failed";
}

const schema = new Schema<Enquiry>({
  _id: { type: String, required: true },
  firstName: { type: String, required: true, maxlength: enquiryFields.firstName.max },
  lastName: { type: String, required: true, maxlength: enquiryFields.lastName.max },
  companyName: { type: String, required: true, maxlength: enquiryFields.companyName.max },
  email: { type: String, required: true, maxlength: enquiryFields.email.max },
  phone: { type: String, required: true, maxlength: enquiryFields.phone.max },
  city: { type: String, required: true, maxlength: enquiryFields.city.max },
  enquiryType: { type: String, required: true, enum: enquiryOptions.map((option) => option.value) },
  message: { type: String, required: true, maxlength: enquiryFields.message.max },
  notificationStatus: { type: String, enum: ["pending", "sent", "failed"], default: "pending" },
}, { timestamps: true });

schema.index({ createdAt: -1, _id: -1 });

export default (mongoose.models.Enquiry as mongoose.Model<Enquiry> | undefined)
  ?? mongoose.model<Enquiry>("Enquiry", schema);
