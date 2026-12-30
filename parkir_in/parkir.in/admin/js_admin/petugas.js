let petugas = baca("petugas", []);
let diubah = null;

function tampilkan() {
  const kata = nilai("cari").toLowerCase();
  tulis("daftar", "");
  petugas.filter((p) => (p.nama + " " + p.username).toLowerCase().includes(kata)).forEach(function (p) {
    const tr = baris([p.nama, p.username, ""]);
    tombol(tr, "Ubah", function () {
      diubah = p;
      document.getElementById("nama").value = p.nama;
      document.getElementById("username").value = p.username;
      document.getElementById("password").value = p.password;
    });
    tombol(tr, "Hapus", function () {
      if (confirm("Hapus " + p.nama + "?")) {
        petugas = petugas.filter((x) => x !== p);
        diubah = null;
        simpan("petugas", petugas);
        tampilkan();
      }
    });
  });
}

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const baru = { nama: nilai("nama"), username: nilai("username"), password: nilai("password") };
  if (!baru.nama || !baru.username || !baru.password) return tulis("pesan", "Semua kolom wajib diisi.");
  if (baru.username === "admin" || petugas.some((p) => p !== diubah && p.username === baru.username)) return tulis("pesan", "Username sudah dipakai.");
  if (diubah) petugas[petugas.indexOf(diubah)] = baru;
  else petugas.push(baru);
  diubah = null;
  simpan("petugas", petugas);
  tulis("pesan", "");
  event.target.reset();
  tampilkan();
});
document.getElementById("cari").addEventListener("input", tampilkan);
tampilkan();
