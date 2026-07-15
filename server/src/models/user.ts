import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "Student" | "SocietyAdmin" | "SuperAdmin";
  department: string;
  year: number;
  society?: mongoose.Types.ObjectId;
  interests: string[];
  profileImage?: string;
  isVerified: boolean;
}

const UserSchema = new Schema<IUser>(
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

    role: {
      type: String,
      enum: ["Student", "SocietyAdmin", "SuperAdmin"],
      default: "Student",
    },

    department: {
      type: String,
      required: true,
    },

    year: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },

    society: {
      type: Schema.Types.ObjectId,
      ref: "Society",
    },

    interests: [
      {
        type: String,
      },
    ],

    profileImage: {
      type: String,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IUser>("User", UserSchema);