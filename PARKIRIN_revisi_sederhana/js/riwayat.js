function tampilRiwayat() {
  const kata = nilai("cari-riwayat").toUpperCase();
  const tanggal = nilai("tgl");
  const jenis = nilai("jns");
  kosongkan("tabel-riwayat");

  const semuaTransaksi = ambil("transaksi");
  for (let i = 0; i < semuaTransaksi.length; i++) {
    const t = semuaTransaksi[i];
    if (!t.keluar) continue; // hanya yang sudah keluar
    // Susun tanggal lokal menjadi format YYYY-MM-DD
    const waktuKeluar = new Date(t.keluar);
    const tahun = waktuKeluar.getFullYear();
    let bulan = waktuKeluar.getMonth() + 1;
    let hari = waktuKeluar.getDate();
    if (bulan < 10) bulan = "0" + bulan;
    if (hari < 10) hari = "0" + hari;
    const tanggalKeluar = tahun + "-" + bulan + "-" + hari;
    if (tanggal !== "" && tanggalKeluar !== tanggal) continue;
    if (jenis !== "" && t.jenis !== jenis) continue;
    if (!t.plat.includes(kata) && !t.id.includes(kata)) continue;

    const menit = Math.ceil((t.keluar - t.masuk) / 60000);
    baris("tabel-riwayat", [t.id, t.plat, jam(t.masuk), jam(t.keluar), menit + " m", rupiah(t.biaya)]);
  }
}
document.getElementById("cari-riwayat").addEventListener("input", tampilRiwayat);
document.getElementById("terapkan").addEventListener("click", tampilRiwayat);
