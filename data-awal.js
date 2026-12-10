/* =====================================================================
   DATA AWAL (CONTOH)
   Dipakai sebagai: (a) tampilan bawaan sebelum Cloud terisi,
   (b) isi "Data Contoh" yang bisa diunggah sekali ke Firestore.
   Nama orang, NRA, linimasa, dan berita di bawah adalah CONTOH —
   ganti dengan data resmi melalui Portal Pengurus.
   ===================================================================== */
window.AKSARA_DATA_AWAL = {
  site: {
    identitas: {
      nama: "AKSARA FIP UNM",
      kepanjangan: "Apresiasi Komunitas Seni dan Sastra Fakultas Ilmu Pendidikan Universitas Negeri Makassar",
      tagline: "Tapak Badai Ukir Sejarah di Pangkuan Zaman",
      sambutan: "Selamat datang di rumah kreatif mahasiswa Fakultas Ilmu Pendidikan. Di sini kata ditempa menjadi sastra, laku menjadi teater, bunyi menjadi musik, gerak menjadi tari, dan rupa menjadi karya artistik — berlayar bersama laksana Pinisi menembus badai zaman.",
      kutipan: {
        teks: "Yang ditulis hari ini adalah jejak; zaman yang akan membacanya kelak.",
        sumber: "Catatan Malam Sastra AKSARA"
      },
      alamat: "Sekretariat AKSARA FIP UNM, Kampus FIP UNM Tidung, Jl. Tamalate I, Makassar, Sulawesi Selatan",
      email: "",
      instagram: "",
      telepon: "",
      logoUrl: "",
      prodi: [
        { kode: "PGSD", nama: "Pendidikan Guru Sekolah Dasar" },
        { kode: "BK", nama: "Bimbingan dan Konseling" },
        { kode: "TP", nama: "Teknologi Pendidikan" },
        { kode: "PAUD", nama: "Pendidikan Guru PAUD" },
        { kode: "PKh", nama: "Pendidikan Khusus" },
        { kode: "AP", nama: "Administrasi Pendidikan" }
      ]
    },

    tema: {
      latar: "#FBF8F3",
      teks: "#141312",
      oranye: "#EA580C",
      emas: "#D97706",
      hijau: "#15803D",
      skalaFont: 100
    },

    profil: {
      visi: "Menjadi wadah apresiasi seni dan sastra yang unggul, berakar pada kearifan budaya Sulawesi Selatan, serta melahirkan insan pendidik yang kreatif, berkarakter, dan berdaya cipta.",
      misi: [
        "Menumbuhkan minat, bakat, dan apresiasi seni-sastra di kalangan mahasiswa FIP UNM.",
        "Menyelenggarakan pelatihan, pementasan, dan publikasi karya secara berkala.",
        "Menggali, merawat, dan mengembangkan seni tradisi Bugis-Makassar dalam bingkai kekinian.",
        "Membangun jejaring dengan komunitas seni, sekolah, dan lembaga kebudayaan.",
        "Menanamkan nilai kekeluargaan, disiplin, dan tanggung jawab dalam berorganisasi."
      ],
      filosofiLogo: [
        { simbol: "Belah Ketupat", makna: "Keseimbangan empat penjuru — cipta, rasa, karsa, dan karya — yang menjadi pijakan setiap anggota." },
        { simbol: "Garis Tepi Kuning Terang", makna: "Cahaya ilmu dan kemuliaan yang membingkai setiap langkah berkesenian." },
        { simbol: "Latar Oranye", makna: "Semangat, keberanian, dan gairah muda yang terus menyala." },
        { simbol: "Tiga Layar Pinisi", makna: "Warisan bahari Bugis-Makassar: ketangguhan berlayar menembus badai, bergerak bersama menuju satu arah." },
        { simbol: "Latar Hitam Arang", makna: "Kedalaman, keteguhan, dan ruang sunyi tempat karya dilahirkan." },
        { simbol: "Tipografi “AKSARA” Bergelombang", makna: "Ombak lautan sekaligus irama kata — aksara yang terus bergerak mengikuti zaman." },
        { simbol: "Tulisan “FIP UNM” Hijau", makna: "Akar kelembagaan di Fakultas Ilmu Pendidikan UNM; hijau sebagai lambang tumbuh dan harapan." }
      ],
      struktur: [
        { tingkat: 1, jabatan: "Ketua Umum", nama: "Andi Muh. Fadhil" },
        { tingkat: 2, jabatan: "Sekretaris Umum", nama: "Sitti Nurhaliza" },
        { tingkat: 2, jabatan: "Bendahara Umum", nama: "Rezky Amalia Putri" },
        { tingkat: 3, jabatan: "Koordinator Panre Ada", nama: "Nur Aisyah Rahman" },
        { tingkat: 3, jabatan: "Koordinator Panre Gau", nama: "Muh. Ilham Saputra" },
        { tingkat: 3, jabatan: "Koordinator Panre Sa’ra", nama: "Ahmad Fauzan Syam" },
        { tingkat: 3, jabatan: "Koordinator Pasere’", nama: "Andi Tenri Ajeng" },
        { tingkat: 3, jabatan: "Koordinator Pakareso", nama: "Rahmat Hidayat" }
      ],
      sejarah: [
        { tahun: "Masa Rintisan", judul: "Berkumpul dari Panggung Kecil", isi: "Sekelompok mahasiswa FIP yang gemar membaca puisi dan berlatih teater mulai berkumpul rutin di pelataran kampus. (Contoh — sesuaikan dengan sejarah resmi.)" },
        { tahun: "Pengukuhan", judul: "Lahirnya Nama AKSARA", isi: "Komunitas dikukuhkan menjadi lembaga kemahasiswaan dengan nama AKSARA, Apresiasi Komunitas Seni dan Sastra FIP UNM." },
        { tahun: "Pengembangan", judul: "Lima Divisi Berlayar", isi: "Struktur lembaga diperluas menjadi lima divisi bernama bahasa daerah: Panre Ada, Panre Gau, Panre Sa’ra, Pasere’, dan Pakareso." },
        { tahun: "Kini", judul: "Tapak Badai, Ukir Sejarah", isi: "AKSARA terus berkarya melalui pementasan, antologi, dan kolaborasi lintas komunitas, kini dengan arsip digital yang tersinkron untuk seluruh anggota." }
      ]
    },

    divisi: [
      {
        id: "panre-ada", nama: "Panre Ada", bidang: "Divisi Sastra", ikon: "pena", aksen: "oranye",
        makna: "“Panre” berarti sang ahli atau orang pandai; “Ada” berarti kata. Panre Ada adalah ahli kata — penjaga dan penempa bahasa.",
        koordinator: "Nur Aisyah Rahman",
        deskripsi: "Ruang tumbuh para penulis dan pembaca sastra. Panre Ada menggarap puisi, prosa, dan esai, sekaligus menghidupkan tradisi lisan melalui pembacaan dan musikalisasi.",
        fokus: ["Puisi", "Cerpen & Prosa", "Esai", "Pembacaan Sastra", "Antologi"],
        proker: ["Malam Sastra bulanan", "Kelas Menulis Kreatif", "Penerbitan antologi karya anggota", "Lomba Baca Puisi tingkat fakultas"]
      },
      {
        id: "panre-gau", nama: "Panre Gau", bidang: "Divisi Teater", ikon: "topeng", aksen: "arang",
        makna: "“Gau” berarti laku atau perbuatan. Panre Gau adalah ahli laku — mereka yang menghidupkan cerita lewat tubuh dan peran.",
        koordinator: "Muh. Ilham Saputra",
        deskripsi: "Laboratorium seni peran yang mengolah tubuh, vokal, dan rasa. Panre Gau memproduksi pementasan realis, tradisi, hingga eksperimental.",
        fokus: ["Teater Realis", "Teater Tradisi", "Monolog", "Dramatisasi Puisi"],
        proker: ["Pentas Produksi Tahunan", "Latihan olah tubuh & vokal mingguan", "Bedah naskah", "Festival Monolog Mahasiswa"]
      },
      {
        id: "panre-sara", nama: "Panre Sa’ra", bidang: "Divisi Musik", ikon: "musik", aksen: "emas",
        makna: "“Sa’ra” berarti suara atau bunyi. Panre Sa’ra adalah ahli bunyi — perangkai nada yang memberi nyawa pada setiap pertunjukan.",
        koordinator: "Ahmad Fauzan Syam",
        deskripsi: "Mengolah musik tradisi Sulawesi Selatan dan musik modern, serta menjadi penata bunyi bagi pementasan teater, tari, dan musikalisasi puisi.",
        fokus: ["Musik Tradisi (Gendang, Kecapi, Suling)", "Musik Kontemporer", "Musikalisasi Puisi", "Iringan Pentas"],
        proker: ["Kelas instrumen tradisi", "Konser Akustik Sore", "Album musikalisasi puisi", "Kolaborasi iringan lintas divisi"]
      },
      {
        id: "pasere", nama: "Pasere’", bidang: "Divisi Tari", ikon: "kipas", aksen: "hijau",
        makna: "“Sere’” berarti tari; awalan “pa-” menandai pelakunya. Pasere’ adalah para penari — penjaga gerak dan keanggunan budaya.",
        koordinator: "Andi Tenri Ajeng",
        deskripsi: "Melestarikan tari tradisi Sulawesi Selatan dan mengembangkan tari kreasi serta koreografi kontemporer yang berpijak pada akar budaya.",
        fokus: ["Tari Tradisi Sulawesi Selatan", "Tari Kreasi", "Koreografi Kontemporer", "Tari Penyambutan"],
        proker: ["Latihan rutin tari tradisi", "Lokakarya koreografi", "Pentas Tari Akhir Semester", "Pengisi acara penyambutan fakultas"]
      },
      {
        id: "pakareso", nama: "Pakareso", bidang: "Divisi Artistik", ikon: "kuas", aksen: "oranye",
        makna: "“Kareso” berarti kerja atau usaha. Pakareso adalah para pekerja karya — tangan-tangan di balik layar yang mewujudkan panggung.",
        koordinator: "Rahmat Hidayat",
        deskripsi: "Menangani tata artistik dan visual: panggung, cahaya, kostum, rias, desain publikasi, hingga dokumentasi setiap kegiatan lembaga.",
        fokus: ["Tata Panggung & Cahaya", "Kostum & Rias", "Desain Grafis", "Fotografi & Dokumentasi"],
        proker: ["Kelas tata artistik", "Pameran seni rupa & foto", "Manajemen publikasi media sosial", "Arsip dokumentasi lembaga"]
      }
    ]
  },

  anggota: [
    { id: "a01", nra: "AKS.2022.001", nama: "Andi Muh. Fadhil", prodi: "PGSD", angkatan: "2022", divisi: "panre-gau", jabatan: "Ketua Umum", status: "Pengurus" },
    { id: "a02", nra: "AKS.2022.004", nama: "Sitti Nurhaliza", prodi: "BK", angkatan: "2022", divisi: "panre-ada", jabatan: "Sekretaris Umum", status: "Pengurus" },
    { id: "a03", nra: "AKS.2022.007", nama: "Rezky Amalia Putri", prodi: "AP", angkatan: "2022", divisi: "pasere", jabatan: "Bendahara Umum", status: "Pengurus" },
    { id: "a04", nra: "AKS.2022.011", nama: "Nur Aisyah Rahman", prodi: "PGSD", angkatan: "2022", divisi: "panre-ada", jabatan: "Koordinator", status: "Pengurus" },
    { id: "a05", nra: "AKS.2022.015", nama: "Muh. Ilham Saputra", prodi: "TP", angkatan: "2022", divisi: "panre-gau", jabatan: "Koordinator", status: "Pengurus" },
    { id: "a06", nra: "AKS.2022.019", nama: "Ahmad Fauzan Syam", prodi: "PKh", angkatan: "2022", divisi: "panre-sara", jabatan: "Koordinator", status: "Pengurus" },
    { id: "a07", nra: "AKS.2023.002", nama: "Andi Tenri Ajeng", prodi: "PAUD", angkatan: "2023", divisi: "pasere", jabatan: "Koordinator", status: "Pengurus" },
    { id: "a08", nra: "AKS.2023.006", nama: "Rahmat Hidayat", prodi: "TP", angkatan: "2023", divisi: "pakareso", jabatan: "Koordinator", status: "Pengurus" },
    { id: "a09", nra: "AKS.2023.013", nama: "Fitriani Basri", prodi: "PGSD", angkatan: "2023", divisi: "panre-ada", jabatan: "Anggota", status: "Aktif" },
    { id: "a10", nra: "AKS.2023.017", nama: "Muh. Arya Pratama", prodi: "BK", angkatan: "2023", divisi: "panre-gau", jabatan: "Anggota", status: "Aktif" },
    { id: "a11", nra: "AKS.2024.003", nama: "Nurul Mutmainnah", prodi: "PAUD", angkatan: "2024", divisi: "pasere", jabatan: "Anggota", status: "Aktif" },
    { id: "a12", nra: "AKS.2024.008", nama: "Dirga Saputra Lewa", prodi: "AP", angkatan: "2024", divisi: "panre-sara", jabatan: "Anggota", status: "Aktif" },
    { id: "a13", nra: "AKS.2024.012", nama: "Indah Permatasari", prodi: "PKh", angkatan: "2024", divisi: "pakareso", jabatan: "Anggota", status: "Aktif" },
    { id: "a14", nra: "AKS.2025.001", nama: "Wahyudi Rasyid", prodi: "PGSD", angkatan: "2025", divisi: "panre-ada", jabatan: "Anggota", status: "Aktif" },
    { id: "a15", nra: "AKS.2025.009", nama: "Ayu Lestari Daeng", prodi: "TP", angkatan: "2025", divisi: "pakareso", jabatan: "Anggota", status: "Aktif" },
    { id: "a16", nra: "AKS.2020.014", nama: "Syahrul Gunawan", prodi: "BK", angkatan: "2020", divisi: "panre-sara", jabatan: "Anggota", status: "Alumni" }
  ],

  publikasi: [
    {
      id: "p01", kategori: "Agenda", judul: "Malam Apresiasi Sastra Akhir Tahun", penulis: "Panre Ada", tanggal: "2026-12-19",
      lokasi: "Pelataran FIP UNM Tidung", waktu: "19.30 WITA – selesai", divisi: "panre-ada", gambar: "",
      ringkasan: "Pembacaan puisi, musikalisasi, dan monolog penutup tahun bersama seluruh divisi.",
      isi: "AKSARA FIP UNM mengundang seluruh mahasiswa dan pencinta sastra untuk hadir di Malam Apresiasi Sastra Akhir Tahun.\n\nAcara diisi pembacaan puisi anggota, musikalisasi puisi oleh Panre Sa’ra, monolog dari Panre Gau, serta penampilan tari kreasi dari Pasere’. Terbuka untuk umum dan gratis.\n\nPeserta yang ingin membaca karya sendiri dapat mendaftar di sekretariat paling lambat H-2."
    },
    {
      id: "p02", kategori: "Karya Sastra", judul: "Tapak Badai", penulis: "Nur Aisyah Rahman", tanggal: "2026-11-28", divisi: "panre-ada", gambar: "",
      ringkasan: "Kami lahir dari garam dan angin, dari layar yang tak pernah sudi digulung.",
      isi: "Kami lahir dari garam dan angin,\ndari layar yang tak pernah sudi digulung.\nSetiap ombak adalah halaman,\nsetiap badai adalah tinta.\n\nDi pangkuan zaman kami menulis,\nbukan dengan pena yang takut patah,\nmelainkan dengan tapak\nyang terus menjejak meski tenggelam.\n\nKelak, bila laut bertanya siapa kami,\nbiar aksara yang menjawab."
    },
    {
      id: "p03", kategori: "Berita", judul: "Panre Gau Gelar Latihan Gabungan Menjelang Pentas Produksi", penulis: "Humas AKSARA", tanggal: "2026-11-20", divisi: "panre-gau", gambar: "",
      ringkasan: "Tiga puluh anggota mengikuti latihan olah tubuh dan bedah naskah selama dua hari.",
      isi: "Divisi Panre Gau menggelar latihan gabungan selama dua hari di sekretariat AKSARA sebagai persiapan Pentas Produksi Tahunan.\n\nLatihan mencakup olah tubuh, olah vokal, dan bedah naskah yang dipandu oleh alumni. Koordinator Panre Gau menyampaikan bahwa pentas tahun ini akan mengangkat kisah rakyat Sulawesi Selatan dengan pendekatan teater kontemporer.\n\nDivisi Pakareso dan Panre Sa’ra turut terlibat menyiapkan tata panggung dan iringan musik."
    },
    {
      id: "p04", kategori: "Dokumentasi", judul: "Pentas Tari Akhir Semester Pasere’", penulis: "Pakareso", tanggal: "2026-10-30", divisi: "pasere", gambar: "",
      ringkasan: "Catatan visual pementasan tari tradisi dan tari kreasi di aula fakultas.",
      isi: "Pasere’ menampilkan rangkaian tari tradisi Sulawesi Selatan dan dua karya tari kreasi anggota baru.\n\nDokumentasi lengkap disusun oleh tim Pakareso dan dapat diminta di sekretariat untuk keperluan arsip dan publikasi."
    },
    {
      id: "p05", kategori: "Karya Sastra", judul: "Surat untuk Kampus Tidung", penulis: "Fitriani Basri", tanggal: "2026-10-12", divisi: "panre-ada", gambar: "",
      ringkasan: "Di bawah pohon yang menua di halaman fakultas, kami belajar mengeja anak-anak.",
      isi: "Di bawah pohon yang menua di halaman fakultas,\nkami belajar mengeja anak-anak\nyang kelak memanggil kami guru.\n\nTapi malam-malam begini,\ndi sekretariat yang lampunya berkedip,\nkami belajar mengeja diri sendiri:\nseberapa jauh suara bisa pergi\nsebelum ia pulang menjadi puisi."
    },
    {
      id: "p06", kategori: "Agenda", judul: "Pentas Produksi Panre Gau", penulis: "Panre Gau", tanggal: "2027-01-24",
      lokasi: "Aula FIP UNM", waktu: "19.00 WITA", divisi: "panre-gau", gambar: "",
      ringkasan: "Pementasan teater tahunan yang mengangkat kisah rakyat Sulawesi Selatan.",
      isi: "Pentas Produksi Tahunan Panre Gau akan digelar di Aula FIP UNM. Informasi tiket dan reservasi akan diumumkan melalui media sosial resmi AKSARA."
    },
    {
      id: "p07", kategori: "Berita", judul: "Kelas Instrumen Tradisi Panre Sa’ra Dibuka untuk Anggota Baru", penulis: "Humas AKSARA", tanggal: "2026-09-18", divisi: "panre-sara", gambar: "",
      ringkasan: "Anggota baru dapat belajar gendang, kecapi, dan suling setiap Sabtu sore.",
      isi: "Panre Sa’ra membuka kelas instrumen tradisi bagi anggota baru setiap Sabtu sore di sekretariat.\n\nMateri meliputi dasar pukulan gendang, petikan kecapi, dan teknik tiupan suling. Kelas ini juga menjadi pintu masuk bagi anggota yang ingin terlibat dalam iringan pentas lintas divisi."
    }
  ]
};
