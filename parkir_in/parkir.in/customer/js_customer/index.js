// Carousel: tiap slide berisi [judul, deskripsi]
const data = [
  ["Cek slot parkir dan tarif di sini", "Lihat slot yang masih kosong dan hitung perkiraan biayanya."],
  ["Masuk pakai tiket atau kartu member", "Ambil tiket atau tap kartu member di pintu masuk."],
  ["Bayar di pintu keluar", "Gunakan tunai, QRIS, atau uang elektronik."]
];
let posisi = 0;
function tampil(langkah) {
  posisi = (posisi + langkah + data.length) % data.length;
  document.querySelector("#slide h1").textContent = data[posisi][0];
  document.querySelector("#slide p").textContent = data[posisi][1];
  tulis("nomor", "0" + (posisi + 1) + " / 0" + data.length);
}
document.querySelector("#sebelum").onclick = () => tampil(-1);
document.querySelector("#sesudah").onclick = () => tampil(1);
tampil(0);

// Denah slot sesuai data parkir
const kosong = slotKosong();
for (let i = 0; i < KAPASITAS; i++) {
  const slot = document.createElement("i");
  slot.className = "h-16 rounded " + (kosong.includes(KODE_SLOT[i]) ? "bg-[#28384d]" : "bg-[#8090a5]");
  slot.title = KODE_SLOT[i];
  document.getElementById("denah").appendChild(slot);
}
tulis("sisa", kosong.length + " dari " + KAPASITAS + " slot tersedia");
