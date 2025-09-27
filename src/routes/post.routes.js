import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// Vistas
router.get("/", postController.getAll);
router.get("/new", postController.formNew);
router.get("/:id/edit", postController.formEdit);

// Acciones
router.post("/", postController.create);
router.post("/:id/update", postController.update);
router.post("/:id/delete", postController.remove);

export default router;
