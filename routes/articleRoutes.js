const express = require("express");
const { getArticles, createArticle, deleteArticle } = require("../controllers/articleController.js");
const { protect, authorize } = require("../middleware/authMiddleware.js");
const router = express.Router();

router.route("/")
  .get(getArticles)
  .post(protect, authorize("doctor", "admin"), createArticle);

router.route("/:id")
  .delete(protect, authorize("admin"), deleteArticle);

module.exports = router;
