// Data dan fungsi yang dipakai banyak halaman
const KAPASITAS = 200;

// localStorage menyimpan data di browser, JSON mengubah array jadi teks
function ambil(nama) {
  return JSON.parse(localStorage.getItem("v3_" + nama)) || [];
}
function simpan(nama, data) {
  localStorage.setItem("v3_" + nama, JSON.stringify(data));
}
// Data awal, hanya diisi kalau belum ada
function dataAwal(nama, data) {
  if (localStorage.getItem("v3_" + nama) === null) {
    simpan(nama, data);
  }
}

dataAwal("tarif", [
  { jenis: "Motor", awal: 2000, lanjut: 1000, maks: 8000 },
  { jenis: "Mobil", awal: 5000, lanjut: 3000, maks: 25000 },
  { jenis: "Bus / Truk", awal: 10000, lanjut: 5000, maks: 40000 }
]);
dataAwal("petugas", [
  { nama: "Budi Santoso", username: "budi", password: "budi123", shift: "Pagi", status: "Aktif" }
]);
dataAwal("kendaraan", []);
dataAwal("transaksi", []);

function rupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}
// Transaksi yang belum keluar
function sedangParkir() {
  const semua = ambil("transaksi");
  const hasil = [];

  for (let i = 0; i < semua.length; i++) {
    if (!semua[i].keluar) {
      hasil.push(semua[i]);
    }
  }

  return hasil;
}
