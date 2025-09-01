const express = require("express");
const router = express.Router();

// GET all therapists
router.get("/", (req, res) => {
  res.json({ message: "Get all therapists" });
});

// GET single therapist by ID
router.get("/:id", (req, res) => {
  const therapistId = req.params.id;
  res.json({ message: `Get therapist with id ${therapistId}` });
});

// POST create new therapist
router.post("/", (req, res) => {
  const newTherapist = req.body;
  res.json({ message: "Therapist created", data: newTherapist });
});

// PUT update therapist by ID
router.put("/:id", (req, res) => {
  const therapistId = req.params.id;
  const updateData = req.body;
  res.json({ message: `Therapist ${therapistId} updated`, data: updateData });
});

// DELETE therapist by ID
router.delete("/:id", (req, res) => {
  const therapistId = req.params.id;
  res.json({ message: `Therapist ${therapistId} deleted` });
});

module.exports = router;


