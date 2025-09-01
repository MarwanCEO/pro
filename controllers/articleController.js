const Article = require("../models/article.js");

const getArticles = async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
};

const createArticle = async (req, res) => {
  const { title, content, author } = req.body;
  const article = new Article({ title, content, author });
  const created = await article.save();
  res.status(201).json(created);
};

const deleteArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: "Article not found" });

  await article.remove();
  res.json({ message: "Article removed" });
};

module.exports = { getArticles, createArticle, deleteArticle };

