import mongoose, { Schema, Model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  username?: string;
  password: string;
  role: "admin" | "user";
  sessionVersion?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
    username: { type: String, unique: true, sparse: true, lowercase: true, trim: true },

    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    sessionVersion: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> =
  mongoose.models.User ||
  mongoose.model<IUser>("User", userSchema);

export default User;
