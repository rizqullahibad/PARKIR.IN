let parkir = baca("parkir", []);
let dipilih = null;
let waktuKeluar = 0;
const rincian = document.getElementById("rincian");
isiPilihanJenis();

// Dibulatkan ke atas per jam, minimal 1 jam
function hitungBiaya(p) {
  const jam = Math.max(1, Math.ceil((waktuKeluar - p.masuk) / 3600000));
  return jam * p.tarif;
}

function tampilkan() {
  tulis("daftar", "");
  parkir.filter((p) => p.keluar === null).forEach(function (p) {
    const tr = baris([p.id, p.slot, p.plat, p.jenis, waktu(p.masuk), ""]);
    tombol(tr, "Keluar", function () {
      dipilih = p;
      waktuKeluar = Date.now();
      const menit = Math.ceil((waktuKeluar - p.masuk) / 60000);
      tulis("isiRincian", p.plat + " | Slot: " + p.slot + " | Masuk: " + waktu(p.masuk) + " | Keluar: " + waktu(waktuKeluar) +
        " | Lama: " + menit + " menit | Total: " + rupiah(hitungBiaya(p)));
      rincian.classList.remove("hidden");
    });
  });
}

document.getElementById("bayar").onclick = function () {
  dipilih.keluar = waktuKeluar;
  dipilih.biaya = hitungBiaya(dipilih);
  simpan("parkir", parkir);
  rincian.classList.add("hidden");
  tampilkan();
};
document.getElementById("batal").onclick = () => rincian.classList.add("hidden");

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const plat = nilai("plat").toUpperCase();
  if (plat === "") {
    tulis("pesan", "Nomor polisi wajib diisi.");
  } else if (diArea().some((p) => p.plat === plat)) {
    tulis("pesan", "Kendaraan ini masih ada di area.");
  } else if (diArea().length >= KAPASITAS) {
    tulis("pesan", "Parkir penuh.");
  } else {
    // Jika kendaraan terdaftar, pakai jenis dan status membernya
    const kendaraan = baca("kendaraan", []).find((k) => k.plat === plat);
    const jenis = kendaraan ? kendaraan.jenis : nilai("jenis");
    const harga = dataTarif()[jenis];
    if (!harga) return tulis("pesan", "Tarif jenis " + jenis + " belum ada.");
    const slot = slotKosong()[0];
    parkir.push({
      slot: slot,
      id: "TRX-" + (parkir.length + 1), plat: plat, jenis: jenis,
      tarif: kendaraan && kendaraan.member ? harga / 2 : harga,
      masuk: Date.now(), keluar: null, biaya: 0
    });
    simpan("parkir", parkir);
    tulis("pesan", "Arahkan " + plat + " ke slot " + slot + ".");
    event.target.reset();
    tampilkan();
  }
});
tampilkan();
