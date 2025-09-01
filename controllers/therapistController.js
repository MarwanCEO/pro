const Therapist = require("../models/therapist");

// GET all therapists
const getTherapists = async (req, res) => {
  const therapists = await Therapist.find();
  res.json(therapists);
};

// GET single therapist
const getTherapistById = async (req, res) => {
  const therapist = await Therapist.findById(req.params.id);
  if (!therapist) return res.status(404).json({ message: "Therapist not found" });
  res.json(therapist);
};

// CREATE therapist
const createTherapist = async (req, res) => {
  const therapist = new Therapist(req.body);
  const savedTherapist = await therapist.save();
  res.status(201).json(savedTherapist);
};

// UPDATE therapist
const updateTherapist = async (req, res) => {
  const therapist = await Therapist.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!therapist) return res.status(404).json({ message: "Therapist not found" });
  res.json(therapist);
};

// DELETE therapist
const deleteTherapist = async (req, res) => {
  const therapist = await Therapist.findByIdAndDelete(req.params.id);
  if (!therapist) return res.status(404).json({ message: "Therapist not found" });
  res.json({ message: "Therapist removed" });
};

module.exports = {
  getTherapists,
  getTherapistById,
  createTherapist,
  updateTherapist,
  deleteTherapist,
};

