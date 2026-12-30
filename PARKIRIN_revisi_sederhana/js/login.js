document.getElementById("f").addEventListener("submit", function (event) {
  event.preventDefault();
  const username = document.getElementById("u").value.trim();
  const password = document.getElementById("p").value;

  // Akun utama, atau petugas berstatus Aktif
  let cocok = username === "petugas" && password === "petugas123";
  const daftarPetugas = ambil("petugas");
  for (let i = 0; i < daftarPetugas.length; i++) {
    const p = daftarPetugas[i];
    if (p.username === username && p.password === password && p.status === "Aktif") {
      cocok = true;
      break;
    }
  }

  if (cocok) {
    sessionStorage.setItem("petugas", "ya");
    location.href = "admin.html";
  } else {
    document.getElementById("salah").textContent = "Username atau password salah.";
  }
});
