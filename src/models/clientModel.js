import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
  joinedDate: { type: Date, default: Date.now },
}, { timestamps: true });

const Client = mongoose.model("Client", clientSchema);
export default Client;
