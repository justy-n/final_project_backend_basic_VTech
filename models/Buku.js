import mongoose from "mongoose";

const bukuSchema = new mongoose.Schema(
  {
    id_buku: { type: String, required: true, unique: true },
    judul: { type: String, required: true, trim: true },
    penulis: { type: String, required: true, trim: true },
    kategori: { type: String, required: true, trim: true },
    tahun_terbit: { type: Number, required: true, min: 1970, max: 2040 },
    stok: { type: Number, required: true, min: 0 },
  },
  { versionKey: false, collection: "buku" }
);

export default mongoose.model("Buku", bukuSchema);
