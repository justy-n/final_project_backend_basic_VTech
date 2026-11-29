import express from "express";
import {
  getAllPeminjaman,
  getPeminjamanById,
  createPeminjaman,
  updatePeminjaman,
  deletePeminjaman,
} from "../controllers/peminjamanController.js";

const router = express.Router();

router.get("/", getAllPeminjaman);
router.get("/:id_peminjaman", getPeminjamanById);
router.post("/", createPeminjaman);
router.put("/:id_peminjaman", updatePeminjaman);
router.delete("/:id_peminjaman", deletePeminjaman);

export default router;
