import express from "express";
import {
  getAllBuku,
  getBukuById,
  createBuku,
  updateBuku,
  deleteBuku,
} from "../controllers/bukuController.js";

const router = express.Router();

router.get("/", getAllBuku);
router.get("/:id_buku", getBukuById);
router.post("/", createBuku);
router.put("/:id_buku", updateBuku);
router.delete("/:id_buku", deleteBuku);

export default router;
