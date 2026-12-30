document.getElementById("f").addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const kontak = document.getElementById("kontak").value.trim();
  const kategori = document.getElementById("kategori").value;
  const isi = document.getElementById("isi").value.trim();

  if (nama === "" || kontak === "" || kategori === "" || isi.length < 10) {
    Swal.fire("Data belum lengkap", "Isi semua kolom, pengaduan minimal 10 huruf.", "warning");
    return;
  }
  const daftar = ambil("pengaduan");
  daftar.push({ nama: nama, kontak: kontak, plat: document.getElementById("plat").value, kategori: kategori, isi: isi });
  simpan("pengaduan", daftar);
  event.target.reset();
  Swal.fire("Pengaduan terkirim", "Pengaduan tersimpan di browser ini.", "success");
});
