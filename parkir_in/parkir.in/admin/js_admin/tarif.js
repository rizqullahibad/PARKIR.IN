const tarif = dataTarif();

function tampilkan() {
  tulis("daftar", "");
  for (const jenis in tarif) {
    const tr = baris([jenis, rupiah(tarif[jenis]), ""]);
    tombol(tr, "Ubah", function () {
      document.getElementById("nama").value = jenis;
      document.getElementById("harga").value = tarif[jenis];
    });
    tombol(tr, "Hapus", function () {
      if (confirm("Hapus tarif " + jenis + "?")) {
        delete tarif[jenis];
        simpan("tarif", tarif);
        tampilkan();
      }
    });
  }
}

// Menambah jenis baru, atau mengubah jika namanya sudah ada
document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const jenis = nilai("nama").toLowerCase();
  const harga = Number(nilai("harga"));
  if (jenis === "" || harga <= 0) return tulis("pesan", "Isi jenis dan tarif lebih dari 0.");
  tarif[jenis] = harga;
  simpan("tarif", tarif);
  tulis("pesan", "");
  event.target.reset();
  tampilkan();
});
tampilkan();
