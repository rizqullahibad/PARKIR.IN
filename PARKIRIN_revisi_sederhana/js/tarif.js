// CRUD tarif, polanya sama dengan kendaraan.js
let indeksTarif = -1;
pasangCari("cari-tarif", "tabel-tarif");

function tampilTarif() {
  kosongkan("tabel-tarif");
  const daftarTarif = ambil("tarif");
  for (let i = 0; i < daftarTarif.length; i++) {
    const t = daftarTarif[i];
    const tr = baris("tabel-tarif", [t.jenis, rupiah(t.awal), rupiah(t.lanjut), rupiah(t.maks), ""]);
    tombol(tr, "Edit", "btn-light", function () {
      indeksTarif = i;
      document.getElementById("t-jenis").value = t.jenis;
      document.getElementById("t-awal").value = t.awal;
      document.getElementById("t-lanjut").value = t.lanjut;
      document.getElementById("t-maks").value = t.maks;
    });
    tombol(tr, "Hapus", "btn-danger", function () {
      tanya("Hapus tarif " + t.jenis + "?", "", function () {
        const data = ambil("tarif");
        data.splice(i, 1);
        simpan("tarif", data);
        indeksTarif = -1;
        tampilTarif();
      });
    });
  }
}

document.getElementById("form-tarif").addEventListener("submit", function (event) {
  event.preventDefault();
  const baru = { jenis: nilai("t-jenis"), awal: Number(nilai("t-awal")), lanjut: Number(nilai("t-lanjut")), maks: Number(nilai("t-maks")) };
  const data = ambil("tarif");
  if (baru.awal <= 0 || baru.lanjut <= 0 || baru.maks <= 0) return info("Tarif harus lebih dari 0", "", "warning");
  let ganda = false;
  for (let i = 0; i < data.length; i++) {
    if (i !== indeksTarif && data[i].jenis === baru.jenis) {
      ganda = true;
    }
  }
  if (ganda) return info("Jenis sudah ada, klik Edit", "", "error");

  if (indeksTarif === -1) data.push(baru);
  else data[indeksTarif] = baru;
  simpan("tarif", data);
  event.target.reset();
  tampilTarif();
  info("Data tersimpan");
});
document.getElementById("form-tarif").addEventListener("reset", function () {
  indeksTarif = -1;
});
