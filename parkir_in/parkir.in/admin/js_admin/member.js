// Kunci "kendaraan" tetap dipakai agar data lama dan diskon di transaksi tidak hilang
let kendaraan = baca("kendaraan", []);
isiPilihanJenis();

function tampilkan() {
  const kata = nilai("cari").toLowerCase();
  tulis("daftar", "");
  kendaraan.filter((k) => k.member && (k.plat + " " + k.pemilik).toLowerCase().includes(kata)).forEach(function (k) {
    const tr = baris([k.plat, k.pemilik, k.jenis, ""]);
    tombol(tr, "Hapus", function () {
      if (confirm("Hapus member " + k.plat + "?")) {
        kendaraan = kendaraan.filter((x) => x !== k);
        simpan("kendaraan", kendaraan);
        tampilkan();
      }
    });
  });
}

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const baru = { plat: nilai("plat").toUpperCase(), pemilik: nilai("pemilik"), jenis: nilai("jenis"), member: true };
  if (baru.plat === "" || baru.pemilik === "") return tulis("pesan", "Semua kolom wajib diisi.");
  if (kendaraan.some((k) => k.member && k.plat === baru.plat)) return tulis("pesan", "Plat sudah terdaftar sebagai member.");
  kendaraan = kendaraan.filter((k) => k.plat !== baru.plat);
  kendaraan.push(baru);
  simpan("kendaraan", kendaraan);
  tulis("pesan", "");
  event.target.reset();
  tampilkan();
});
document.getElementById("cari").addEventListener("input", tampilkan);
tampilkan();
