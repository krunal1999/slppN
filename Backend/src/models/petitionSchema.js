import mongoose, { Schema } from "mongoose";

const petitionSchema = new Schema({
  petitioner_details: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    default: null,
  },
  content: {
    type: String,
  },
  status: {
    type: String,
    default: "open",
  },
  response: {
    type: String,
    default: "No response yet",
  },
  current_signature_count: {
    type: Number,
    default: 0,
  },
  threshold_signature_count: {
    type: Number,
    default: 2,
  },
  signatures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

export const Petition = mongoose.model("Petition", petitionSchema);
