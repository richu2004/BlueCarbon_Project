import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },        // unique id
    time: { type: String, required: true },
    status: { type: String, enum: ["Verified", "Pending"], default: "Pending" },
    buyer: { type: String, required: true },
    partner: { type: String, required: true },
    project: { type: String, required: true },
    credits: { type: Number, required: true },
    value: { type: Number, required: true }      // price per credit
  },
  { timestamps: true }
);
const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  projectName: String,
  credits: Number,
  amount: Number,
  buyer: String,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Transaction", TransactionSchema);

export default mongoose.model("Transaction", transactionSchema);