const idHarga = { "Motor": "hargaMotor", "Mobil": "hargaMobil", "Bus / Truk": "hargaBus" };
const tabelTarif = document.getElementById("tabelTarif");

// Hapus baris contoh, sisakan baris judul
while (tabelTarif.rows.length > 1) {
  tabelTarif.deleteRow(1);
}

const daftarTarif = ambil("tarif");
for (let i = 0; i < daftarTarif.length; i++) {
  const t = daftarTarif[i];
  document.getElementById(idHarga[t.jenis]).textContent = rupiah(t.awal);

  const tr = tabelTarif.insertRow();
  tr.className = "border-b";
  const isiBaris = [t.jenis, rupiah(t.awal), rupiah(t.lanjut), rupiah(t.maks)];

  for (let j = 0; j < isiBaris.length; j++) {
    const td = tr.insertCell();
    td.className = "py-2";
    td.textContent = isiBaris[j];
  }
}
