// Halaman petugas
// Daftar jenis kendaraan
const JENIS = ["Motor", "Mobil", "Bus / Truk"];
let editKe = -1; // -1 artinya data baru

// ===== 1. DATA =====
// FUNGSI ambil: membaca data dari browser. Logika: teks diubah jadi array, kalau kosong pakai []
function ambil(nama) {
  return JSON.parse(localStorage.getItem("v2_" + nama)) || [];
}
// FUNGSI simpan: menyimpan data. Logika: array diubah jadi teks lalu disimpan
function simpan(nama, data) {
  localStorage.setItem("v2_" + nama, JSON.stringify(data));
}
// LOGIKA: kalau tarif masih kosong, isi tarif awal
// Data contoh, hanya kalau masih kosong
if (ambil("tarif").length === 0) {
  simpan("tarif", [
    { jenis: "Motor", awal: 2000, lanjut: 1000, maks: 8000 },
    { jenis: "Mobil", awal: 5000, lanjut: 3000, maks: 25000 },
    { jenis: "Bus / Truk", awal: 10000, lanjut: 5000, maks: 40000 }
  ]);
}

// ===== 2. FUNGSI BANTU =====
// FUNGSI el: jalan pintas mengambil elemen HTML berdasarkan id
function el(id) {
  return document.getElementById(id);
}
// FUNGSI rupiah: mengubah angka menjadi format Rp
function rupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}
// FUNGSI jam: mengubah waktu menjadi jam dan menit
function jam(waktu) {
  return new Date(waktu).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}
// FUNGSI aman: mengganti tanda < supaya ketikan tidak jadi kode HTML
function aman(teks) {
  return String(teks).replaceAll("<", "&lt;");
}
// FUNGSI tanya: kotak konfirmasi. Logika: aksi lanjut() hanya jalan kalau klik Ya
function tanya(judul, lanjut) {
  Swal.fire({ title: judul, showCancelButton: true }).then(function (hasil) {
    if (hasil.isConfirmed) {
      lanjut();
    }
  });
}
// FUNGSI pilihan: membuat isi dropdown. Logika: ulangi daftar, bungkus dengan <option>
function pilihan(daftar) {
  let hasil = "";
  for (let i = 0; i < daftar.length; i++) {
    hasil += "<option>" + daftar[i] + "</option>";
  }
  return hasil;
}
// FUNGSI baris: membuat satu baris tabel dari sebuah daftar
function baris(isi) {
  return "<tr><td>" + isi.join("</td><td>") + "</td></tr>";
}
// FUNGSI tabel: membuat tabel lengkap: judul kolom dan isinya
function tabel(judul, isi) {
  return '<div class="card card-body table-responsive"><table class="table"><thead><tr><th>' +
    judul.join("</th><th>") + '</th></tr></thead><tbody id="baris">' + isi + "</tbody></table></div>";
}
// FUNGSI kotakCari: membuat kotak pencarian
function kotakCari() {
  return '<input id="cari" class="form-control mb-2" placeholder="Cari..." oninput="cariBaris()">';
}
// FUNGSI cariBaris: pencarian. Logika: baris yang tidak mengandung kata disembunyikan
function cariBaris() {
  const kata = el("cari").value.toLowerCase();
  const semua = el("baris").rows;
  for (let i = 0; i < semua.length; i++) {
    semua[i].style.display = semua[i].textContent.toLowerCase().includes(kata) ? "" : "none";
  }
}

// ===== 3. KENDARAAN, PETUGAS, TARIF (satu pola) =====
// Kolom pertama tidak boleh kembar (petugas: username)
const KOLOM = {
  kendaraan: ["plat", "jenis", "pemilik", "status"],
  petugas: ["username", "nama", "shift", "status"],
  tarif: ["jenis", "awal", "lanjut", "maks"]
};
const LABEL = {
  plat: "Plat Nomor", jenis: "Jenis", pemilik: "Pemilik", status: "Status", username: "Username",
  nama: "Nama", shift: "Shift", awal: "Jam Pertama", lanjut: "Berikutnya", maks: "Maks / Hari"
};

