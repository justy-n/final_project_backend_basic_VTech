// Mengisi database dari data/buku.json dan data/peminjaman.json
// Jalankan: npm run seed  (data lama pada koleksi buku & peminjaman akan diganti)
import "dotenv/config";
import fs from "fs";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Buku from "./models/Buku.js";
import Peminjaman from "./models/Peminjaman.js";

const baca = (nama) => JSON.parse(fs.readFileSync(new URL(`./data/${nama}`, import.meta.url), "utf-8"));

const seed = async () => {
  await connectDB();
  try {
    await Buku.deleteMany({});
    await Peminjaman.deleteMany({});
    const buku = await Buku.insertMany(baca("buku.json"));
    const peminjaman = await Peminjaman.insertMany(baca("peminjaman.json"));
    console.log(`Seed selesai: ${buku.length} buku, ${peminjaman.length} peminjaman.`);
  } catch (error) {
    console.error("Seed gagal:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();
