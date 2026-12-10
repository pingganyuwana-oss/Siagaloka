# SIAGALOKA - versi modular

Jalankan lewat server lokal (wajib untuk Login Google/Firebase), mis. VS Code Live Server di http://localhost:5500
atau: `python3 -m http.server 5500`

Struktur:
- index.html            : cangkang minimal (muat library + skrip)
- js/ui/template.js     : seluruh markup tampilan, dibangun lewat JavaScript
- js/ui/styles.js       : gaya kustom (disuntik via JS)
- js/tailwind-config.js : konfigurasi Tailwind
- js/data/              : constants.js, initialState.js
- js/core/              : store.js (state), dataStructuresInit.js, utils.js
- js/structures/        : kelas Stack, Queue, DoublyLinkedList, Tree(+rekursif), Graph(Dijkstra)
- js/modules/           : map, layout, incidents, routes, stock, reports, donation, dataStructuresView, auth, navigation
- js/main.js            : bootstrap aplikasi
- js/firebase-auth.js   : login Google dan instance Firebase bersama (ES module)
- js/firebase-donations.js : riwayat penyaluran dan verifikasi real-time

Urutan <script> di index.html penting (data -> core -> structures -> modules -> main).

Firestore (multi-user): `js/firebase-db.js` menyinkronkan kejadian, stok, pengiriman, dan log.
`js/firebase-donations.js` menangani koleksi `donations` secara terpisah memakai instance
Firebase yang sama dengan autentikasi. Login Google diperlukan untuk riwayat real-time dan
pengiriman bukti. Data tamu hanya dapat membuat niat penyaluran; tamu tidak bisa membaca
riwayat bersama atau mengirim bukti karena tidak memiliki identitas Firebase yang dapat
diotorisasi dengan aman.

## Donasi berbentuk komitmen barang

Fitur ini tidak memproses atau menampung dana. Semua posko dan nomor kontak bawaan ditandai
`Data Simulasi`; ganti dengan data yang sudah diverifikasi sebelum dipakai di luar demo.
Bukti foto diperkecil di browser menjadi maksimal sekitar 150 KB sebelum disimpan.

Sebelum mengaktifkan Firestore untuk penggunaan nyata, atur Firestore Security Rules agar:

- Pengguna hanya dapat membaca dokumen dengan `uid` miliknya; administrator harus diperiksa
  melalui aturan Firestore, bukan hanya peran pada UI.
- Pengguna terautentikasi hanya dapat membuat catatan yang `uid`-nya sama dengan UID sesi.
- Pembaruan bukti hanya dapat dilakukan pemilik catatan, dan perubahan status verifikasi hanya
  dapat dilakukan administrator yang diotorisasi server.
- Akses tamu dibatasi pada pembuatan dokumen dengan skema dan ukuran yang tervalidasi. Jangan
  membuka pembacaan koleksi atau perubahan dokumen untuk semua pengguna.

PIN dan mode petugas di halaman ini hanya simulasi sisi klien, bukan verifikasi operasional.
Daftarkan email administrator pada `js/data/adminConfig.js` dan terapkan daftar yang sama
secara independen pada Firestore Security Rules. Jangan menaruh PIN atau kontak rahasia pada
JavaScript yang dikirim ke browser.

Tab Fitur Sistem hanya tersedia bagi Administrator dan dijaga juga oleh pemeriksaan akses navigasi.
Halaman tersebut menampilkan enam kartu menu; setiap kartu membuka tampilan detail terpisah.
Perubahan pada contoh hanya berlaku selama sesi halaman dan tidak disimpan ke Firestore.

Dikembangkan Oleh :
1. Nadila Nurul (113)
2. Pinggan Marinda (123)
3. Rizki Suci (131)
4. Nashirotuz Zamanina (140)

   Bukti Dokumentasi :
   
   <img width="350" height="290" alt="Screenshot 2026-12-10 212328" src="https://github.com/user-attachments/assets/d3ae8525-330d-462d-912c-c1edf380582b" />
   
<img width="1280" height="960" alt="WhatsApp Image 2026-12-10 at 20 29 31" src="https://github.com/user-attachments/assets/d395a63b-ac55-4e43-80d1-ff354c8ac417" />

<img width="1170" height="940" alt="WhatsApp Image 2026-12-10 at 20 32 14" src="https://github.com/user-attachments/assets/4633c030-f918-405e-b5c1-fae3e56b01d1" />
