const Session = require("../models/session.js");

const getSessions = async (req, res) => {
  const sessions = await Session.find().populate("therapist");
  res.json(sessions);
};

const createSession = async (req, res) => {
  const { user, Therapist, date } = req.body;
  const session = new Session({ user, Therapist, date });
  const created = await session.save();
  res.status(201).json(created);
};

module.exports = { getSessions, createSession };
