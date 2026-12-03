import mongoose, { Schema } from "mongoose";
import { defaultRating, starRatings, testimonialLimits } from "@/utils/testimonialDefaults";

const testimonialSchema = new Schema({
  name: { type: String, required: true, maxlength: testimonialLimits.name },
  role: { type: String, required: true, maxlength: testimonialLimits.role },
  quote: { type: String, required: true, maxlength: testimonialLimits.quote },
  rating: { type: Number, enum: [...starRatings], default: defaultRating, required: true },
});

const schema = new Schema({
  _id: { type: String },
  testimonials: [testimonialSchema],
});

const cachedModel = mongoose.models.TestimonialSection;
// A running dev server can still have the schema compiled before ratings were added.
if (cachedModel && !cachedModel.schema.path("testimonials.rating")) {
  mongoose.deleteModel("TestimonialSection");
}

export default mongoose.models.TestimonialSection ||
  mongoose.model("TestimonialSection", schema);
