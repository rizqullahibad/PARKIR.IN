const tarif = dataTarif();
isiPilihanJenis();
for (const jenis in tarif) {
  baris([jenis, rupiah(tarif[jenis]), rupiah(tarif[jenis] / 2)]);
}
document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const jam = Number(nilai("jam"));
  tulis("pesan", jam > 0 ? "Estimasi biaya umum: " + rupiah(tarif[nilai("jenis")] * Math.ceil(jam)) : "Isi lama parkir lebih dari 0.");
});
