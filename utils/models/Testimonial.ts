import mongoose, { Schema, type Model } from "mongoose";
import { defaultRating, starRatings, testimonialLimits, type TestimonialFields } from "@/utils/testimonialDefaults";

const schema = new Schema<TestimonialFields>({
  name: { type: String, required: true, maxlength: testimonialLimits.name },
  role: { type: String, default: "", maxlength: testimonialLimits.role },
  quote: { type: String, required: true, maxlength: testimonialLimits.quote },
  rating: { type: Number, enum: [...starRatings], default: defaultRating, required: true },
}, { timestamps: true });

if (mongoose.models.Testimonial?.schema.path("role")?.isRequired) {
  mongoose.deleteModel("Testimonial");
}

const Testimonial: Model<TestimonialFields> =
  mongoose.models.Testimonial || mongoose.model("Testimonial", schema);

export default Testimonial;
