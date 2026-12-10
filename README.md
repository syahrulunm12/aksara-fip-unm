# AKSARA FIP UNM — Website Resmi (Cloud Sync)

**Apresiasi Komunitas Seni dan Sastra Fakultas Ilmu Pendidikan Universitas Negeri Makassar**
*"Tapak Badai Ukir Sejarah di Pangkuan Zaman"*

Website statis (HTML + CSS + JavaScript murni, tanpa proses build) yang terhubung ke **Firebase Cloud Firestore**.
Perubahan dari Portal Pengurus di satu perangkat langsung tampil di semua perangkat pengunjung secara real-time.

## Struktur berkas

```
aksara-fip-unm/
├── index.html          ← kerangka 5 menu publik + Portal Pengurus
├── css/style.css       ← tema visual (krem kertas, arang, oranye, emas, hijau)
├── js/config.js        ← ⚠️ ISI KREDENSIAL FIREBASE DI SINI
├── js/data-awal.js     ← data contoh / bawaan
├── js/store.js         ← lapisan data: Firestore real-time + fallback lokal
├── js/app.js           ← tampilan publik & CMS Portal Pengurus
├── assets/favicon.svg  ← (taruh juga logo resmi Anda di sini, mis. logo.png)
├── firestore.rules     ← aturan keamanan Firestore
├── firebase.json       ← (opsional) untuk Firebase Hosting / CLI
└── netlify.toml        ← (opsional) untuk Netlify
```

## Mode kerja

| Kondisi | Mode | Keterangan |
|---|---|---|
| `js/config.js` masih berisi `ISI_...` | **Lokal** | Web tetap berjalan; data hanya di browser itu. Sandi portal: `aksara2026` |
| Kredensial Firebase sudah diisi | **Cloud** | Data terpusat & real-time di semua perangkat. Login pakai email/sandi Firebase |

Status terlihat di pojok kanan bawah footer: ● hijau *Tersinkron real-time* / ● kuning *Mode lokal*.

---

## 1. Siapkan Firebase (±10 menit, gratis — paket Spark)

1. Buka **https://console.firebase.google.com** → **Add project** → beri nama, mis. `aksara-fip-unm` (Google Analytics boleh dimatikan).
2. **Daftarkan aplikasi web**: di halaman proyek klik ikon **`</>`** (Web) → beri nama → **Register app**.
   Salin objek `firebaseConfig` yang muncul.
3. Buka **`js/config.js`** dan ganti isi `firebaseConfig`:
   ```js
   firebaseConfig: {
     apiKey: "AIzaSy...",
     authDomain: "aksara-fip-unm.firebaseapp.com",
     projectId: "aksara-fip-unm",
     storageBucket: "aksara-fip-unm.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   },
   adminEmails: ["emailpengurus@gmail.com"],
   ```
   > `apiKey` Firebase memang aman berada di kode publik — keamanan dijaga oleh *Firestore Rules* (langkah 5).
4. **Aktifkan Firestore**: menu **Build → Firestore Database → Create database** →
   pilih lokasi **`asia-southeast2` (Jakarta)** → mulai dalam **production mode**.
5. **Pasang aturan keamanan**: tab **Rules** → hapus isinya → tempel seluruh isi `firestore.rules`
   → ganti `pengurus@aksarafipunm.id` dengan email pengurus (sama dengan `adminEmails`) → **Publish**.
6. **Aktifkan login pengurus**: **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
   Lalu tab **Users → Add user** → masukkan email & kata sandi pengurus.
7. **Izinkan domain website**: **Authentication → Settings → Authorized domains → Add domain**:
   - GitHub Pages: `namapengguna.github.io`
   - Netlify: `nama-situs.netlify.app` (dan domain kustom bila ada)

## 2. Isi data pertama kali

1. Buka website → **Portal Pengurus** → login dengan akun dari langkah 6.
2. Menu **Sinkronisasi & Cadangan** → **Unggah Data Contoh ke Cloud** (klik dua kali untuk konfirmasi).
3. Ganti data contoh (nama pengurus, anggota, linimasa sejarah, berita) dengan data resmi lewat menu portal.

