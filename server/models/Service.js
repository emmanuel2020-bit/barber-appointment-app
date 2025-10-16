import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide service name"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide service description"],
    },
    duration: {
      type: Number,
      required: [true, "Please provide service duration in minutes"],
    },
    price: {
      type: Number,
      required: [true, "Please provide service price"],
    },
    popular: {
      type: Boolean,
      default: false,
    },
    category: {
      type: String,
      enum: ["haircut", "beard", "shave", "combo", "other"],
      default: "other",
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Service", serviceSchema);
