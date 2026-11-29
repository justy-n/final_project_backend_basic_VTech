import mongoose from "mongoose";

// Tanggal disimpan sebagai string YYYY-MM-DD (sama seperti peminjaman.json)
const peminjamanSchema = new mongoose.Schema(
  {
    id_peminjaman: { type: String, required: true, unique: true },
    id_buku: { type: String, required: true },
    nama_peminjam: { type: String, required: true, trim: true },
    tanggal_pinjam: { type: String, required: true, match: [/^\d{4}-\d{2}-\d{2}$/, "tanggal_pinjam harus berformat YYYY-MM-DD"] },
    tanggal_kembali: { type: String, default: null, match: [/^\d{4}-\d{2}-\d{2}$/, "tanggal_kembali harus berformat YYYY-MM-DD"] },
  },
  { versionKey: false, collection: "peminjaman" }
);

export default mongoose.model("Peminjaman", peminjamanSchema);
