document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  if (nilai("nama") === "" || nilai("email") === "" || nilai("isi").length < 10) {
    tulis("pesan", "Semua kolom wajib diisi, isi minimal 10 huruf.");
    return;
  }
  const aduan = baca("pengaduan", []);
  aduan.push({ nama: nilai("nama"), email: nilai("email"), isi: nilai("isi") });
  simpan("pengaduan", aduan);
  tulis("pesan", "Pengaduan tersimpan. Terima kasih.");
  event.target.reset();
});
