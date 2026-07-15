import mongoose, { Schema, Document } from "mongoose";

export interface ISociety extends Document {
  name: string;
  description: string;
  logo?: string;
  category: "Technical" | "Cultural" | "Sports" | "Other";
  facultyCoordinator?: string;
  contactEmail: string;
  socialLinks?: {
    website?: string;
    linkedin?: string;
    instagram?: string;
  };
  isActive: boolean;
}

const SocietySchema = new Schema<ISociety>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    logo: {
      type: String,
    },

    category: {
      type: String,
      enum: ["Technical", "Cultural", "Sports", "Other"],
      required: true,
    },

    facultyCoordinator: {
      type: String,
    },

    contactEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    socialLinks: {
      website: String,
      linkedin: String,
      instagram: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISociety>("Society", SocietySchema);