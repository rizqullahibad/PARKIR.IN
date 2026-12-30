let pendapatan = 0;
baca("parkir", []).forEach(function (p) {
  pendapatan += p.biaya;
});
tulis("tersedia", KAPASITAS - diArea().length + " dari " + KAPASITAS);
tulis("terisi", diArea().length);
tulis("pendapatan", rupiah(pendapatan));
baca("pengaduan", []).forEach(function (a) {
  baris([a.nama, a.email, a.isi]);
});

// Denah: slot kosong ditonjolkan agar admin bisa mengarahkan customer
const kosong = slotKosong();
KODE_SLOT.forEach(function (kode) {
  const slot = document.createElement("div");
  const ada = kosong.includes(kode);
  slot.className = "flex h-16 items-center justify-center rounded text-xs font-bold md:text-sm " + (ada ? "bg-kuning text-teks" : "bg-[#28384d] text-[#8090a5]");
  slot.textContent = kode;
  slot.title = kode + (ada ? " kosong" : " terisi");
  document.getElementById("denah").appendChild(slot);
});
