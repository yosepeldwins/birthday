# Website Ulang Tahun

Website statis (HTML/CSS/JS), tanpa build, dibuka lewat QR code. Alur: password tanggal jadian → tebak-tebakan + scrapbook → surat → tiup lilin → kuis penentu hadiah.

## Cara edit
Semua isi ada di `config.js` (nama, password, pertanyaan, surat, hadiah). Petunjuk tiap bagian ada di komentar file itu.

- Foto/video: taruh di `assets/photos/`, lalu samakan nama file di `config.js`.
- Musik: taruh sebagai `assets/music.mp3`.
- Preview lokal: buka `index.html` di browser (atau `npx serve` di folder ini).

## Online + QR code
1. Deploy gratis: drag folder ini ke https://app.netlify.com/drop (atau pakai Vercel / GitHub Pages).
2. Ganti nama situs jadi personal, mis. `untuk-sayang.netlify.app`.
3. Buat QR code: `npx qrcode -o qr.png "https://untuk-sayang.netlify.app"` atau pakai situs generator QR apa saja.
4. Cetak/kirim QR itu, lalu coba scan sendiri dari HP sebelum hari H.

Catatan: password hanya pengunci ringan di sisi browser, bukan pengaman sungguhan. Jangan taruh data rahasia.
