let motor = 0;
let mobil = 0;
let bus = 0;
const daftarParkir = sedangParkir();
for (let i = 0; i < daftarParkir.length; i++) {
  const t = daftarParkir[i];
  if (t.jenis === "Motor") {
    motor++;
  } else if (t.jenis === "Mobil") {
    mobil++;
  } else {
    bus++;
  }
}

const terisi = motor + mobil + bus;
document.getElementById("total").textContent = KAPASITAS;
document.getElementById("terisi").textContent = terisi;
document.getElementById("tersedia").textContent = KAPASITAS - terisi;

// Mengisi satu kartu area
function isiArea(nomor, jumlah, kapasitas) {
  document.getElementById("bar" + nomor).style.width = Math.min(100, (jumlah / kapasitas) * 100) + "%";
  document.getElementById("teks" + nomor).textContent = jumlah + " / " + kapasitas + " terisi";
  if (jumlah >= kapasitas) {
    document.getElementById("status" + nomor).textContent = "Penuh";
  }
}

// Mobil mengisi lantai 1 dulu (70 slot), sisanya dan bus di lantai 2
const lantai1 = Math.min(mobil, 70);
isiArea(1, motor, 100);
isiArea(2, lantai1, 70);
isiArea(3, mobil - lantai1 + bus, 30);
