const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({
  name: String,
  institution_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Batch", batchSchema);