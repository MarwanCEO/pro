const mongoose = require("mongoose");

const sessionSchema = mongoose.Schema(
  {
    user: { type: String, required: true },
    therapist: { type: mongoose.Schema.Types.ObjectId, ref: "therapist", required: true },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);
