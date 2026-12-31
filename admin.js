const ambil = (k) => JSON.parse(localStorage.getItem("v2_" + k)) || [];
const simpan = (k, d) => localStorage.setItem("v2_" + k, JSON.stringify(d));
const rp = (n) => "Rp " + Number(n).toLocaleString("id-ID");
const aman = (t) =>
  $("<i>")
    .text(t ?? "")
    .html();
const jam = (w) =>
  w ? new Date(w).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "-";
const tanya = (title, text = "") =>
  Swal.fire({
    title,
    text,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
    confirmButtonColor: "#2a4c9e",
  }).then((r) => r.isConfirmed);
const info = (title, text = "", icon = "success") =>
  Swal.fire({ title, text, icon, confirmButtonColor: "#2a4c9e" });
const statusKendaraan = (plat, jenis, status) => {
  const d = ambil("kendaraan"),
    k = d.find((x) => x.plat === plat);
  if (k) k.status = status;
  else d.push({ plat, jenis, pemilik: "Pengunjung", status });
  simpan("kendaraan", d);
};
const JENIS = ["Motor", "Mobil", "Bus / Truk"];

// Modul CRUD: [kunci, label, pilihan atau tipe input]
const MODUL = {
  kendaraan: [
    ["plat", "Plat Nomor"],
    ["jenis", "Jenis", JENIS],
    ["pemilik", "Pemilik"],
    ["status", "Status", ["Parkir", "Keluar"]],
  ],
  petugas: [
    ["nama", "Nama"],
    ["username", "Username"],
    ["shift", "Shift", ["Pagi", "Siang", "Malam"]],
    ["status", "Status", ["Aktif", "Nonaktif"]],
  ],
  tarif: [
    ["jenis", "Jenis", JENIS],
    ["awal", "Jam Pertama", "number"],
    ["lanjut", "Berikutnya", "number"],
    ["maks", "Maks / Hari", "number"],
  ],
};
const AWAL = {
  kendaraan: [
    { plat: "B 1234 XYZ", jenis: "Mobil", pemilik: "Andi", status: "Parkir" },
    { plat: "D 5678 AB", jenis: "Motor", pemilik: "Sari", status: "Keluar" },
  ],
  petugas: [
    { nama: "Budi Santoso", username: "budi", shift: "Pagi", status: "Aktif" },
    { nama: "Citra Lestari", username: "citra", shift: "Siang", status: "Aktif" },
  ],
  tarif: [
    ["Motor", 2000, 1000, 8000],
    ["Mobil", 5000, 3000, 25000],
    ["Bus / Truk", 10000, 5000, 40000],
  ].map(([jenis, awal, lanjut, maks]) => ({ jenis, awal, lanjut, maks })),
  transaksi: [{ id: "TRX-0142", plat: "B 1234 XYZ", jenis: "Mobil", masuk: Date.now() - 7200000 }],
};
Object.keys(AWAL).forEach((k) => {
  if (!localStorage.getItem("v2_" + k)) simpan(k, AWAL[k]);
});

const tabel = (kepala, baris) =>
  `<div class="card card-body table-responsive"><table class="table"><thead><tr>${kepala.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody id="baris">${baris}</tbody></table></div>`;
const cari = '<input id="cari" class="form-control mb-2" placeholder="Cari...">';

function crud(m) {
  const f = MODUL[m];
  const baris = ambil(m)
    .map(
      (d, i) =>
        `<tr>${f.map(([k, , t]) => `<td>${t === "number" ? rp(d[k]) : aman(d[k])}</td>`).join("")}<td><button class="btn btn-sm btn-light" data-edit="${i}">Edit</button> <button class="btn btn-sm btn-danger" data-hapus="${i}">Hapus</button></td></tr>`,
    )
    .join("");
  const form = f
    .map(
      ([k, l, t]) =>
        `<div class="col-12 mb-2"><label>${l}</label>${
          Array.isArray(t)
            ? `<select name="${k}" class="form-control">${t.map((o) => `<option>${o}</option>`).join("")}</select>`
            : `<input name="${k}" type="${t || "text"}" min="0" class="form-control" required>`
        }</div>`,
    )
    .join("");
  return (
    '<div class="row"><div class="col-lg-8">' +
    cari +
    tabel([...f.map((x) => x[1]), "Aksi"], baris) +
    '</div><div class="col-lg-4">' +
    `<form id="form" data-i="-1" class="card card-body"><h5>Tambah / Edit ${m}</h5><div class="row">${form}</div><button class="btn btn-primary">Simpan</button><button type="reset" class="btn btn-light mt-2" id="batal">Batal</button></form></div></div>`
  );
}

