import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.render("home"); // mostrará la vista home.ejs
});

export default router;
