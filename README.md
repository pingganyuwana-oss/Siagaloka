# SIAGALOKA — Sistem Informasi Tanggap Darurat & Logistik Bencana RI

**SIAGALOKA** adalah aplikasi web berbasis *Emergency Operations Center* (EOC) untuk pemetaan kejadian darurat, manajemen stok dan pengiriman logistik bantuan, penyaluran donasi barang berbasis komitmen, serta simulasi struktur data secara *real-time*[cite: 1].

## Fitur Utama

* **Peta Darurat Interaktif (`map.js`, `incidents.js`)**
  * Menampilkan titik kejadian di Indonesia menggunakan **Leaflet.js** dengan kategori *Kebakaran / Karhutla*, *Banjir*, *Gempa*, *Longsor*, *Kecelakaan*, *Gunung api*, dan *Kriminal*.
  * Mendukung filter kategori, tingkat keparahan (*Kritis*), dan status verifikasi (*Verified* / *Unverified*), serta pelaporan kejadian dan penanganan oleh Administrator Pusdalops.
* **Rute & Pengiriman Logistik (`routes.js`)**
  * Menghitung rute pengiriman dari gudang menuju lokasi kejadian menggunakan **OSRM** beserta pelacakan status pengiriman.
* **Manajemen Gudang & Stok (`stock.js`)**
  * Memantau kapasitas gudang, inventaris barang, peringatan stok menipis, serta permintaan distribusi stok ke lokasi terdampak.
* **Donasi Komitmen Barang (`donation.js`, `firebase-donations.js`)**
  * Mencatat komitmen donasi barang ke posko tujuan tanpa menampung dana secara langsung, lengkap dengan kompresi foto bukti serah terima di browser (sekitar maksimal 150 KB) dan verifikasi oleh Administrator.
* **Laporan, Statistik & Audit Log (`reports.js`)**
  * Menampilkan ringkasan KPI, grafik **Chart.js** (kategori kejadian dan kapasitas gudang), serta catatan *audit log*.
* **Visualisasi Struktur Data (`structures/`, `dataStructuresView.js`)**
  * Mengimplementasikan **Stack** (`ActivityStack.js`), **Queue** (`ServiceQueue.js`), **Doubly Linked List** (`PoskoDoublyLinkedList.js`), **Tree & Rekursi** (`RegionTree.js`), serta **Graph & Dijkstra** (`LogisticsGraph.js`).
* **Autentikasi & Sinkronisasi Real-Time (`auth.js`, `firebase-auth.js`, `firebase-db.js`)**
  * Menggunakan **Firebase Authentication** (login Google & Email) dengan pemisahan hak akses Administrator Pusdalops dan Pelapor/Donatur/Tamu, serta sinkronisasi multi-user melalui **Cloud Firestore** pada koleksi `incidents`, `stock`, `shipments`, `auditLogs`, dan `donations`[cite: 1].

## Teknologi & Struktur Folder

Aplikasi dibangun menggunakan HTML5, Tailwind CSS (CDN), Lucide Icons, Chart.js, Leaflet.js, dan Vanilla JavaScript modular tanpa *build step* berat[cite: 1]:

```text
js-only/
├── index.html               # Cangkang utama & pemuat library/skrip
├── README.md                # Catatan teknis proyek
└── js/
    ├── main.js              # Bootstrap aplikasi & refresh UI
    ├── tailwind-config.js   # Konfigurasi Tailwind CSS
    ├── firebase-auth.js     # Autentikasi Firebase & instance bersama
    ├── firebase-db.js       # Sinkronisasi real-time Firestore
    ├── firebase-donations.js# Riwayat & verifikasi donasi Firestore
    ├── core/                # Store state, utilitas, & inisialisasi struktur data
    ├── data/                # Konstanta, konfigurasi admin, & state awal
    ├── modules/             # Logika fitur (map, incidents, routes, stock, dll.)
    ├── structures/          # Stack, Queue, Doubly Linked List, Tree, & Graph
    └── ui/                  # Template tampilan & gaya kustom
```[cite: 1]

## Menjalankan Secara Lokal

Dikembangkan Oleh:
1. Pinggan Marinda (123)
2. Nashirotuz (140)
3. Rizki Suci (131)
4. Nadila Nurul (113)
Karena menggunakan ES Modules dan Firebase Authentication, jalankan proyek melalui server lokal (seperti VS Code Live Server di `http://localhost:5500` atau `python3 -m http.server 5500`), lalu masuk menggunakan akun demo (`admin@siagaloka.id` / `warga@siagaloka.id`) atau akun Google[cite: 1].

> **Catatan:** Data posko dan kontak bawaan bersifat simulasi, dan aturan keamanan **Firestore Security Rules** perlu dikonfigurasi sesuai kebutuhan produksi sebelum digunakan secara nyata[cite: 1].
