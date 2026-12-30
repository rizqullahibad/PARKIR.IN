pasangCari("cari-transaksi", "tabel-parkir");

function jam(waktu) {
  return new Date(waktu).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

// Mengubah status di data kendaraan, atau menambahkannya
function ubahStatus(plat, jenis, status) {
  const data = ambil("kendaraan");
  let ada = false;
  for (let i = 0; i < data.length; i++) {
    if (data[i].plat === plat) {
      data[i].status = status;
      ada = true;
    }
  }
  if (!ada) data.push({ plat: plat, jenis: jenis, pemilik: "Pengunjung", status: status });
  simpan("kendaraan", data);
}

// Jam pertama + jam berikutnya, tidak lebih dari maksimal
function hitungBiaya(tarif, masuk) {
  const lama = Math.max(1, Math.ceil((Date.now() - masuk) / 3600000));
  return Math.min(tarif.maks, tarif.awal + (lama - 1) * tarif.lanjut);
}

function prosesKeluar(id) {
  const data = ambil("transaksi");
  for (let i = 0; i < data.length; i++) {
    const t = data[i];
    if (t.id !== id) continue;

    let tarif = null;
    const daftarTarif = ambil("tarif");
    for (let j = 0; j < daftarTarif.length; j++) {
      if (daftarTarif[j].jenis === t.jenis) {
        tarif = daftarTarif[j];
      }
    }

    if (tarif === null) {
      info("Tarif jenis ini belum ada", "", "warning");
      return;
    }

    const biaya = hitungBiaya(tarif, t.masuk);
    tanya("Proses kendaraan keluar?", t.plat + " · Total biaya " + rupiah(biaya), function () {
      t.keluar = Date.now();
      t.biaya = biaya;
      simpan("transaksi", data);
      ubahStatus(t.plat, t.jenis, "Keluar");
      tampilTransaksi();
      info("Struk " + t.id, t.plat + " · " + t.jenis + " | Masuk " + jam(t.masuk) + " / Keluar " + jam(t.keluar) + " | Total " + rupiah(biaya));
    });
    return;
  }
}

function tampilTransaksi() {
  kosongkan("tabel-parkir");
  const daftarParkir = sedangParkir();
  for (let i = 0; i < daftarParkir.length; i++) {
    const t = daftarParkir[i];
    const tr = baris("tabel-parkir", [t.id, t.plat, t.jenis, jam(t.masuk), ""]);
    tombol(tr, "Proses Keluar", "btn-warning", function () {
      prosesKeluar(t.id);
    });
  }
}

document.getElementById("form-masuk").addEventListener("submit", function (event) {
  event.preventDefault();
  const plat = nilai("m-plat").toUpperCase();
  const jenis = nilai("m-jenis");
  const daftarParkir = sedangParkir();
  let masihAda = false;
  for (let i = 0; i < daftarParkir.length; i++) {
    if (daftarParkir[i].plat === plat) {
      masihAda = true;
    }
  }
  if (plat === "" || masihAda) return info("Plat kosong atau masih parkir", "", "warning");
  if (daftarParkir.length >= KAPASITAS) return info("Parkir penuh", "", "warning");

  const data = ambil("transaksi");
  // unshift: menaruh data terbaru di urutan paling atas
  data.unshift({ id: "TRX-" + (data.length + 1), plat: plat, jenis: jenis, masuk: Date.now() });
  simpan("transaksi", data);
  ubahStatus(plat, jenis, "Parkir");
  event.target.reset();
  tampilTransaksi();
  info("Kendaraan masuk tercatat");
});