// FUNGSI isian: menentukan bentuk isian. Logika: ada pilihan = dropdown, selain itu = input
function isian(menu, kolom) {
  let daftar = null;
  if (kolom === "jenis") daftar = JENIS;
  if (kolom === "shift") daftar = ["Pagi", "Siang", "Malam"];
  if (kolom === "status") daftar = menu === "petugas" ? ["Aktif", "Nonaktif"] : ["Parkir", "Keluar"];

  if (daftar) {
    return '<select id="' + kolom + '" class="form-control">' + pilihan(daftar) + "</select>";
  }
  const tipe = kolom === "awal" || kolom === "lanjut" || kolom === "maks" ? "number" : "text";
  return '<input id="' + kolom + '" type="' + tipe + '" class="form-control">';
}

// FUNGSI halamanData: menampilkan tabel dan form Kendaraan / Petugas / Tarif
function halamanData(menu) {
  const data = ambil(menu);
  const kolom = KOLOM[menu];
  const judul = [];
  let form = "";
  for (let j = 0; j < kolom.length; j++) {
    judul.push(LABEL[kolom[j]]);
    form += '<div class="col-12 mb-2"><label>' + LABEL[kolom[j]] + "</label>" + isian(menu, kolom[j]) + "</div>";
  }
  // LOGIKA: setelah form jadi, tambah judul kolom Aksi
  judul.push("Aksi");

  // LOGIKA: satu data menjadi satu baris tabel
  let isi = "";
  for (let i = 0; i < data.length; i++) {
    const sel = [];
    for (let j = 0; j < kolom.length; j++) {
      sel.push(aman(data[i][kolom[j]]));
    }
    sel.push('<button class="btn btn-sm btn-light" onclick="editData(' + i + ')">Edit</button> ' +
      '<button class="btn btn-sm btn-danger" onclick="hapusData(' + i + ')">Hapus</button>');
    isi += baris(sel);
  }

  return '<div class="row"><div class="col-lg-8">' + kotakCari() + tabel(judul, isi) + "</div>" +
    '<div class="col-lg-4"><form class="card card-body" onsubmit="simpanData(event)">' +
    "<h5>Tambah / Edit " + menu + '</h5><div class="row">' + form + "</div>" +
    '<button class="btn btn-primary">Simpan</button>' +
    '<button type="reset" class="btn btn-light mt-2" onclick="editKe = -1">Batal</button></form></div></div>';
}

// FUNGSI editData: edit data. Logika: isi data dipindahkan ke form, nomornya diingat di editKe
function editData(i) {
  const menu = menuAktif();
  const data = ambil(menu)[i];
  editKe = i;
  for (let j = 0; j < KOLOM[menu].length; j++) {
    el(KOLOM[menu][j]).value = data[KOLOM[menu][j]];
  }
}

// FUNGSI hapusData: hapus data. Logika: tanya dulu, lalu buang 1 data dengan splice
function hapusData(i) {
  tanya("Hapus data ini?", function () {
    const data = ambil(menuAktif());
    data.splice(i, 1);
    simpan(menuAktif(), data);
    tampilkan();
  });
}

// FUNGSI simpanData: tambah atau ubah data. Logika: cek kosong, cek kembar, baru disimpan
function simpanData(event) {
  event.preventDefault();
  const menu = menuAktif();
  const data = ambil(menu);
  const kolom = KOLOM[menu];
  const baru = {};

  // LOGIKA: ambil isi form, tolak kalau ada yang kosong
  for (let j = 0; j < kolom.length; j++) {
    baru[kolom[j]] = el(kolom[j]).value.trim();
    if (baru[kolom[j]] === "") {
      Swal.fire("Semua kolom wajib diisi");
      return;
    }
  }
  // LOGIKA: tolak data kembar, kecuali data yang sedang diedit
  for (let i = 0; i < data.length; i++) {
    if (i !== editKe && data[i][kolom[0]].toLowerCase() === baru[kolom[0]].toLowerCase()) {
      Swal.fire("Data sudah ada");
      return;
    }
  }

  // LOGIKA: -1 berarti tambah baru, selain itu ubah data lama
  if (editKe === -1) {
    data.push(baru);
  } else {
    data[editKe] = baru;
  }
  simpan(menu, data);
  tampilkan();
  Swal.fire("Data tersimpan");
}

