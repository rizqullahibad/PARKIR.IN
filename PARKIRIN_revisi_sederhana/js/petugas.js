// CRUD petugas, polanya sama dengan kendaraan.js
let indeksPetugas = -1;
pasangCari("cari-petugas", "tabel-petugas");

function tampilPetugas() {
  kosongkan("tabel-petugas");
  const daftarPetugas = ambil("petugas");
  for (let i = 0; i < daftarPetugas.length; i++) {
    const p = daftarPetugas[i];
    const tr = baris("tabel-petugas", [p.nama, p.username, p.shift, p.status, ""]);
    tombol(tr, "Edit", "btn-light", function () {
      indeksPetugas = i;
      document.getElementById("p-nama").value = p.nama;
      document.getElementById("p-username").value = p.username;
      document.getElementById("p-password").value = p.password;
      document.getElementById("p-shift").value = p.shift;
      document.getElementById("p-status").value = p.status;
    });
    tombol(tr, "Hapus", "btn-danger", function () {
      tanya("Hapus " + p.nama + "?", "", function () {
        const data = ambil("petugas");
        data.splice(i, 1);
        simpan("petugas", data);
        indeksPetugas = -1;
        tampilPetugas();
      });
    });
  }
}

document.getElementById("form-petugas").addEventListener("submit", function (event) {
  event.preventDefault();
  const baru = { nama: nilai("p-nama"), username: nilai("p-username"), password: nilai("p-password"), shift: nilai("p-shift"), status: nilai("p-status") };
  const data = ambil("petugas");
  if (baru.nama === "" || baru.username === "" || baru.password === "") return info("Semua kolom wajib diisi", "", "warning");
  let ganda = false;
  for (let i = 0; i < data.length; i++) {
    if (i !== indeksPetugas && data[i].username === baru.username) {
      ganda = true;
    }
  }
  if (ganda) return info("Username sudah ada", "", "error");

  if (indeksPetugas === -1) data.push(baru);
  else data[indeksPetugas] = baru;
  simpan("petugas", data);
  event.target.reset();
  tampilPetugas();
  info("Data tersimpan");
});
document.getElementById("form-petugas").addEventListener("reset", function () {
  indeksPetugas = -1;
});
