// Pindah halaman admin: tampilkan satu section sesuai menu
function bukaHalaman() {
  const nama = location.hash.replace("#", "") || "dashboard";

  const semuaHalaman = document.querySelectorAll(".halaman");
  for (let i = 0; i < semuaHalaman.length; i++) {
    const bagian = semuaHalaman[i];
    bagian.style.display = bagian.id === nama ? "block" : "none";
  }

  const semuaLink = document.querySelectorAll(".nav-sidebar .nav-link");
  for (let i = 0; i < semuaLink.length; i++) {
    const link = semuaLink[i];
    link.classList.toggle("active", link.getAttribute("href") === "#" + nama);
  }
  document.getElementById("judul").textContent = nama.charAt(0).toUpperCase() + nama.slice(1);

  tampilDashboard();
  tampilKendaraan();
  tampilPetugas();
  tampilTarif();
  tampilTransaksi();
  tampilRiwayat();
}
window.addEventListener("hashchange", bukaHalaman);

document.getElementById("keluar").addEventListener("click", function (event) {
  event.preventDefault();
  tanya("Keluar dari admin?", "Anda akan kembali ke beranda.", function () {
    sessionStorage.removeItem("petugas");
    location.href = "index.html";
  });
});

bukaHalaman();
