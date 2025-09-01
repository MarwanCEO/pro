const mongoose = require("mongoose");

const therapistSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    experience: { type: String, required: true },
    education: { type: String, required: true },
    phone: { type: String },
    email: { type: String, required: true, unique: true },
    image: { type: String },
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    availableDays: [String],
    workingHours: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("therapist", therapistSchema);
