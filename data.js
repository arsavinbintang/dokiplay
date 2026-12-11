/*
 * DATA DEMO DOKI PLAY
 * Sumber: highlight Instagram, bio, dan link booking dari klien.
 * Harga dan daftar game dari highlight, perlu dikonfirmasi pemilik sebelum tayang.
 * Ganti nilai di file ini untuk memperbarui website.
 */
window.DOKI = {

  store: {
    name: "Doki Play",
    tagline: "Premium Gaming Cafe di Semarang",
    logo: "images/logo.png",
    address: "Jl. Pekunden No. 11B, Semarang",
    addressNote: "Sebelah Alfamart dan belakang Hotel Tentrem. Parkir motor dan mobil gratis.",
    hours: "Setiap hari, 10.00 – 24.00 WIB",
    mapQuery: "Doki Play Jl. Pekunden 11B Semarang",
    wa: "6287878286457",
    waDisplay: "0878-7828-6457",
    email: "dokiplay@icloud.com",
    instagram: "https://www.instagram.com/dokiplay.id/",
    instagramHandle: "@dokiplay.id",
    tiktok: "https://www.tiktok.com/@dokiplay.id",
    youtube: "https://www.youtube.com/@Dokiplaysemarang/videos",
    linktree: "https://linktr.ee/dokiplayers",
    faqUrl: "https://tr.ee/cuPUJM05_0",
    bookingUrl: "https://widget.zenwel.com/298314748/doki-play?lang=id&lid=12884",
    footerNote: "Harga dan jadwal dapat berubah. Cek ketersediaan lewat booking online atau WhatsApp admin."
  },

  // Rating Google dari profil Doki Play
  rating: {
    value: "4,8",
    count: "225",
    url: "https://www.google.com/search?q=Doki+Play+Semarang"
  },

  theme: {
    primary: "#7c3aed",   // ungu
    accent: "#38bdf8",    // biru neon
    pink: "#f472b6",      // pink neon
    yellow: "#facc15"     // kuning promo
  },

  seo: {
    title: "Doki Play Semarang | Rental PS4, PS5 & Switch, Booking Online",
    description: "Doki Play, premium gaming cafe di Semarang. Ruangan PS4 Pro, PS5, dan Switch. Cari game, lihat ruangan yang tersedia, dan booking online."
  },

  hero: {
    eyebrow: "Premium Gaming Cafe · Semarang",
    title: "Main game favoritmu, di ruangan yang sudah siap.",
    lead: "PS4 Pro, PS5, dan Nintendo Switch dalam tujuh ruangan. Cari game yang ingin kamu mainkan, lihat di ruangan mana tersedia, lalu booking dalam beberapa klik.",
    primaryCta: "Booking online",
    secondaryCta: "Cari game"
  },

  stats: [
    { text: "4,8 ★", label: "Rating Google" },
    { text: "225", label: "Ulasan Google" },
    { text: "10–24", label: "Buka setiap hari" },
    { text: "10", label: "Pilihan ruangan" }
  ],

  // Promo ditampilkan sebagai kartu di strip promo
  promos: [
    {
      title: "GTA VI sudah bisa dimainkan",
      desc: "Tersedia di Station 9–10, VIP 1–3, dan VVIP. Cek daftar game untuk tahu ruangan mana yang punya.",
      tag: "Game baru",
      image: "images/promo-gta.webp"
    },
    {
      title: "Doki Point, cashback setiap belanja",
      desc: "Setiap pembelian Rp5.000 untuk paket, makanan, atau minuman mendapat 1 Doki Point. 1 Doki Point bernilai Rp1.000 untuk potongan paket.",
      tag: "Member",
      image: ""
    },
    {
      title: "Multiplayer online dengan PS Plus",
      desc: "Main online di ruangan VIP dan VVIP. Keterangan PS Plus tertulis di daftar game tiap ruangan.",
      tag: "Online",
      image: ""
    }
  ],

  // ---------- RUANGAN ----------
  // harga: { 1: jam 1, 3: jam 3, 5: jam 5 } dalam rupiah
  // lists: daftar game per kategori. Judul kategori dipakai sebagai filter pencarian.
  rooms: [
    {
      id: "s1-7", nama: "Station 1–7", konsol: "PS4 Pro", zona: "Offline",
      fasilitas: ["TV 50 inci", "Sofa 2 orang", "AC dan air purifier"],
      harga: { 1: 10000, 3: 27000, 5: 40000 },
      lists: "A"
    },
    {
      id: "s8", nama: "Station 8", konsol: "PS4 Pro", zona: "Online · PS Plus",
      fasilitas: ["TV 50 inci", "Sofa 2 orang", "AC dan air purifier"],
      harga: { 1: 12000, 3: 33000, 5: 50000 },
      lists: "B"
    },
    {
      id: "s9", nama: "Station 9", konsol: "PS5", zona: "Online · PS Plus",
      fasilitas: ["TV 50 inci", "Sofa 2 orang", "AC dan air purifier"],
      harga: { 1: 15000, 3: 40000, 5: 60000 },
      lists: "C"
    },
    {
      id: "s10", nama: "Station 10", konsol: "PS5", zona: "Online · PS Plus",
      fasilitas: ["TV 50 inci", "Sofa 2 orang", "AC dan air purifier"],
      harga: { 1: 15000, 3: 40000, 5: 60000 },
      lists: "D"
    },
    {
      id: "vip1", nama: "VIP 1", konsol: "PS5", zona: "VIP · Netflix & Apple TV",
      fasilitas: ["TV 55 inci", "Sofa lebar 4–6 orang", "AC dan air purifier", "Netflix & Apple TV"],
      harga: { 1: 25000, 3: 70000, 5: 100000 },
      lists: "E"
    },
    {
      id: "vip2", nama: "VIP 2", konsol: "PS5", zona: "VIP · Non-smoking",
      fasilitas: ["TV 55 inci", "Sofa lebar 4–6 orang", "AC dan air purifier", "Netflix & Apple TV", "Ruangan non-smoking"],
      harga: { 1: 25000, 3: 70000, 5: 100000 },
      lists: "D"
    },
    {
      id: "vip3", nama: "VIP 3", konsol: "PS5", zona: "VIP · Netflix & Apple TV",
      fasilitas: ["TV 55 inci", "Sofa lebar 4–6 orang", "AC dan air purifier", "Netflix & Apple TV"],
      harga: { 1: 25000, 3: 70000, 5: 100000 },
      lists: "C"
    },
    {
      id: "vip4-5", nama: "VIP 4–5", konsol: "PS4 Pro", zona: "VIP · Offline",
      fasilitas: ["TV 55 inci", "Sofa lebar 4–6 orang", "AC dan air purifier"],
      harga: { 1: 20000, 3: 55000, 5: 90000 },
      lists: "A"
    },
    {
      id: "vip6-7", nama: "VIP 6–7", konsol: "Nintendo Switch", zona: "VIP · Switch",
      fasilitas: ["TV 55 inci", "Sofa lebar 4–6 orang", "AC dan air purifier"],
      harga: { 1: 20000, 3: 55000, 5: 90000 },
      lists: "SWITCH"
    },
    {
      id: "vvip", nama: "VVIP", konsol: "PS5 + Switch", zona: "VVIP · Surround 5.1",
      fasilitas: ["TV 55 inci", "Soundbar surround 5.1", "Ruangan lebih luas", "Netflix & Apple TV", "AC dan air purifier"],
      harga: { 1: 30000, 3: 80000, 5: 120000 },
      lists: "VVIP"
    }
  ],

  // ---------- DAFTAR GAME (sumber: highlight Instagram) ----------
  gameLists: {
    A: {
      "Single Player": ["A Way Out", "Assassin's Creed Mirage", "Elden Ring: Shadow of the Erdtree", "Ghost of Tsushima Director's Cut", "God of War Ragnarök", "Hogwarts Legacy Deluxe Edition", "Hollow Knight: Silksong", "Horizon Forbidden West", "Horizon Zero Dawn", "Little Nightmares III", "Need for Speed Heat", "Red Dead Redemption II", "Resident Evil 4 Remake", "Sonic Frontiers", "Spider-Man: Miles Morales", "Stray", "The Last of Us Part II"],
      "Multiplayer": ["NBA 2K26", "Crash Team Racing Nitro-Fueled", "Demon Slayer: The Hinokami Chronicles 2", "F1 24", "FC 27", "It Takes Two", "MotoGP 25", "Moving Out 2", "Naruto Shippuden: Ultimate Ninja Storm Connections", "Overcooked! 2 Gourmet Edition", "Overcooked! All You Can Eat", "PES 2027 Summer Edition", "Sackboy: A Big Adventure", "Street Fighter 6", "Tekken 7", "Tiebreak", "Tools Up! Ultimate Edition", "Unravel Two", "UFC 4"]
    },
    B: {
      "Single Player": ["Assassin's Creed Mirage", "Genshin Impact", "Ghost of Tsushima Director's Cut", "GTA V", "Need for Speed: Hot Pursuit Remastered", "Resident Evil 4 Remake", "Roblox", "Spider-Man", "The First Descendants", "The Sims 4", "War Thunder"],
      "Multiplayer": ["Call of Duty: Modern Warfare III", "Crash Team Racing Nitro-Fueled", "eFootball 2026", "Fall Guys", "FC 25", "MXGP3", "Naruto Boruto: Ultimate Ninja Storm Connections", "Overcooked! 2 Gourmet Edition", "Rocket League", "Stumble Guys", "Tekken 7"]
    },
    C: {
      "Single Player": ["Assassin's Creed Shadows", "GTA VI", "Harry Potter: Quidditch Champions", "Hogwarts Legacy Deluxe Edition", "One Piece Odyssey", "Resident Evil Requiem", "Spider-Man"],
      "Multiplayer": ["Captain Tsubasa: Rise of New Champions", "Crash Team Racing Nitro-Fueled", "eFootball 2025", "F1 2025", "Fall Guys", "FC 27", "Gang Beasts", "Hot Wheels Unleashed 2: Turbocharged", "It Takes Two", "Mortal Kombat 1 Definitive Edition", "Rocket League", "Stumble Guys", "Tekken 8 (All Character Season 1 & 2)", "UFC 5", "Upin & Ipin Universe"]
    },
    D: {
      "Single Player": ["Astro Bot", "Assassin's Creed Mirage", "Black Myth: Wukong", "GTA VI", "Ghost of Yōtei", "Need for Speed Unbound", "Red Dead Redemption II", "Resident Evil Requiem", "Roblox", "Spider-Man"],
      "Multiplayer": ["Crash Team Racing Nitro-Fueled", "Crash Team Rumble", "eFootball 2025", "FC 27", "Hot Wheels Unleashed 2: Turbocharged", "It Takes Two", "NBA 2K27", "Overcooked! 2 Gourmet Edition", "Split Fiction", "Stumble Guys", "Tekken 8 (All Character Season 1 & 2)", "UFC 5"]
    },
    E: {
      "Single Player": ["Astro Bot", "Black Myth: Wukong", "Civilization VI", "GTA VI", "Resident Evil Requiem", "Skate.", "Spider-Man 2"],
      "Multiplayer": ["Call of Duty: Modern Warfare III", "Crash Team Racing Nitro-Fueled", "Dragon Ball Xenoverse 2", "eFootball 2025", "F1 25", "FC 27", "Hot Wheels Unleashed 2: Turbocharged", "It Takes Two", "MotoGP 25", "Naruto Boruto: Ultimate Ninja Storm Connections", "NBA 2K25", "Overcooked! 2 Gourmet Edition", "PES 2021 Season Update", "Split Fiction", "Tekken 8 (All Character Season 1 & 2)", "UFC 5", "Upin & Ipin Universe"]
    },
    SWITCH: {
      "Party Games": ["Super Mario Party Jamboree", "Super Mario Party", "Mario Kart 8 Deluxe", "Mario Tennis Aces", "Luigi's Mansion 3", "Super Smash Bros. Ultimate", "Super Mario Bros. Wonder", "WarioWare: Move It!", "Overcooked! 2", "Nintendo Switch Sports", "ARMS", "Monopoly", "Just Dance 2022", "Animal Crossing: New Horizons"],
      "2 Players": ["Hyrule Warriors: Age of Calamity", "Kirby and the Forgotten Land", "1-2-Switch", "Pokémon: Let's Go, Eevee!", "Pokémon: Let's Go, Pikachu!", "Sonic Mania", "Super Mario 3D All-Stars", "Super Mario Odyssey", "Super Mario RPG", "Untitled Goose Game"],
      "Single Player": ["Fire Emblem: Three Houses", "Hades", "Hollow Knight", "Xenoblade Chronicles: Definitive Edition", "Octopath Traveler", "Octopath Traveler II", "Monster Hunter Rise", "Pokémon Brilliant Diamond", "Pokémon Legends: Arceus", "Splatoon 3", "Stardew Valley", "The Legend of Zelda: Breath of the Wild", "The Legend of Zelda: Link's Awakening", "The Legend of Zelda: Skyward Sword HD"]
    }
  },

  // Cover game (opsional). Isi dengan path gambar bila sudah ada izin, misalnya "images/games/gta-v.webp".
  // Kosongkan untuk memakai kartu warna dari CSS.
  covers: {},

  // Ruangan VVIP punya PS5 dan Switch sekaligus
  roomExtraLists: {
    vvip: "SWITCH"
  },

  // ---------- MENU ----------
  menu: {
    makanan: [
      { nama: "Indomie kuah, goreng, rendang, atau bangladesh", harga: 8000 },
      { nama: "Indomie double", harga: 15000 },
      { nama: "Tambahan telur", harga: 2500 },
      { nama: "Spaghetti carbonara", harga: 10000 },
      { nama: "Spaghetti aglio olio", harga: 10000 },
      { nama: "Spaghetti bolognese", harga: 10000 },
      { nama: "Kentang goreng", harga: 10000 },
      { nama: "Sosis kriuk", harga: 10000 },
      { nama: "Nugget (isi 6)", harga: 10000 },
      { nama: "Tahu seafood", harga: 10000 },
      { nama: "Kentang + nugget (isi 3)", harga: 12000 },
      { nama: "Kentang + sosis kriuk", harga: 12000 },
      { nama: "Mix platter", harga: 15000 }
    ],
    minuman: [
      { nama: "Ice tea / hot tea", harga: 4500 },
      { nama: "Ice tea jumbo", harga: 7000 },
      { nama: "Es kopi susu", harga: 9000 },
      { nama: "Kopi tubruk", harga: 7000 },
      { nama: "Air mineral", harga: 4000 }
    ],
    catatan: "Pesan lewat QR di setiap konsol, lewat WhatsApp admin, atau langsung di kasir. Makanan dan minuman dari luar tidak diperbolehkan."
  },

  // ---------- LAYANAN TAMBAHAN ----------
  layanan: [
    { nama: "Extra stick PS5", harga: "Rp5.000 / jam" },
    { nama: "Extra joycon Switch", harga: "Rp5.000 / jam" },
    { nama: "Ganti jamur analog", harga: "Rp35.000 – 50.000" },
    { nama: "Ganti analog", harga: "Rp60.000 – 75.000" },
    { nama: "Service tombol", harga: "Rp35.000 – 50.000" }
  ],
  layananCatatan: "Garansi service 1 minggu. Minta nota saat service, cetak atau lewat WhatsApp. Tanpa nota, garansi tidak berlaku.",

  // ---------- ULASAN (parafrase dari highlight "Our clients", perlu diganti ulasan asli) ----------
  reviews: [
    { name: "vincent 9a29", meta: "4 bulan lalu", text: "Rental PS yang bersih, nyaman, dan fasilitasnya lengkap. Stik terawat, tombolnya responsif, dan stafnya ramah." },
    { name: "Faiz Ata", meta: "setahun lalu", text: "Konsolnya update dengan game terbaru, stik dalam kondisi bagus, layarnya jernih, dan harganya terjangkau." },
    { name: "Dina Della", meta: "setahun lalu", text: "Bisa pilih VIP atau non-VIP, smoking room atau non-smoking. Harga terjangkau, cocok buat main bareng saudara atau teman." },
    { name: "Soulthan Rae Naufal", meta: "setahun lalu", text: "Ruangan VIP di tengah kota, ber-AC, bersih, dan tidak bau rokok. Gamenya lengkap dan original. Parkir gratis." },
    { name: "Orienta Erza Prasetya", meta: "8 bulan lalu", text: "Salah satu rental PS premium di Semarang, dengan lokasi yang strategis." }
  ],

  // ---------- ATURAN BOOKING ----------
  aturan: [
    "Booking online minimal 1 jam sebelum jam datang.",
    "Pembatalan tidak bisa dikembalikan dalam bentuk uang. Bisa pindah jam atau ruangan, tetapi tidak bisa pindah hari.",
    "Untuk pembayaran di tempat, DP minimal 50% setelah booking online. Kirim bukti transfer ke WhatsApp admin. Jika DP tidak masuk dalam 30 menit, booking dibatalkan.",
    "Datang tepat waktu. Timer mulai saat jam reservasi atau setelah pengunjung sebelumnya selesai."
  ],

  // ---------- FAQ (ditulis ulang) ----------
  faq: [
    { q: "Apa itu Doki Play?", a: "Doki Play adalah premium gaming cafe di Semarang dengan konsol PS4 Pro, PS5, dan Nintendo Switch. Cocok untuk main bersama teman, pasangan, atau keluarga." },
    { q: "Jam berapa buka?", a: "Setiap hari pukul 10.00 sampai 24.00. Walk-in terakhir pukul 23.00." },
    { q: "Ruangan apa saja yang tersedia?", a: "Station 1–7, Station 8, Station 9, Station 10, VIP 1, VIP 2, VIP 3, VIP 4–5, VIP 6–7, dan VVIP. Setiap ruangan punya konsol dan fasilitas yang berbeda. Lihat bagian Ruangan." },
    { q: "Ada ruangan bebas rokok?", a: "Ada. VIP 2 adalah ruangan non-smoking." },
    { q: "Apakah Wi-Fi tersedia?", a: "Ya, Wi-Fi gratis di seluruh area dengan kecepatan sekitar 250 Mbps." },
    { q: "Apakah bisa dipakai untuk kerja?", a: "Bisa. Doki Play dapat dibooking sebagai tempat kerja dengan Wi-Fi, sofa, dan suasana yang tenang." },
    { q: "Apakah parkir gratis?", a: "Gratis untuk motor dan mobil. Jika parkiran penuh, kendaraan bisa diparkir di area Hotel Tentrem." },
    { q: "Bolehkah membawa makanan dari luar?", a: "Tidak. Makanan dan minuman dari luar tidak diperbolehkan, tetapi tersedia menu di tempat." },
    { q: "Apa itu Doki Point?", a: "Setiap pembelian Rp5.000 untuk paket, makanan, atau minuman mendapat 1 Doki Point. 1 Doki Point bernilai Rp1.000 dan bisa ditukarkan untuk paket bermain." },
    { q: "Bagaimana cara booking?", a: "Pilih ruangan, pilih paket (1, 3, atau 5 jam), pilih jam mulai, isi data, lalu bayar. Kalau ada kendala, hubungi admin lewat WhatsApp." },
    { q: "Bisakah mengubah jadwal?", a: "Bisa, dengan menghubungi WhatsApp admin. Yang bisa diubah adalah jam atau ruangan. Hari pemesanan tidak bisa diubah." },
    { q: "Bagaimana cara request game?", a: "Kirim permintaan lewat WhatsApp atau Instagram. Permintaan dipertimbangkan berdasarkan keaktifan member dan jumlah permintaan dari pengunjung." }
  ]
};
