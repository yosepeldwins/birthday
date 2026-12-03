/* ============================================================
   FILE INI SATU-SATUNYA YANG PERLU KAMU EDIT.
   Ganti teks, foto, pertanyaan, dan hadiah sesuai ceritamu.
   Simpan file, lalu refresh browser untuk melihat hasilnya.
   ============================================================ */

const CONFIG = {
  // ---- Dasar ----
  name: "Sayang",                // nama panggilan dia (muncul di banyak tempat)
  from: "Aku",                   // tanda tangan di akhir surat, mis. "Yosep"
  password: "14022024",          // tanggal jadian, format DDMMYYYY (hanya angka dihitung)
  passwordHint: "Petunjuk: tanggal jadian kita 💕 (contoh: 14022024)",

  // Kunci waktu. Sebelum waktu ini, halaman hanya menampilkan hitung mundur.
  // Isi dengan tanggal ulang tahunnya jam 00:00, format "TAHUN-BULAN-TANGGALTJAM:MENIT:DETIK"
  // Contoh: "2026-11-05T00:00:00". Kosongkan ("") kalau tidak mau memakai fitur ini.
  unlockAt: "",

  // File musik (taruh di folder assets). Kosongkan jika belum ada.
  music: "assets/music.mp3",

  // ---- Teks sambutan ----
  lockTitle: "Ada sesuatu untukmu",
  welcomeText: "Selamat ulang tahun! Sebelum hadiahnya terbuka, kamu harus melewati beberapa tebak-tebakan tentang kita dulu ya 😝",

  // ---- Mini game tebak-tebakan + scrapbook ----
  // Tiap item = 1 halaman scrapbook. Foto baru "tertempel" setelah pertanyaannya terjawab benar.
  // TIPS: buat pertanyaan yang membahas isi fotonya (tempat, kegiatan, atau momen di foto itu),
  //       supaya foto yang muncul terasa nyambung dengan pertanyaannya.
  //   type     : "photo" atau "video"
  //   src      : lokasi file, mis. "assets/photos/1.jpg" (kalau belum ada, tampil kotak placeholder)
  //   question : pertanyaan tebak-tebakan
  //   options  : daftar pilihan jawaban (2 sampai 4 pilihan)
  //   correct  : nomor jawaban benar, dihitung mulai dari 0 (0 = pilihan pertama)
  //   hint     : (opsional) petunjuk yang muncul setelah dia salah menjawab
  //   wrong    : (opsional) balasan lucu kalau salah
  //   caption  : tulisan tangan di bawah foto setelah terbuka
  //   story    : cerita kecil yang muncul setelah menjawab benar
  memories: [
    {
      type: "photo",
      src: "assets/dummy/1.svg",
      question: "Di foto kencan pertama kita ini, kita lagi makan apa?",
      options: ["Bakso", "Nasi goreng", "Pizza", "Es krim doang"],
      correct: 0,
      hint: "Kuahnya hangat 🍜",
      wrong: "Hmm, kayaknya kamu lupa nih. Coba lagi 😆",
      caption: "Kencan pertama 🍜",
      story: "Hari itu aku pura-pura santai, padahal jantungku lari maraton."
    },
    {
      type: "photo",
      src: "assets/dummy/2.svg",
      question: "Pertama kali kita nonton bioskop bareng, film genre apa yang kita pilih?",
      options: ["Horor", "Komedi", "Romantis", "Aksi"],
      correct: 1,
      hint: "Kita ketawa terus sepanjang film 😂",
      wrong: "Bukan itu. Masa lupa sih 🍿",
      caption: "Nonton bareng 🎬",
      story: "Popcornnya habis duluan sebelum filmnya mulai. Kamu yang paling banyak makan."
    },
    {
      type: "photo",
      src: "assets/dummy/3.svg",
      question: "Waktu kita lihat matahari terbenam bareng, siapa yang paling heboh minta difoto?",
      options: ["Kamu", "Aku", "Dua-duanya"],
      correct: 0,
      wrong: "Jujur aja, jangan bohong 😝",
      caption: "Sunset berdua 🌅",
      story: "Fotonya puluhan, tapi yang kepakai cuma satu. Ini dia."
    },
    {
      type: "photo",
      src: "assets/dummy/4.svg",
      question: "Di foto hari jadian kita ini, sudah hampir berapa lama kita bersama?",
      options: ["Hampir 1 tahun", "Hampir 2 tahun", "Hampir 3 tahun", "Lupa, kapan ya?"],
      correct: 1,
      wrong: "Awas ya, jangan sampai lupa 😤",
      caption: "Hari jadian kita 💕",
      story: "Rasanya masih seperti baru kemarin, tapi aku senang sudah sejauh ini sama kamu."
    },
    {
      type: "photo",
      src: "assets/dummy/5.svg",
      question: "Di selfie random kita ini, ekspresi siapa yang paling aneh?",
      options: ["Kamu", "Aku", "Dua-duanya", "Filternya yang error"],
      correct: 2,
      wrong: "Lihat lagi mukanya, dua-duanya aneh 🤪",
      caption: "Selfie paling random 🤪",
      story: "Foto jelek yang justru jadi favoritku. Kamu tetap yang paling lucu."
    }
  ],

  // ---- Surat ----
  // Pisahkan paragraf dengan baris kosong. {name} akan diganti dengan nama panggilannya.
  letter:
`Untuk {name},

Selamat ulang tahun, ya. Terima kasih sudah mau repot menjawab semua tebakan tadi, dan terima kasih sudah ada di hidupku.

Kamu bikin hari-hari biasa jadi lucu. Kamu sabar sama aku yang sering salah tingkah. Aku tidak janji bisa jadi sempurna, tapi aku janji terus berusaha jadi orang yang pantas kamu banggakan.

Semoga tahun ini kamu sehat, bahagia, dan semua yang kamu inginkan pelan-pelan datang. Aku mau ada di sebelahmu waktu itu terjadi.

Sekarang tiup lilinnya dan buat satu permintaan ya.`,

  // ---- Kuis penentu hadiah ----
  // Tiap jawaban menambah 1 poin ke satu "cat" (kategori hadiah). Kategori dengan poin terbanyak menang.
  // Kalau seri, hadiahnya dipilih acak di antara kategori yang seri.
  // Pastikan setiap "cat" di pertanyaan ada namanya di results.
  giftQuiz: {
    intro: "Satu kuis terakhir ya, jawab sesuai kata hatimu 💕",
    questions: [
      {
        q: "Sebelum keluar rumah, hal pertama yang kamu cek?",
        options: [
          { text: "Outfit-nya sudah pas belum", cat: "baju" },
          { text: "Sepatunya cocok nggak", cat: "sepatu" },
          { text: "Wajah dan lipstik sudah rapi", cat: "makeup" },
          { text: "Semprot parfum dulu", cat: "parfum" },
          { text: "Isi tas sudah lengkap", cat: "tas" }
        ]
      },
      {
        q: "Kalau jalan ke mal, kamu paling lama berhenti di mana?",
        options: [
          { text: "Toko baju", cat: "baju" },
          { text: "Toko sepatu", cat: "sepatu" },
          { text: "Counter kosmetik", cat: "makeup" },
          { text: "Counter parfum", cat: "parfum" },
          { text: "Toko tas", cat: "tas" }
        ]
      },
      {
        q: "Kamu ingin orang ingat kamu dari...",
        options: [
          { text: "Gaya pakaianmu", cat: "baju" },
          { text: "Langkahmu yang percaya diri", cat: "sepatu" },
          { text: "Wajahmu yang selalu cerah", cat: "makeup" },
          { text: "Wangi yang tertinggal", cat: "parfum" },
          { text: "Penampilanmu yang selalu rapi", cat: "tas" }
        ]
      },
      {
        q: "Diskon besar-besaran, kamu paling sulit menolak...",
        options: [
          { text: "Dress atau atasan lucu", cat: "baju" },
          { text: "Sneakers atau flatshoes", cat: "sepatu" },
          { text: "Lipstik dan skincare", cat: "makeup" },
          { text: "Parfum edisi terbatas", cat: "parfum" },
          { text: "Tas yang imut", cat: "tas" }
        ]
      },
      {
        q: "Pilih satu emoji yang paling kamu banget:",
        options: [
          { text: "👗", cat: "baju" },
          { text: "👟", cat: "sepatu" },
          { text: "💄", cat: "makeup" },
          { text: "🌸", cat: "parfum" },
          { text: "👜", cat: "tas" }
        ]
      }
    ],
    // Ganti deskripsi di bawah sesuai yang mau kamu berikan (merek, nominal, atau cara memilihnya).
    results: {
      baju: {
        emoji: "👗",
        title: "Baju Impian",
        desc: "Satu baju pilihanmu sendiri. Nanti kita belanja bareng dan kamu yang tentukan modelnya."
      },
      sepatu: {
        emoji: "👟",
        title: "Sepatu / Flatshoes Baru",
        desc: "Sepasang sepatu atau flatshoes yang kamu suka. Kamu yang pilih modelnya, aku yang bayar."
      },
      makeup: {
        emoji: "💄",
        title: "Paket Makeup",
        desc: "Satu set makeup favoritmu. Pilih sendiri produk dan mereknya ya."
      },
      parfum: {
        emoji: "🌸",
        title: "Parfum Spesial",
        desc: "Satu parfum dengan wangi pilihanmu. Biar wanginya selalu mengingatkanmu padaku."
      },
      tas: {
        emoji: "👜",
        title: "Tas Cantik",
        desc: "Satu tas yang kamu taksir. Kita cari bareng sampai ketemu yang paling cocok."
      }
    },
    claimText: "Klaim hadiahku 🎁",
    // Nomor WhatsApp-mu, format internasional tanpa +, mis. "6281234567890".
    // Kosongkan kalau mau dia cukup screenshot hasilnya.
    whatsapp: ""
  }
};
