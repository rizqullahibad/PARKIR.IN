// Fungsi tabel dan kotak dialog untuk halaman admin
function baris(idTabel, daftarIsi) {
  const tr = document.getElementById(idTabel).insertRow();
  for (let i = 0; i < daftarIsi.length; i++) {
    tr.insertCell().textContent = daftarIsi[i];
  }
  return tr;
}
function tombol(tr, teks, kelas, aksi) {
  const t = document.createElement("button");
  t.textContent = teks;
  t.className = "btn btn-sm mr-1 " + kelas;
  t.addEventListener("click", aksi);
  tr.lastElementChild.appendChild(t);
}
function kosongkan(idTabel) {
  document.getElementById(idTabel).textContent = "";
}
function nilai(id) {
  return document.getElementById(id).value.trim();
}
// SweetAlert: lanjut() hanya dijalankan kalau tombol "Ya" diklik
function tanya(judul, teks, lanjut) {
  Swal.fire({ title: judul, text: teks, icon: "question", showCancelButton: true, confirmButtonText: "Ya", cancelButtonText: "Batal", confirmButtonColor: "#2a4c9e" })
    .then(function (hasil) {
      if (hasil.isConfirmed) {
        lanjut();
      }
    });
}
function info(judul, teks, ikon) {
  Swal.fire(judul, teks || "", ikon || "success");
}
// Pencarian: sembunyikan baris yang tidak cocok
function pasangCari(idInput, idTabel) {
  document.getElementById(idInput).addEventListener("input", function (event) {
    const kata = event.target.value.toLowerCase();
    const barisTabel = document.querySelectorAll("#" + idTabel + " tr");
    for (let i = 0; i < barisTabel.length; i++) {
      const tr = barisTabel[i];
      if (tr.textContent.toLowerCase().includes(kata)) {
        tr.style.display = "";
      } else {
        tr.style.display = "none";
      }
    }
  });
}

function tampilDashboard() {
  const semua = ambil("transaksi");
  const hariIni = new Date().toDateString();
  let jumlah = 0;
  let total = 0;
  for (let i = 0; i < semua.length; i++) {
    const t = semua[i];
    if (t.keluar && new Date(t.keluar).toDateString() === hariIni) {
      jumlah++;
      total += t.biaya;
    }
  }

  const parkir = sedangParkir().length;
  document.getElementById("jmlParkir").textContent = parkir;
  document.getElementById("jmlSlot").textContent = KAPASITAS - parkir;
  document.getElementById("jmlTransaksi").textContent = jumlah;
  document.getElementById("pendapatan").textContent = rupiah(total);

  // Grafik batang jam 6 sampai 22
  const grafik = document.getElementById("grafik");
  grafik.textContent = "";
  for (let jamKe = 6; jamKe <= 22; jamKe++) {
    let masuk = 0;
    for (let i = 0; i < semua.length; i++) {
      if (new Date(semua[i].masuk).getHours() === jamKe) {
        masuk++;
      }
    }
    const kolom = document.createElement("div");
    kolom.className = "flex-fill text-center small";
    const batang = document.createElement("div");
    batang.style.cssText = "height:" + Math.min(masuk * 20, 100) + "px;background:#1d4ed8;margin:2px";
    kolom.appendChild(batang);
    kolom.append(jamKe);
    grafik.appendChild(kolom);
  }

  kosongkan("tabel-terakhir");
  for (let i = 0; i < semua.length && i < 5; i++) {
    const t = semua[i];
    baris("tabel-terakhir", [t.plat, t.jenis, t.keluar ? rupiah(t.biaya) : "Masih parkir"]);
  }
}
