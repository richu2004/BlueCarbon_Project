import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  orgName: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: {
    type: String,
    enum: ["individual", "org", "project-developer", "verifier", "company"],
    default: "individual"
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);