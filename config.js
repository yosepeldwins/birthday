/* ============================================================
   FILE KONFIGURASI UTAMA
   Edit teks, nama, surat, pertanyaan kuis, dan detail hadiah
   di file ini saja. Simpan lalu refresh browser untuk melihat
   perubahannya.
   ============================================================ */

const CONFIG = {
  // ---- Identitas ----
  name: "Sayang",              // Nama panggilan pasanganmu
  from: "Eldwin",              // Tanda tangan di akhir surat & kartu hadiah
  birthdayDate: "",            // Opsional, mis. "12 Desember 2026" (kosongkan jika tidak perlu)

  // File musik latar (taruh di folder assets/). Kosongkan ("") jika tidak memakai musik.
  music: "assets/music.mp3",

  // ---- 1. Layar Pembuka Ulang Tahun ----
  heroTitle: "Selamat ulang tahun, {name}",
  heroSubtitle:
    "Hari ini khusus buat kamu. Aku sudah siapkan surat kecil untuk membuka ulang tahunmu.",
  heroButton: "Mulai",

  // ---- 2. Prolog / Kalimat Sastra ----
  // Kosongkan ("") jika ingin langsung menuju amplop surat.
  quoteText:
    "Berbahagialah atas satu lagi episode kehidupan yang berhasil kau lewati. Sebab usia adalah kronik perjalanan, waktu adalah penulisnya, dan dirimu adalah tokoh yang terus berjuang menyelesaikan setiap babaknya. Semoga takdir berkenan menorehkan lebih banyak kisah baik pada halaman-halaman yang belum terbaca.",
  quoteButton: "Buka surat",

  // ---- 3. Surat Ucapan ----
  envelopeLabel: "Untuk {name}",
  envelopeButton: "Ketuk segel untuk membuka",
  // Pisahkan paragraf dengan satu baris kosong. {name} otomatis diganti dengan nama panggilan.
  letter: `Untuk {name},

Selamat ulang tahun ya. Semoga kamu selalu sehat, hatimu tenang, dan apa pun yang lagi kamu kejar pelan-pelan kesampaian.

Terima kasih ya sudah jadi orang yang selalu bikin aku merasa tenang setiap di dekatmu. Hal-hal biasa pun rasanya jadi beda kalau dijalanin bareng kamu.

Aku nggak mau janji yang muluk-muluk. Yang pasti, aku mau tetap ada di sebelahmu, ikut nemenin dan ngerayain setiap momenmu ke depan, dari yang sederhana sampai yang besar.

Sekarang tiup lilinnya dulu, terus buat satu permintaan ya.`,

  // ---- 4. Momen Tiup Lilin ----
  cakeTitle: "Buat satu permintaan dulu",
  cakePrompt: "Pejamkan mata sebentar, lalu ketuk api lilinnya.",
  cakeAfterTitle: "Semoga permintaanmu terkabul ya.",
  cakeAfterNote:
    "Masih ada satu bagian lagi. Jawab 6 pertanyaan singkat ini dulu ya.",
  cakeNextButton: "Mulai jawab",

  // ---- 5. Kuis Penentu Hadiah (6 Kategori) ----
  // Kategori yang tersedia: "baju", "sepatu", "heels", "tas", "makeup", "parfum".
  // Setiap jawaban memberi bobot angka pada satu atau lebih kategori.
  // Kategori dengan total skor tertinggi menjadi hasil hadiah.
  // Jika ada skor seri, pilihan pada Pertanyaan 1 dipakai sebagai penentu utama.
  giftQuiz: {
    title: "Enam pertanyaan singkat",
    intro:
      "Pilih saja yang paling dekat sama kamu sekarang, nggak ada jawaban benar atau salah.",
    questions: [
      {
        q: "Kalau hari ini kamu lagi pengen beli satu barang baru, mana yang paling kepikiran?",
        options: [
          { text: "Baju atau dress baru", weights: { baju: 2 } },
          { text: "Sepatu santai yang empuk", weights: { sepatu: 2 } },
          { text: "Flat shoes atau high heels", weights: { heels: 2 } },
          { text: "Sling bag atau hand bag", weights: { tas: 2 } },
          { text: "Makeup baru atau restock", weights: { makeup: 2 } },
          { text: "Parfum dengan wangi baru", weights: { parfum: 2 } }
        ]
      },
      {
        q: "Barang baru biasanya paling seru kalau dipakai pas momen apa?",
        options: [
          { text: "Dinner atau kencan spesial", weights: { baju: 2, heels: 1 } },
          { text: "Jalan santai atau liburan", weights: { sepatu: 2, tas: 1 } },
          { text: "Kondangan atau acara rapi", weights: { heels: 2, baju: 1 } },
          { text: "Aktivitas harian dari pagi sampai sore", weights: { tas: 2, sepatu: 1 } },
          { text: "Sesi siap-siap sebelum ketemu orang", weights: { makeup: 2, parfum: 1 } },
          { text: "Hangout malam atau nongkrong di kafe", weights: { parfum: 2, makeup: 1 } }
        ]
      },
      {
        q: "Pas lagi jalan di mal, bagian mana yang paling sering bikin kamu mampir?",
        options: [
          { text: "Toko baju dan dress", weights: { baju: 2 } },
          { text: "Rak sneakers dan sepatu kasual", weights: { sepatu: 2 } },
          { text: "Display flat shoes dan heels", weights: { heels: 2 } },
          { text: "Etalase sling bag dan hand bag", weights: { tas: 2 } },
          { text: "Counter lip product dan makeup", weights: { makeup: 2 } },
          { text: "Counter parfum buat cium-cium wangi", weights: { parfum: 2 } }
        ]
      },
      {
        q: "Kalau lagi buru-buru tapi tetap mau kelihatan rapi, andalanmu yang mana?",
        options: [
          { text: "Langsung pakai dress atau atasan andalan", weights: { baju: 2 } },
          { text: "Pakai sepatu santai yang masuk ke semua outfit", weights: { sepatu: 2 } },
          { text: "Pakai flat shoes atau heels biar langsung manis", weights: { heels: 2 } },
          { text: "Bawa tas andalan biar kelihatan niat", weights: { tas: 2 } },
          { text: "Touch up bibir dan pipi biar wajah segar", weights: { makeup: 2 } },
          { text: "Semprot parfum andalan sebelum keluar pintu", weights: { parfum: 2 } }
        ]
      },
      {
        q: "Di keranjang belanja atau wishlist kamu belakangan ini, yang paling sering kamu simpan apa?",
        options: [
          { text: "Model baju atau dress incaran", weights: { baju: 2 } },
          { text: "Sepatu baru buat ganti yang lama", weights: { sepatu: 2 } },
          { text: "Flat shoes empuk atau heels cantik", weights: { heels: 2 } },
          { text: "Sling bag simpel atau hand bag baru", weights: { tas: 2 } },
          { text: "Shade makeup baru yang lagi ramai", weights: { makeup: 2 } },
          { text: "Parfum yang wanginya lembut dan tahan lama", weights: { parfum: 2 } }
        ]
      },
      {
        q: "Menurutmu, bagian mana yang paling cepat bikin mood kamu naik pas lagi keluar?",
        options: [
          { text: "Pakai baju yang potongannya pas banget di badan", weights: { baju: 2 } },
          { text: "Kaki tetap nyaman walau jalan jauh seharian", weights: { sepatu: 2 } },
          { text: "Pakai alas kaki yang bikin tampilan makin manis", weights: { heels: 2 } },
          { text: "Bawa tas yang rapi dan muat semua barang penting", weights: { tas: 2 } },
          { text: "Riasan wajah kelihatan fresh dan natural", weights: { makeup: 2 } },
          { text: "Wangi badan lembut setiap kali gerak", weights: { parfum: 2 } }
        ]
      }
    ],

    // Detail kartu hadiah untuk masing-masing dari 6 kategori.
    results: {
      baju: {
        title: "Baju / Dress Baru",
        desc: "Satu baju atau dress pilihanmu sendiri. Nanti kita cari bareng sampai ketemu model dan warna yang paling cocok di kamu."
      },
      sepatu: {
        title: "Sepatu Baru",
        desc: "Sepasang sepatu baru yang nyaman buat nemenin langkahmu sehari-hari dan jalan santai kita berikutnya."
      },
      heels: {
        title: "Flat Shoes / High Heels",
        desc: "Sepasang flat shoes empuk atau high heels incaranmu. Kamu yang pilih modelnya, aku yang beresin."
      },
      tas: {
        title: "Sling Bag / Hand Bag",
        desc: "Satu sling bag atau hand bag baru yang pas sama gayamu. Bebas pilih bentuk dan warna yang paling kamu suka."
      },
      makeup: {
        title: "Makeup Incaranmu",
        desc: "Produk atau set makeup yang sudah lama kamu incar. Kamu tentukan sendiri merek dan shade-nya ya."
      },
      parfum: {
        title: "Parfum Baru",
        desc: "Satu botol parfum dengan wangi pilihanmu sendiri, biar tiap dipakai langsung keingat ulang tahunmu kali ini."
      }
    },

    claimNote: "Screenshot kartu ini lalu kirim ke aku ya, nanti kita langsung cari bareng.",
    maxRetakes: 3,
    retakeInfoText:
      "Aku tahu kamu suka bingung milih, jadi aku kasih jatah ulang 3 kali aja ya (sisa {sisa}x).",
    retakeExhaustedText:
      "Sudah 3 kali ulang, fix ini jodoh hadiahmu. Tinggal screenshot lalu kirim ke aku ya.",
    claimText: "Kirim hasil ke WhatsApp",
    // Isi nomor WhatsApp format internasional tanpa tanda +, mis. "6281234567890".
    // Biarkan kosong ("") jika cukup lewat screenshot saja.
    whatsapp: ""
  }
};
