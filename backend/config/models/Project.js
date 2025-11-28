import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  country: String,
  state: String,
  city: String,
  area: String,
  projectType: String,
  activityType: String,
  carbonReduction: String,
  image: String, 
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }        // will store uploaded file name
}, { timestamps: true });
const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  name: String,
  location: String,
  latitude: Number,
  longitude: Number,
  creditsAvailable: Number,
  image: String,
});

module.exports = mongoose.model("Project", ProjectSchema);

export default mongoose.model("Project", projectSchema);