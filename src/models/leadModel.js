import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  status: {
    type: String,
    enum: ["Prospect", "Negotiation", "Closed"],
    default: "Prospect"
  },
  notes: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
}, { timestamps: true });

const Lead = mongoose.model("Lead", leadSchema);
export default Lead;
