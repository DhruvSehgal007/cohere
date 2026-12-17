import mongoose, { Schema } from "mongoose";
import { connectDB } from "@/utils/modules/db";
import { slideFields, type HomeSlide } from "@/utils/homeSlider";

const schema = new Schema({
  _id: String,
  ...Object.fromEntries(Object.keys(slideFields).map(key => [key, String])),
  position: Number, width: Number, height: Number,
  photo: Buffer, version: String,
}, { timestamps: true });

export const Slide = mongoose.models.HomeSlide || mongoose.model("HomeSlide", schema);

export async function getSlides(): Promise<HomeSlide[]> {
  await connectDB();
  const records = await Slide.find().select("-photo -createdAt -updatedAt -__v")
    .sort({ position: 1, createdAt: 1, _id: 1 })
    .lean<(Omit<HomeSlide, "image"> & { version: string })[]>();
  return records.map(({ version, ...slide }) => ({
    ...slide, image: `/api/home-slider/image?id=${slide._id}&v=${version}`,
  }));
}
