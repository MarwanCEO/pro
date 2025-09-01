const express = require("express");
const { getSessions, createSession } = require("../controllers/sessionController.js");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.route("/")
  .get(protect, getSessions)
  .post(protect, createSession);

module.exports = router;
