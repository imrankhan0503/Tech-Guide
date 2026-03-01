import express from "express";
import data from "../data/data.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/languages", { languages: data.languages });
});

router.get("/:slug", (req, res) => {
  const language = data.languages.find(
    l => l.slug === req.params.slug
  );

  if (!language) {
    return res.status(404).render("pages/404");
}
  res.render("pages/language-detail", { language });
});

export default router;