> **Punya data lama di mode lokal?** Sebelum mengisi config: Portal → *Sinkronisasi & Cadangan* → **Unduh Cadangan JSON**.
> Setelah Firebase aktif: login → **Impor cadangan** → pilih berkas tadi.

## 3. Uji di komputer sendiri

Jalankan server lokal sederhana di folder proyek (jangan dobel-klik `index.html`, karena login Firebase butuh `http://`):

```bash
npx serve .            # atau
python -m http.server 8000
```
Lalu buka `http://localhost:8000` (atau port yang ditampilkan). `localhost` sudah diizinkan Firebase secara bawaan.
Coba buka di laptop **dan** HP sekaligus, ubah tagline dari portal → keduanya berubah dalam hitungan detik.

## 4. Publikasikan (deploy)

### Opsi A — Netlify (paling mudah)
1. Masuk ke **https://app.netlify.com** → **Add new site → Deploy manually**.
2. Seret (drag & drop) **seluruh folder `aksara-fip-unm`** ke area unggah.
3. Situs langsung aktif di `https://nama-acak.netlify.app` → ganti nama di **Site configuration → Change site name**.
4. Tambahkan domain tersebut ke *Authorized domains* Firebase (langkah 1.7).

### Opsi B — GitHub Pages
1. Buat repository baru di GitHub, mis. `aksara-fip-unm` (Public).
2. **Add file → Upload files** → unggah semua isi folder (termasuk folder `css`, `js`, `assets`, dan berkas `.nojekyll`) → **Commit**.
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Tunggu ±1 menit; situs aktif di `https://namapengguna.github.io/aksara-fip-unm/`.
5. Tambahkan `namapengguna.github.io` ke *Authorized domains* Firebase.

### Memperbarui situs
Isi konten **tidak perlu deploy ulang** — semuanya diubah dari Portal Pengurus dan tersimpan di Cloud.
Deploy ulang hanya diperlukan bila Anda mengubah kode (HTML/CSS/JS) atau mengganti berkas logo.

## Fitur Portal Pengurus

| Menu | Yang bisa disunting |
|---|---|
| Identitas & Redaksi | Nama, kepanjangan, tagline, sambutan Hero, kutipan sastra, alamat & kontak footer, URL logo, daftar prodi |
| Tampilan & Warna | Warna latar, teks, oranye, emas, hijau, skala font (pratinjau langsung) |
| Profil & Sejarah | Visi, poin Misi, filosofi logo, struktur kepengurusan (3 tingkat bagan), linimasa |
| Manajemen Divisi | Nama, bidang, makna filosofis, koordinator, deskripsi, fokus garapan, program kerja, ikon & warna |
| Data Anggota | Tambah/edit/hapus berbasis **NRA** (unik), prodi, angkatan, divisi, jabatan, status |
| Publikasi & Karya | Berita, Agenda (lokasi & waktu), Dokumentasi, Karya Sastra (baris puisi dipertahankan) |
| Sinkronisasi & Cadangan | Status koneksi, unggah data contoh, ekspor/impor JSON |

## Memakai logo resmi (gambar)
Website menyertakan logo SVG hasil rekonstruksi. Untuk memakai berkas logo asli:
1. Simpan logo sebagai `assets/logo.png` (latar transparan disarankan) dan deploy ulang.
2. Portal → *Identitas & Redaksi* → isi **URL / path logo** dengan `assets/logo.png` → Simpan.

## Catatan
- **Privasi:** data anggota dapat dibaca publik. Jangan menyimpan nomor HP, alamat rumah, atau data pribadi sensitif.
- **Gambar:** gunakan tautan gambar publik atau berkas di folder `assets/` (Firebase Storage tidak diperlukan).
- **Kuota gratis Firestore** (50.000 baca & 20.000 tulis per hari) jauh melebihi kebutuhan website lembaga.
- Website tetap bisa dibuka saat sinyal putus (cache offline); perubahan pengurus dikirim otomatis saat online kembali.
