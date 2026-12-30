// Dipakai semua halaman: warna, data, dan fungsi bersama
tailwind.config = { theme: { extend: {
  colors: { navy: "#0e1c2f", biru: "#132b4a", kuning: "#f8d984", krem: "#f6f4ef", teks: "#131e2c", abu: "#4f5866", muda: "#cfd7e2" },
  fontFamily: { sans: ["Roboto", "Arial", "sans-serif"] }
} } };
const KAPASITAS = 14;

// localStorage menyimpan data di browser
function baca(nama, awal) {
  const teks = localStorage.getItem(nama);
  return teks === null ? awal : JSON.parse(teks);
}
function simpan(nama, data) { localStorage.setItem(nama, JSON.stringify(data)); }
function dataTarif() { return baca("tarif", { motor: 3000, mobil: 5000, minibus: 7000 }); }
function diArea() { return baca("parkir", []).filter((p) => p.keluar === null); }
function rupiah(angka) { return "Rp " + angka.toLocaleString("id-ID"); }
function waktu(angka) { return new Date(angka).toLocaleString("id-ID"); }
function nilai(id) { return document.getElementById(id).value.trim(); }
function tulis(id, teks) { document.getElementById(id).textContent = teks; }

// Kode slot: A-01 sampai A-14
const KODE_SLOT = Array.from({ length: KAPASITAS }, (_, i) => "A-" + String(i + 1).padStart(2, "0"));
function slotKosong() {
  const dipakai = diArea().map((p) => p.slot);
  return KODE_SLOT.filter((kode) => !dipakai.includes(kode));
}
// Data lama yang belum punya slot diberi slot kosong
(function () {
  const parkir = baca("parkir", []);
  const dipakai = parkir.filter((p) => p.keluar === null).map((p) => p.slot);
  parkir.filter((p) => p.keluar === null && !p.slot).forEach(function (p) {
    p.slot = KODE_SLOT.find((kode) => !dipakai.includes(kode));
    dipakai.push(p.slot);
  });
  simpan("parkir", parkir);
})();

// Menambah satu baris ke tabel #daftar
function baris(isi) {
  const tr = document.createElement("tr");
  tr.className = "border-t border-muda";
  isi.forEach(function (teks) {
    const td = document.createElement("td");
    td.className = "p-2";
    td.textContent = teks;
    tr.appendChild(td);
  });
  document.getElementById("daftar").appendChild(tr);
  return tr;
}
// Menambah tombol di kolom terakhir
function tombol(tr, teks, aksi) {
  const t = document.createElement("button");
  t.textContent = teks;
  t.className = "mr-2 rounded-lg border border-muda px-3 py-1";
  t.onclick = aksi;
  tr.lastChild.appendChild(t);
}
function isiPilihanJenis() {
  for (const jenis in dataTarif()) {
    const pilihan = document.createElement("option");
    pilihan.textContent = jenis;
    document.getElementById("jenis").appendChild(pilihan);
  }
}
// Menu HP dan tombol keluar
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("tombol-menu").onclick = function () {
    document.getElementById("menu").classList.toggle("hidden");
    document.getElementById("menu").classList.toggle("flex");
  };
  const keluar = document.getElementById("keluar");
  if (keluar) {
    keluar.onclick = function () {
      localStorage.removeItem("login");
      location.href = "../../customer/html_customer/login.html";
    };
  }
});
// Halaman admin hanya untuk yang sudah login
if (location.pathname.includes("/admin/") && localStorage.getItem("login") !== "ya") {
  location.href = "../../customer/html_customer/login.html";
}
