import express from "express";
import data from "../data/data.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/concepts", { concepts: data.concepts });
});

router.get("/:slug", (req, res) => {
  const concept = data.concepts.find(
    c => c.slug === req.params.slug
  );

  if (!concept) return res.send("Concept not found");

  res.render("pages/concept-detail", { concept });
});

export default router;