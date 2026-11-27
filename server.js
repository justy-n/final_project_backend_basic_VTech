import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import bukuRoutes from "./routes/bukuRoutes.js";
import peminjamanRoutes from "./routes/peminjamanRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware untuk membaca JSON dari body request
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "success", message: "Selamat datang di API Perpustakaanku" });
});

app.use("/api/buku", bukuRoutes);
app.use("/api/peminjaman", peminjamanRoutes);

// Route tidak ditemukan
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Route tidak ditemukan" });
});

const start = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
};

start();
