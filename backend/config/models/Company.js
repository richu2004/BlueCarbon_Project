// models/Company.js
import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    wallet: { type: String, required: true },
    regNumber: { type: String },
    sector: { type: String },
    verified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);