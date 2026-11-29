import Buku from "../models/Buku.js";
import Peminjaman from "../models/Peminjaman.js";

// READ ALL - Query Parameter: ?id_buku= &status=dipinjam|dikembalikan &sortBy= &order=
export const getAllPeminjaman = async (req, res) => {
  try {
    const { id_buku, status, sortBy, order } = req.query;
    const filter = {};
    if (id_buku) filter.id_buku = id_buku;
    if (status === "dipinjam") filter.tanggal_kembali = null;
    if (status === "dikembalikan") filter.tanggal_kembali = { $ne: null };

    const sort = {};
    if (sortBy) sort[sortBy] = order === "desc" ? -1 : 1;

    const data = await Peminjaman.find(filter).sort(sort);
    res.status(200).json({ status: "success", total: data.length, data });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// READ ONE - Path Parameter: /:id_peminjaman
export const getPeminjamanById = async (req, res) => {
  try {
    const data = await Peminjaman.findOne({ id_peminjaman: req.params.id_peminjaman });
    if (!data) return res.status(404).json({ status: "error", message: "Peminjaman tidak ditemukan" });
    res.status(200).json({ status: "success", data });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// CREATE - stok buku berkurang 1
export const createPeminjaman = async (req, res) => {
  try {
    const { id_buku, nama_peminjam, tanggal_pinjam } = req.body ?? {};
    if (!id_buku || !nama_peminjam || !tanggal_pinjam) {
      return res.status(400).json({ status: "error", message: "id_buku, nama_peminjam, dan tanggal_pinjam wajib diisi" });
    }

    const buku = await Buku.findOne({ id_buku });
    if (!buku) return res.status(404).json({ status: "error", message: "Buku tidak ditemukan" });
    if (buku.stok <= 0) return res.status(400).json({ status: "error", message: "Stok buku habis" });

    // ID otomatis: 001, 002, ...
    const terakhir = await Peminjaman.findOne().sort({ id_peminjaman: -1 });
    const nomor = terakhir ? parseInt(terakhir.id_peminjaman) + 1 : 1;
    const id_peminjaman = String(nomor).padStart(3, "0");

    const data = await Peminjaman.create({ id_peminjaman, id_buku, nama_peminjam, tanggal_pinjam });
    buku.stok -= 1;
    await buku.save();

    res.status(201).json({ status: "success", message: "Peminjaman berhasil ditambahkan", data });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ status: "error", message: error.message });
    }
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// UPDATE - mengisi tanggal_kembali berarti buku dikembalikan (stok bertambah 1)
export const updatePeminjaman = async (req, res) => {
  try {
    const { id_peminjaman, id_buku, ...data } = req.body ?? {};
    const lama = await Peminjaman.findOne({ id_peminjaman: req.params.id_peminjaman });
    if (!lama) return res.status(404).json({ status: "error", message: "Peminjaman tidak ditemukan" });
    
    const baru = await Peminjaman.findOneAndUpdate({ id_peminjaman: lama.id_peminjaman }, data, {
      new: true,
      runValidators: true,
    });
    
    if (data.tanggal_kembali && !lama.tanggal_kembali) {
      await Buku.updateOne({ id_buku: lama.id_buku }, { $inc: { stok: 1 } });
    }

    res.status(200).json({ status: "success", message: "Peminjaman berhasil diperbarui", data: baru });
    } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ status: "error", message: error.message });
    }
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};

// DELETE
export const deletePeminjaman = async (req, res) => {
  try {
    const data = await Peminjaman.findOneAndDelete({ id_peminjaman: req.params.id_peminjaman });
    if (!data) return res.status(404).json({ status: "error", message: "Peminjaman tidak ditemukan" });
    res.status(200).json({ status: "success", message: "Peminjaman berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
  }
};
