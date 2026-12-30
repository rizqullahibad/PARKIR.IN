// Carousel banner di beranda
const judulBanner = ["Cek slot sebelum berangkat", "Tarif jelas, tanpa kaget", "Ada kendala parkir?"];
let nomor = 0;

function geser(arah) {
  nomor = (nomor + arah + 3) % 3; // kembali ke awal setelah gambar ke-3
  const gambar = document.getElementById("banner");
  gambar.src = "img/banner" + (nomor + 1) + ".jpg";
  gambar.alt = judulBanner[nomor];

  let titik = "";
  for (let i = 0; i < 3; i++) {
    if (i === nomor) {
      titik += "● ";
    } else {
      titik += "○ ";
    }
  }
  document.getElementById("titik").textContent = titik;
}

setInterval(function () {
  geser(1);
}, 5000); // ganti otomatis tiap 5 detik
