import mongoose, { Schema, type Model } from "mongoose";
import { defaultRating, starRatings, testimonialLimits, type TestimonialFields } from "@/utils/testimonialDefaults";

const schema = new Schema<TestimonialFields>({
  name: { type: String, required: true, maxlength: testimonialLimits.name },
  role: { type: String, default: "", maxlength: testimonialLimits.role },
  quote: { type: String, required: true },
  rating: { type: Number, enum: [...starRatings], default: defaultRating, required: true },
}, { timestamps: true });

const cachedSchema = mongoose.models.Testimonial?.schema;
// Hot reload can keep a model compiled with the previous field validators.
if (cachedSchema?.path("role")?.isRequired ||
  cachedSchema?.path("quote")?.validators.some(({ type }) => type === "maxlength")) {
  mongoose.deleteModel("Testimonial");
}

const Testimonial: Model<TestimonialFields> =
  mongoose.models.Testimonial || mongoose.model("Testimonial", schema);

export default Testimonial;
