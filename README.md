# Tarheeb Dashboard

Dashboard internal Tarheeb Haramain Hospitality: Beranda, Penjadwalan (Jadwal lengkap dengan itinerary, Petugas, Vendor Konsumsi), Data Travel, Kalkulator Harga (modal, profit, margin), serta template Penawaran, Invoice, dan MoU (bisa diedit lalu diunduh PDF).

## Isi folder
- `index.html` dashboard utama
- `firebase-config.js` tempat menempel konfigurasi Firebase
- `penawaran.html`, `invoice.html`, `mou.html` template dokumen (semua file berada di satu folder, tanpa subfolder)
- `firebase.json`, `firestore.rules` pengaturan Firebase

## Fitur baru
- **Itinerary** di form Jadwal (tanggal, jam, kegiatan, lokasi). Tombol **Detail** pada jadwal menampilkan ringkasan lengkap dan bisa disalin untuk WhatsApp.
- **Data Travel**: PIC, WhatsApp, alamat, dan kesepakatan harga khusus. Jadwal memilih travel dari daftar ini.
- **Kalkulator Harga**: hitung modal, profit, dan margin per grup. Tarif bisa diubah dan disimpan (di Firebase, koleksi `tarif`).

- **Dokumen Tersimpan**: dari menu template, isi judul lalu tekan **Simpan ke dashboard**. Dokumen tersimpan di Firestore (koleksi `dokumen`) sehingga bisa dibuka dari iPad maupun HP. Buka kembali lewat menu Dokumen Tersimpan.

- **Keuangan**: tagihan per jadwal, status DP dan pelunasan, sisa tagihan, modal aktual, profit.
- **Pengingat** 7 hari ke depan di Beranda (petugas, itinerary, vendor, DP, pelunasan).
- **Peran pengguna** (Pengaturan > Pengguna): **Pemilik** (tersimpan sebagai `admin`, akses penuh), **Admin** (`operasional`: jadwal, petugas, vendor, checklist, koper, travel, tagihan, dokumen; tanpa modal, profit, dan hapus data), **Petugas** (`petugas`). Pemilik pertama: masuk sekali, lalu ubah `role` di Firestore (koleksi `users`) dari `pending` menjadi `admin`. Modal manual disimpan di koleksi `modal`, harga jual untuk Admin di `jual`.

- **Terintegrasi dengan template**: tombol **Invoice** di Keuangan serta **MoU** dan **Penawaran** di Data Travel mengisi template otomatis dari data dashboard. Tombol **Kirim ke customer** menyiapkan PDF lalu membuka menu bagikan (WhatsApp, dan lain-lain) di iPad atau HP.

- **Tanda Terima**: tombol **TT DP** dan **TT Pelunasan** di Keuangan mengisi tanda terima dari data tagihan (isi nominal diterima dan tanggal bayar di form Tagihan).

- **Penomoran otomatis**: invoice, tanda terima, MoU, dan penawaran mendapat nomor berurutan, misalnya `INV/THH/XII/2026/001`, `KW/...`, `MOU/...`, `PNW/...`. Nomor dibuat sekali per dokumen dan tersimpan (koleksi `nomor`), jadi dokumen yang dibuka ulang tidak berganti nomor.
- **Keuangan otomatis**: status DP, pelunasan, dan Sudah dibayar dihitung dari nominal Rupiah yang diterima.

- **Rekap Dokumen**: daftar semua dokumen bernomor (invoice, tanda terima, MoU, penawaran) dengan pencarian nomor atau nama travel, filter jenis, tanggal, nominal, dan status. Tombol **Buka** membuka ulang dokumennya.

