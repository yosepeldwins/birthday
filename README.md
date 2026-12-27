# Website Ulang Tahun

Website ulang tahun statis (HTML, CSS, dan JavaScript tanpa proses build) yang nyaman dibuka dari HP maupun laptop.

Alur halaman: Sambutan ulang tahun -> Buka segel amplop & surat ucapan -> Tiup lilin -> Kuis penentu hadiah (6 kategori) -> Kartu hadiah siap screenshot.

## Cara mengubah isi
Cukup edit [config.js](config.js). Semua pengaturan ada di file tersebut:
- Nama panggilan (`name`), tanda tangan (`from`), dan tanggal ulang tahun (`birthdayDate`).
- Teks pembuka, isi surat, dan teks momen tiup lilin.
- Pertanyaan kuis dan deskripsi 6 kategori hadiah: Baju / Dress, Sepatu, Flat Shoes / High Heels, Sling Bag / Hand Bag, Makeup, dan Parfum.
- Musik latar opsional (`assets/music.mp3`) dan nomor WhatsApp opsional untuk tombol klaim hadiah.

## Preview lokal
Buka `index.html` langsung di browser, atau jalankan server lokal singkat seperti `npx serve` di folder proyek ini.

## Publikasi gratis + QR Code
1. Unggah folder proyek ini ke Netlify Drop (https://app.netlify.com/drop), Vercel, atau GitHub Pages.
2. Buat QR code dari tautan yang dihasilkan lalu uji langsung lewat kamera HP sebelum hari H.