// ===== 4. DASHBOARD =====
// FUNGSI halamanDashboard: menampilkan ringkasan, grafik, dan 5 transaksi terakhir
function halamanDashboard() {
  const data = ambil("transaksi");
  const hariIni = new Date().toDateString();
  let selesai = 0;
  let pendapatan = 0;
  let terakhir = "";

  for (let i = 0; i < data.length; i++) {
    const t = data[i];
    if (t.keluar && new Date(t.keluar).toDateString() === hariIni) {
      selesai++;
      pendapatan += t.biaya;
    }
    if (i < 5) {
      terakhir += baris([aman(t.plat), t.jenis, t.keluar ? rupiah(t.biaya) : "Masih parkir"]);
    }
  }

  // LOGIKA: susun 4 kotak ringkasan
  const slot = hitungSlot(); // dari slot.js
  const judul = ["Kendaraan Parkir Saat Ini", "Slot Tersedia", "Transaksi Hari Ini", "Pendapatan Hari Ini"];
  const angka = [slot.terisi, slot.tersedia, selesai, rupiah(pendapatan)];
  let kotak = "";
  for (let i = 0; i < judul.length; i++) {
    kotak += '<div class="col-md-3"><div class="card card-body">' + judul[i] + "<h3>" + angka[i] + "</h3></div></div>";
  }

  // Grafik jam 6 sampai 22, tinggi 20px per kendaraan
  let grafik = "";
  for (let j = 6; j <= 22; j++) {
    let jumlah = 0;
    for (let i = 0; i < data.length; i++) {
      if (new Date(data[i].masuk).getHours() === j) jumlah++;
    }
    grafik += '<div class="flex-fill text-center small"><div style="height:' + Math.min(jumlah * 20, 100) +
      'px; background:#1d4ed8; margin:2px"></div>' + j + "</div>";
  }

  return '<div class="row">' + kotak + '</div><div class="card card-body"><h5>Kendaraan Masuk per Jam</h5>' +
    '<div class="d-flex align-items-end">' + grafik + "</div></div><h5>Transaksi Terakhir</h5>" +
    tabel(["Plat", "Jenis", "Biaya"], terakhir);
}

// ===== 5. TRANSAKSI =====
// FUNGSI halamanTransaksi: menampilkan form masuk dan daftar kendaraan yang masih parkir
function halamanTransaksi() {
  const data = ambil("transaksi");
  let isi = "";
  for (let i = 0; i < data.length; i++) {
    const t = data[i];
    if (!t.keluar) {
      isi += baris([t.id, aman(t.plat), t.jenis, jam(t.masuk),
        '<button class="btn btn-sm btn-warning" onclick="prosesKeluar(' + i + ')">Proses Keluar</button>']);
    }
  }
  return '<form class="card card-body" onsubmit="catatMasuk(event)"><h5>Kendaraan Masuk</h5>' +
    '<input id="platMasuk" class="form-control mb-2" placeholder="B 1234 XYZ">' +
    '<select id="jenisMasuk" class="form-control mb-2">' + pilihan(JENIS) + "</select>" +
    '<button class="btn btn-primary">Catat Masuk</button></form><h5>Kendaraan Sedang Parkir</h5>' +
    kotakCari() + tabel(["ID Transaksi", "Plat", "Jenis", "Masuk", "Aksi"], isi);
}

// FUNGSI ubahStatus: menyamakan status kendaraan. Logika: ada = ubah, belum ada = tambahkan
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

// FUNGSI catatMasuk: kendaraan masuk. Logika: cek plat, lalu buat transaksi baru
function catatMasuk(event) {
  event.preventDefault();
  const data = ambil("transaksi");
  const plat = el("platMasuk").value.trim().toUpperCase();
  const jenis = el("jenisMasuk").value;
  let masihParkir = false;
  for (let i = 0; i < data.length; i++) {
    if (data[i].plat === plat && !data[i].keluar) masihParkir = true;
  }
  if (plat === "" || masihParkir) {
    Swal.fire("Plat kosong atau masih parkir");
    return;
  }

  // unshift: data baru paling atas
  data.unshift({ id: "TRX-" + String(Date.now()).slice(-6), plat: plat, jenis: jenis, masuk: Date.now() });
  simpan("transaksi", data);
  ubahStatus(plat, jenis, "Parkir");
  tampilkan();
  Swal.fire("Kendaraan masuk tercatat");
}

