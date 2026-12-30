// CRUD kendaraan. indeksKendaraan -1 berarti tambah baru
let indeksKendaraan = -1;
pasangCari("cari-kendaraan", "tabel-kendaraan");

function tampilKendaraan() {
  kosongkan("tabel-kendaraan");
  const dataKendaraan = ambil("kendaraan");
  for (let i = 0; i < dataKendaraan.length; i++) {
    const k = dataKendaraan[i];
    const tr = baris("tabel-kendaraan", [k.plat, k.jenis, k.pemilik, k.status, ""]);
    tombol(tr, "Edit", "btn-light", function () {
      indeksKendaraan = i;
      document.getElementById("k-plat").value = k.plat;
      document.getElementById("k-jenis").value = k.jenis;
      document.getElementById("k-pemilik").value = k.pemilik;
      document.getElementById("k-status").value = k.status;
    });
    tombol(tr, "Hapus", "btn-danger", function () {
      tanya("Hapus " + k.plat + "?", "", function () {
        const data = ambil("kendaraan");
        data.splice(i, 1); // buang 1 data di posisi i
        simpan("kendaraan", data);
        indeksKendaraan = -1;
        tampilKendaraan();
      });
    });
  }
}

document.getElementById("form-kendaraan").addEventListener("submit", function (event) {
  event.preventDefault();
  const baru = { plat: nilai("k-plat").toUpperCase(), jenis: nilai("k-jenis"), pemilik: nilai("k-pemilik"), status: nilai("k-status") };
  const data = ambil("kendaraan");
  if (baru.plat === "" || baru.pemilik === "") return info("Semua kolom wajib diisi", "", "warning");
  let ganda = false;
  for (let i = 0; i < data.length; i++) {
    if (i !== indeksKendaraan && data[i].plat === baru.plat) {
      ganda = true;
    }
  }
  if (ganda) return info("Plat sudah ada", "", "error");

  if (indeksKendaraan === -1) data.push(baru);
  else data[indeksKendaraan] = baru;
  simpan("kendaraan", data);
  event.target.reset();
  tampilKendaraan();
  info("Data tersimpan");
});
document.getElementById("form-kendaraan").addEventListener("reset", function () {
  indeksKendaraan = -1;
});
