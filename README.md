# PARKIR.IN

Sistem Informasi Manajemen Parkir Kendaraan, tugas Kelompok 18.

## Fitur

**Customer**
- Beranda dengan banner geser dan denah slot parkir
- Ketersediaan parkir
- Tarif dan estimasi biaya
- Form pengaduan
- Login petugas

**Admin**
- Dashboard: slot, pendapatan, denah berkode A-01 sampai A-14, dan pengaduan
- Transaksi kendaraan masuk dan keluar
- Riwayat parkir dengan pencarian
- Data kendaraan, petugas, dan tarif

## Teknologi

HTML5, Tailwind CSS (CDN), JavaScript, dan `localStorage`.

## Cara Menjalankan

1. Unduh atau clone repo ini.
2. Buka folder proyek di VS Code.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Perlu internet untuk memuat Tailwind CSS dan font.

## Akun Demo

| Username | Password |
|---|---|
| `admin` | `admin123` |

## Struktur Folder

```
├── index.html
├── ketersediaan.html
├── tarif.html
├── pengaduan.html
├── login.html
├── admin.html
├── admin.js
├── css/
│ ├── style.css
│ └── admin.css
├── img/
│ ├── area.jpg
│ ├── banner1.jpg – banner3.jpg
│ ├── harian.jpg
│ ├── mobil.jpg
│ ├── motor.jpg
│ └── peta.jpg
└── media/
├── promo.mp4
└── promo.webm

```

## Pembagian Tugas

| Nama | Tugas |
|---|---|
| Seftia | Desain UI/UX (Figma) |
| Nae | Frontend HTML dan CSS (landing page) |
| Ibad | Frontend Tailwind CSS (halaman pengunjung dan login) |
| Akew | Manajemen data |
| Bina | Transaksi dan sistem parkir |

## Keterbatasan

- Data hanya tersimpan di browser yang dipakai, tidak tersinkron antarperangkat.
- Login hanya untuk demo dan belum aman untuk penggunaan sungguhan.
- Video promosi (`customer/html_customer/media/promo.mp4`) belum disertakan.