function halaman() {
  const h = location.hash.slice(1) || "dashboard";
  $(".nav-sidebar .nav-link").removeClass("active").filter(`[href="#${h}"]`).addClass("active");
  $("#judul").text(h[0].toUpperCase() + h.slice(1));
  const trx = ambil("transaksi"),
    aktif = trx.filter((t) => !t.keluar);
  if (MODUL[h]) return $("#isi").html(crud(h));
  if (h === "dashboard") {
    const selesai = trx.filter(
      (t) => t.keluar && new Date(t.keluar).toDateString() === new Date().toDateString(),
    );
    const kartu = [
      ["Kendaraan Parkir Saat Ini", aktif.length],
      ["Slot Tersedia", 200 - aktif.length],
      ["Transaksi Hari Ini", selesai.length],
      ["Pendapatan Hari Ini", rp(selesai.reduce((a, t) => a + t.biaya, 0))],
    ]
      .map(
        ([a, v]) =>
          `<div class="col-md-3"><div class="card card-body">${a}<h3>${v}</h3></div></div>`,
      )
      .join("");
    const per = Array.from(
      { length: 17 },
      (_, i) => trx.filter((t) => new Date(t.masuk).getHours() === i + 6).length,
    );
    const grafik = per
      .map(
        (n, i) =>
          `<div class="flex-fill text-center small"><div style="height:${(n * 100) / Math.max(1, ...per)}px;background:#1d4ed8;margin:2px"></div>${i + 6}</div>`,
      )
      .join("");
    return $("#isi").html(
      `<div class="row">${kartu}</div><div class="card card-body"><h5>Kendaraan Masuk per Jam</h5><div class="d-flex align-items-end">${grafik}</div></div><h5>Transaksi Terakhir</h5>` +
        tabel(
          ["Plat", "Jenis", "Biaya"],
          trx
            .slice(0, 5)
            .map(
              (t) =>
                `<tr><td>${aman(t.plat)}</td><td>${t.jenis}</td><td>${t.keluar ? rp(t.biaya) : "Masih parkir"}</td></tr>`,
            )
            .join(""),
        ),
    );
  }
  if (h === "transaksi")
    return $("#isi").html(
      `<form id="masuk" class="card card-body"><h5>Kendaraan Masuk</h5><input name="plat" class="form-control mb-2" placeholder="B 1234 XYZ" required><select name="jenis" class="form-control mb-2">${JENIS.map((j) => `<option>${j}</option>`).join("")}</select><button class="btn btn-primary">Catat Masuk</button></form>` +
        "<h5>Kendaraan Sedang Parkir</h5>" +
        cari +
        tabel(
          ["ID Transaksi", "Plat", "Jenis", "Masuk", "Aksi"],
          aktif
            .map(
              (t) =>
                `<tr><td>${t.id}</td><td>${aman(t.plat)}</td><td>${t.jenis}</td><td>${jam(t.masuk)}</td><td><button class="btn btn-sm btn-warning" data-keluar="${t.id}">Proses Keluar</button></td></tr>`,
            )
            .join(""),
        ),
    );
  $("#isi").html(
    cari +
      `<div class="form-inline mb-2"><input type="date" id="tgl" class="form-control mr-2"><select id="jns" class="form-control mr-2"><option value="">Semua jenis</option>${JENIS.map((x) => `<option>${x}</option>`).join("")}</select><button id="terapkan" class="btn btn-primary">Terapkan</button></div>` +
      tabel(
        ["ID Transaksi", "Plat Nomor", "Masuk", "Keluar", "Durasi", "Biaya"],
        trx
          .filter((t) => t.keluar)
          .map(
            (t) =>
              `<tr data-tgl="${new Date(t.keluar).toLocaleDateString("en-CA")}" data-jenis="${t.jenis}"><td>${t.id}</td><td>${aman(t.plat)}</td><td>${jam(t.masuk)}</td><td>${jam(t.keluar)}</td><td>${Math.ceil((t.keluar - t.masuk) / 60000)} m</td><td>${rp(t.biaya)}</td></tr>`,
          )
          .join(""),
      ),
  );
}

