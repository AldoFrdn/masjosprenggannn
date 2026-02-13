// src/Content/wastes.js
// 
// CARA MENAMBAHKAN GAMBAR:
// 1. Simpan gambar di folder: src/assets/Waste/
// 2. Import gambar di bagian atas file ini
// 3. Ganti null dengan path gambar yang diimport
//
// Contoh:
// import kulitPisangImg from "../assets/Waste/kulit-pisang.png";
// { id: 1, name: "Kulit Pisang", type: "organik", img: kulitPisangImg },

// Import gambar waste items (tambahkan import di sini saat sudah ada gambar)
import kulitPisangImg from "../assets/Waste/kulitpisang.jpg";
import daunkering from "../assets/Waste/daunkering.jpg";
import sisanasi from "../assets/Waste/sisanasi.jpg.webp";
import ampaskopi from "../assets/Waste/ampaskopi.jpeg";
import cangkangtelor from "../assets/Waste/cangkangtelor.png";
import sisasayur from "../assets/Waste/sisasayur.jpg";
import rantingkecil from "../assets/Waste/rantingkecil.jpg";
import kulitjeruk from "../assets/Waste/kulitjeruk.jpeg";
import sisaroti from "../assets/Waste/sisaroti.jpeg";
// ... dst

export const WASTES = [
  // ORGANIK
  // Format: { id, name, type, img }
  // img bisa berupa: import image, path string, atau null (jika belum ada gambar)
  { id: 1,  name: "Kulit Pisang",      type: "organik",   img: kulitPisangImg },
  { id: 2,  name: "Daun Kering",       type: "organik",   img: daunkering },
  { id: 3,  name: "Sisa Nasi",         type: "organik",   img: sisanasi},
  { id: 4,  name: "Ampas Kopi/Teh",    type: "organik",   img: ampaskopi},
  { id: 5,  name: "Cangkang Telur",    type: "organik",   img: cangkangtelor},
  { id: 6,  name: "Sisa Sayur",        type: "organik",   img: sisasayur},
  { id: 7,  name: "Ranting Kecil",     type: "organik",   img: rantingkecil },
  { id: 8,  name: "Kulit Jeruk",       type: "organik",   img: kulitjeruk},
  { id: 9,  name: "Sisa Buah",         type: "organik",   img: null },
  { id: 10, name: "Sisa Roti",         type: "organik",   img: sisaroti},

  // ANORGANIK (layak jual / daur ulang / non-organik)
  { id: 11, name: "Botol Plastik PET", type: "anorganik", img: null },
  { id: 12, name: "Kantong Plastik",   type: "anorganik", img: null },
  { id: 13, name: "Kaleng Minuman",    type: "anorganik", img: null },
  { id: 14, name: "Gelas Plastik PP",  type: "anorganik", img: null },
  { id: 15, name: "Sachet Kopi",       type: "anorganik", img: null },
  { id: 16, name: "Kardus Kering",     type: "anorganik", img: null },
  { id: 17, name: "Kaca Pecah",        type: "anorganik", img: null },
  { id: 18, name: "Styrofoam",         type: "anorganik", img: null },
  { id: 19, name: "Sedotan Plastik",   type: "anorganik", img: null },
  { id: 20, name: "Kabel Bekas",       type: "anorganik", img: null },
  { id: 21, name: "Masker Sekali Pakai", type: "anorganik", img: null },
  { id: 22, name: "Paku/Besi Kecil",   type: "anorganik", img: null },
  { id: 23, name: "Kain Sintetis",     type: "anorganik", img: null },
  { id: 24, name: "CD/DVD",            type: "anorganik", img: null },
  { id: 25, name: "Kemasan Aluminium Foil", type: "anorganik", img: null },
  { id: 26, name: "Botol Kaca",        type: "anorganik", img: null },
  { id: 27, name: "Kaleng Cat Kering", type: "anorganik", img: null },
  { id: 28, name: "Sikat Gigi Plastik", type: "anorganik", img: null },
  { id: 29, name: "Piring Pecah",      type: "anorganik", img: null },
  { id: 30, name: "Tas Belanja Plastik", type: "anorganik", img: null },
];

export default WASTES;