- **Ikon aplikasi**: `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, dan `manifest.webmanifest` membuat ikon Tarheeb muncul saat dashboard ditambahkan ke Layar Utama.

- **Menu lebih ringkas**: Kalkulator (Handling, Paket LA), Template (Penawaran, Invoice, MoU, Tanda Terima), dan Dokumen (Tersimpan, Rekap) dijadikan satu menu dengan tab.
- **Kontak Admin** (Pengaturan > Kontak Admin): nama dan nomor WhatsApp yang tampil di dokumen, label, halaman pantau, dan halaman koper. Data di `publik/kontak` (bisa dibaca publik); perlu Firestore Rules terbaru.
- **Koper**: daftar koper per grup, label QR (8 per A4), scan kamera, dan jumlah koper di halaman pantau. File: `koper.html` (halaman yang dibuka QR), `jsqr.js` (pembaca QR), `qrcode.js` (pembuat QR). Data di koleksi `koper`; perlu Firestore Rules terbaru.
- **Hotel Private**: Kalkulator handling hotel per kamar (tarif dasar + tambahan kamar), dengan PDF internal, penawaran bernomor, dan Jadikan Deal. Tarif khususnya disimpan di koleksi `tarif` (bagian `h`); tarif petugas, bellboy, Zamzam, dan kurs sama dengan kalkulator Handling.
- **Paket LA**: Kalkulator Paket LA (`la.html`) bisa disimpan per customer (Travel atau Private), dijadikan penawaran PDF bernomor, dan otomatis masuk Dokumen Tersimpan. Jadwal jenis Paket LA mengikuti isi kalkulator (hotel, malam, kamar, layanan).
- **Penomoran**: format `001/INV/THH/XII/2026` (urutan di depan). Kode: INV, TTP (tanda terima), MOU, PNW. Setiap nomor tercatat otomatis di Rekap Dokumen.

## Sistem terhubung (23 Desember 2026)
- **WAJIB saat memperbarui:** tempel ulang isi `firestore-rules.txt` di Firebase > Firestore > Rules, lalu Publish. Tanpa ini petugas tidak bisa memakai Checklist.
- **Kalkulator:** Simpan hitungan, lalu Jadikan Deal untuk membuat jadwal dan tagihan. Tarif terkunci saat deal.
- **Standar:** untung minimal SAR 2.500 per grup, DP minimal 50%, 1 muthowwif per bus, tarif dicek ulang tiap 14 hari (Tarif & asumsi > Umum).
- **Gerbang deal:** semua pemeriksaan wajib dicentang; peringatan merah wajib diberi alasan dan tercatat.
- **Harga penawaran dan MoU** selalu diambil dari tabel range di Kalkulator.
- **Vendor:** posisi Utama/Cadangan, izin, dan tanggal harga dicek.
- **Checklist:** diisi petugas, dengan foto, jam, dan catatan.
- **Keuangan:** Tagihan, Biaya & Profit, Pembayaran, Laporan (PDF).
- **Marketing:** Ringkasan, Rencana Konten (progres dan kalender), Calon Customer, dan Penawaran (status, masa berlaku, tindak lanjut).
- **Data Travel:** travel yang sudah bekerja sama.
- Koleksi baru: `hitung`, `biaya`, `notafoto`, `calon` (khusus admin), `ceklis`, `buktifoto` (admin dan petugas).

- **Beranda:** status pekerjaan per grup dari Checklist, langsung diperbarui.
- **Tautan PIC (`pantau.html`):** dibuat per grup dari Beranda, tanpa login, tanpa harga dan data internal, bisa dicabut.
- **Foto untuk PIC:** hanya di tugas penting (jemput, bagasi, konsumsi, check-in hotel, check-in pulang). Langsung tampil di tautan PIC dan bisa ditarik. Foto lain, nota, dan catatan tetap internal.
- **Contoh halaman pantau:** `pantau.html#contoh`, data fiktif untuk presentasi ke calon customer. Fotonya di `contoh-foto.json`.
- **SOP, Formulir Data, Profil:** bisa diubah admin dan disimpan sebagai versi resmi (koleksi `panduan`). Petugas hanya membaca SOP. Editor: `naskah.js` dan `naskah.css`.
- **Pengaturan > Bersihkan & Cadangkan:** hapus data percobaan, unduh dan pulihkan cadangan.

## Mode demo
Tanpa konfigurasi, dashboard langsung jalan dan menyimpan data di browser perangkat (localStorage).

## Menyambungkan Firebase
1. Buka console.firebase.google.com, buat project.
2. **Authentication** > Sign-in method > aktifkan **Email/Password**, lalu tambahkan pengguna (email dan kata sandi Anda).
3. **Firestore Database** > Create database. Di tab Rules, tempel isi `firestore.rules`, lalu Publish.
4. **Project settings** > Your apps > ikon Web (</>) > daftarkan aplikasi, lalu salin objek `firebaseConfig` ke `firebase-config.js`.

## Mengunggah ke GitHub (tanpa laptop)
1. Di github.com buat repository baru, lalu **Add file > Upload files** dan unggah seluruh isi folder ini.

## Menayangkan
- **GitHub Pages (paling mudah):** repository > Settings > Pages > Deploy from a branch > `main` / root. Lalu di Firebase Console > Authentication > Settings > **Authorized domains**, tambahkan `namaanda.github.io`.
- **Firebase Hosting:** buka shell.cloud.google.com (bisa dari iPad), unduh repository, lalu jalankan `npx firebase-tools login --no-localhost`, `npx firebase-tools use ID-PROJECT`, `npx firebase-tools deploy`.

## Catatan
- Jangan membuka Firestore untuk publik. Aturan di `firestore.rules` hanya mengizinkan pengguna yang sudah login.
- Draf yang belum disimpan ke dashboard hanya tersimpan sementara di browser perangkat. Dokumen yang sudah ditekan Simpan ke dashboard tersimpan di Firebase.
