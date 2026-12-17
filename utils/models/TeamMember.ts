import mongoose, { Schema } from "mongoose";
import { connectDB } from "@/utils/modules/db";
import type { TeamProfile } from "@/utils/team";

const schema = new Schema({
  _id: String,
  name: String,
  role: String,
  bio: String,
  image: String,
  portrait: String,
  avatar: String,
  photoVersion: String,
  position: { type: Number, default: 1000 },
}, { timestamps: true });

// Hot reload can retain the old single-image schema and drop portrait updates.
const cached = mongoose.models.TeamMember;
if (cached && (!cached.schema.path("portrait") || !cached.schema.path("avatar"))) {
  mongoose.deleteModel("TeamMember");
}
export const TeamMember = mongoose.models.TeamMember || mongoose.model("TeamMember", schema);

export async function getTeam(): Promise<TeamProfile[]> {
  await connectDB();
  const rows = await TeamMember.aggregate<{
    _id: string; name: string; role: string; bio: string; photoVersion: string; hasAvatar: boolean;
  }>([
    { $sort: { position: 1, createdAt: 1, _id: 1 } },
    { $project: {
      name: 1, role: 1, bio: 1, photoVersion: 1,
      hasAvatar: { $eq: [{ $type: "$avatar" }, "string"] },
    } },
  ]);
  return rows.map(({ _id, name, role, bio, photoVersion, hasAvatar }) => {
    const url = `/api/team/photo/${_id}?v=${photoVersion}&type=`;
    return {
      _id, name, role, bio,
      cardImage: url + "card",
      largeImage: url + "portrait",
      avatarImage: url + (hasAvatar ? "avatar" : "card"),
    };
  });
}
