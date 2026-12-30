document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const username = nilai("username");
  const password = nilai("password");
  const petugas = baca("petugas", []);
  const cocok = (username === "admin" && password === "admin123") ||
    petugas.some((p) => p.username === username && p.password === password);

  if (username === "" || password === "") {
    tulis("pesan", "Username dan password wajib diisi.");
  } else if (cocok) {
    localStorage.setItem("login", "ya");
    location.href = "../../admin/html_admin/dashboard.html";
  } else {
    tulis("pesan", "Username atau password salah.");
  }
});