$(document)
  .on("input", "#cari", function () {
    const k = this.value.toLowerCase();
    $("#baris tr").each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(k));
    });
  })
  .on("click", "[data-edit]", function () {
    const i = $(this).data("edit"),
      d = ambil(location.hash.slice(1))[i];
    $("#form")
      .data("i", i)
      .find("[name]")
      .each(function () {
        this.value = d[this.name];
      });
  })
  .on("click", "[data-hapus]", async function () {
    const n = $(this).data("hapus");
    if (!(await tanya("Hapus data terpilih?", "Pastikan baris yang dipilih sudah benar."))) return;
    const m = location.hash.slice(1),
      d = ambil(m);
    d.splice(n, 1);
    simpan(m, d);
    halaman();
    info("Penghapusan selesai");
  })
  .on("click", "#batal", () => $("#form").data("i", -1))
  .on("submit", "#form", async function (e) {
    e.preventDefault();
    const m = location.hash.slice(1),
      d = ambil(m),
      i = $(this).data("i");
    const baru = Object.fromEntries(new FormData(this));
    Object.keys(baru).forEach((k) => (baru[k] = baru[k].trim()));
    const k = MODUL[m][m === "petugas" ? 1 : 0][0];
    if (Object.values(baru).includes("")) return info("Semua kolom wajib diisi", "", "warning");
    if (d.some((x, n) => n !== i && String(x[k]).toLowerCase() === baru[k].toLowerCase()))
      return info("Data sudah ada", "", "error");
    if (!(await tanya("Simpan data " + m + "?"))) return;
    if (i < 0) d.push(baru);
    else d[i] = baru;
    simpan(m, d);
    halaman();
    info("Penyimpanan selesai");
  })
  .on("submit", "#masuk", function (e) {
    e.preventDefault();
    const d = ambil("transaksi"),
      plat = this.plat.value.trim().toUpperCase();
    if (!plat || d.some((t) => !t.keluar && t.plat === plat))
      return info("Plat kosong atau masih parkir", "", "warning");
    const no = Math.max(0, ...d.map((t) => Number(t.id.slice(4)))) + 1;
    d.unshift({
      id: "TRX-" + String(no).padStart(4, "0"),
      plat,
      jenis: this.jenis.value,
      masuk: Date.now(),
    });
    simpan("transaksi", d);
    statusKendaraan(plat, this.jenis.value, "Parkir");
    halaman();
    info("Kendaraan masuk tercatat");
  })
  .on("click", "[data-keluar]", async function () {
    const d = ambil("transaksi"),
      t = d.find((x) => x.id === $(this).data("keluar"));
    const tarif = ambil("tarif").find((x) => x.jenis === t.jenis);
    if (!tarif) return info("Tarif untuk jenis ini belum ada", "", "warning");
    const lama = Math.max(1, Math.ceil((Date.now() - t.masuk) / 3600000));
    const biaya = Math.min(+tarif.maks, +tarif.awal + (lama - 1) * tarif.lanjut);
    if (!(await tanya("Proses kendaraan keluar?", `${t.plat} · Total biaya ${rp(biaya)}`))) return;
    Object.assign(t, { keluar: Date.now(), biaya });
    simpan("transaksi", d);
    statusKendaraan(t.plat, t.jenis, "Keluar");
    halaman();
    info(
      "Struk transaksi " + t.id,
      `${t.plat} · ${t.jenis} | Masuk ${jam(t.masuk)} / Keluar ${jam(t.keluar)} | Total ${rp(t.biaya)}`,
    );
  })
  .on("click", "#terapkan", () => {
    const tgl = $("#tgl").val(),
      jenis = $("#jns").val(),
      k = $("#cari").val().toLowerCase();
    $("#baris tr").each(function () {
      const r = $(this);
      r.toggle(
        (!tgl || r.data("tgl") === tgl) &&
          (!jenis || r.data("jenis") === jenis) &&
          r.text().toLowerCase().includes(k),
      );
    });
  })
  .on("click", "#keluar", async (e) => {
    e.preventDefault();
    if (await tanya("Keluar dari admin?", "Anda akan kembali ke halaman publik PARKIRIN.")) {
      sessionStorage.removeItem("petugas");
      location.href = "index.html";
    }
  });
$(window).on("hashchange", halaman);
halaman();
