import Buku from "../models/Buku.js";

// Membuat ID otomatis dari kategori, contoh: "Ilmu Komputer" -> IK001, IK002, ...
const buatIdBuku = async (kategori) => {
  const kata = kategori.trim().split(/\s+/);
  const prefiks = (kata.length >= 2 ? kata[0][0] + kata[1][0] : kata[0].substring(0, 2)).toUpperCase();
  const semua = await Buku.find({ id_buku: new RegExp("^" + prefiks) });
  const angka = semua.map((b) => parseInt(b.id_buku.slice(prefiks.length))).filter((n) => !isNaN(n));
  const terbesar = angka.length ? Math.max(...angka) : 0;
  return prefiks + String(terbesar + 1).padStart(3, "0");
};

const escapeRegex = (teks) => String(teks).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// READ ALL - Query Parameter: ?kategori= &search= &sortBy= &order=
export const getAllBuku = async (req, res) => {
  try {
    const { kategori, search, sortBy, order } = req.query;
    const filter = {};
    if (kategori) filter.kategori = new RegExp("^" + escapeRegex(kategori) + "$", "i");
    if (search) filter.judul = new RegExp(escapeRegex(search), "i");

    const sort = {};
    if (sortBy) sort[sortBy] = order === "desc" ? -1 : 1;

    const data = await Buku.find(filter).sort(sort);
    res.status(200).json({ status: "success", total: data.length, data });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// READ ONE - Path Parameter: /:id_buku
export const getBukuById = async (req, res) => {
  try {
    const buku = await Buku.findOne({ id_buku: req.params.id_buku });
    if (!buku) return res.status(404).json({ status: "error", message: "Buku tidak ditemukan" });
    res.status(200).json({ status: "success", data: buku });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// CREATE
export const createBuku = async (req, res) => {
  try {
    const { judul, penulis, kategori, tahun_terbit, stok } = req.body ?? {};
    if (!judul || !penulis || !kategori || !tahun_terbit || stok === undefined) {
      return res.status(400).json({ status: "error", message: "judul, penulis, kategori, tahun_terbit, dan stok wajib diisi" });
    }

    const id_buku = await buatIdBuku(kategori);
    const buku = await Buku.create({ id_buku, judul, penulis, kategori, tahun_terbit, stok });
    res.status(201).json({ status: "success", message: "Buku berhasil ditambahkan", data: buku });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ status: "error", message: error.message });
    }
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// UPDATE (id_buku tidak dapat diubah)
export const updateBuku = async (req, res) => {
  try {
    const { id_buku, ...data } = req.body ?? {};
    const buku = await Buku.findOneAndUpdate({ id_buku: req.params.id_buku }, data, {
      new: true,
      runValidators: true,
    });
    if (!buku) return res.status(404).json({ status: "error", message: "Buku tidak ditemukan" });
    res.status(200).json({ status: "success", message: "Buku berhasil diperbarui", data: buku });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ status: "error", message: error.message });
    }
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// DELETE
export const deleteBuku = async (req, res) => {
  try {
    const buku = await Buku.findOneAndDelete({ id_buku: req.params.id_buku });
    if (!buku) return res.status(404).json({ status: "error", message: "Buku tidak ditemukan" });
    res.status(200).json({ status: "success", message: "Buku berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};
