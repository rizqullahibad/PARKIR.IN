function tampilkan() {
  const kata = nilai("cari").toUpperCase();
  tulis("daftar", "");
  baca("parkir", [])
    .filter((p) => p.keluar !== null && (p.plat.includes(kata) || p.id.includes(kata)))
    .forEach(function (p) {
      baris([p.id, p.plat, waktu(p.masuk), waktu(p.keluar), rupiah(p.biaya)]);
    });
}
document.getElementById("cari").addEventListener("input", tampilkan);
tampilkan();