// FUNGSI prosesKeluar: kendaraan keluar. Logika: cari tarif, hitung biaya, konfirmasi, simpan
function prosesKeluar(i) {
  const data = ambil("transaksi");
  const t = data[i];
  const daftarTarif = ambil("tarif");
  let tarif = null;
  for (let j = 0; j < daftarTarif.length; j++) {
    if (daftarTarif[j].jenis === t.jenis) tarif = daftarTarif[j];
  }
  if (tarif === null) {
    Swal.fire("Tarif jenis ini belum ada");
    return;
  }

  // 1 jam = 3.600.000 milidetik, dibulatkan ke atas
  const lama = Math.ceil((Date.now() - t.masuk) / 3600000);
  let biaya = Number(tarif.awal);
  // LOGIKA: jam pertama + jam berikutnya, paling mahal sebesar maks
  if (lama > 1) biaya += (lama - 1) * Number(tarif.lanjut);
  biaya = Math.min(biaya, Number(tarif.maks));

  tanya(t.plat + " bayar " + rupiah(biaya) + "?", function () {
    t.keluar = Date.now();
    t.biaya = biaya;
    simpan("transaksi", data);
    ubahStatus(t.plat, t.jenis, "Keluar");
    tampilkan();
    Swal.fire("Struk " + t.id, t.plat + " | Masuk " + jam(t.masuk) + " | Keluar " + jam(t.keluar) + " | Total " + rupiah(biaya));
  });
}

// ===== 6. RIWAYAT =====
// FUNGSI halamanRiwayat: menampilkan halaman riwayat
function halamanRiwayat() {
  return kotakCariRiwayat() + tabel(["ID Transaksi", "Plat Nomor", "Masuk", "Keluar", "Durasi", "Biaya"], "");
}
// FUNGSI kotakCariRiwayat: membuat pencarian, filter tanggal, dan filter jenis
function kotakCariRiwayat() {
  return '<input id="cari" class="form-control mb-2" placeholder="Cari..." oninput="filterRiwayat()">' +
    '<div class="form-inline mb-2"><input type="date" id="tgl" class="form-control mr-2">' +
    '<select id="jns" class="form-control mr-2"><option value="">Semua jenis</option>' + pilihan(JENIS) + "</select>" +
    '<button class="btn btn-primary" onclick="filterRiwayat()">Terapkan</button></div>';
}
// FUNGSI filterRiwayat: menampilkan riwayat. Logika: data yang tidak cocok dilewati (continue)
function filterRiwayat() {
  const data = ambil("transaksi");
  const kata = el("cari").value.toUpperCase();
  const tanggal = el("tgl").value;
  const jenis = el("jns").value;
  let isi = "";
  for (let i = 0; i < data.length; i++) {
    const t = data[i];
    if (!t.keluar) continue; // belum keluar, lewati
    if (tanggal && new Date(t.keluar).toLocaleDateString("en-CA") !== tanggal) continue;
    if (jenis && t.jenis !== jenis) continue;
    if (!t.plat.includes(kata) && !t.id.includes(kata)) continue;
    const menit = Math.ceil((t.keluar - t.masuk) / 60000);
    isi += baris([t.id, aman(t.plat), jam(t.masuk), jam(t.keluar), menit + " m", rupiah(t.biaya)]);
  }
  el("baris").innerHTML = isi;
}

// ===== 7. PINDAH MENU =====
// Contoh: admin.html#tarif berarti menu "tarif"
// FUNGSI menuAktif: membaca menu yang dibuka dari alamat halaman
function menuAktif() {
  return location.hash.slice(1) || "dashboard";
}
// FUNGSI tampilkan: pengatur halaman. Logika: tampilkan isi sesuai menu yang dipilih
function tampilkan() {
  const menu = menuAktif();
  editKe = -1;

  const link = document.querySelectorAll(".nav-sidebar .nav-link");
  for (let i = 0; i < link.length; i++) {
    link[i].classList.toggle("active", link[i].getAttribute("href") === "#" + menu);
  }
  el("judul").textContent = menu[0].toUpperCase() + menu.slice(1);

  if (menu === "dashboard") el("isi").innerHTML = halamanDashboard();
  else if (menu === "transaksi") el("isi").innerHTML = halamanTransaksi();
  else if (menu === "riwayat") {
    el("isi").innerHTML = halamanRiwayat();
    filterRiwayat();
  } else el("isi").innerHTML = halamanData(menu);
}

// Tombol keluar akun
el("keluar").addEventListener("click", function (event) {
  event.preventDefault();
  tanya("Keluar dari admin?", function () {
    sessionStorage.removeItem("petugas");
    location.href = "index.html";
  });
});
// Jalankan saat menu diganti, dan saat halaman pertama dibuka
window.addEventListener("hashchange", tampilkan);
tampilkan();
