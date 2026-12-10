/* =====================================================================
   KONFIGURASI AKSARA FIP UNM
   ---------------------------------------------------------------------
   1. Ganti nilai firebaseConfig di bawah dengan kredensial proyek
      Firebase Anda (Firebase Console > Project settings > Your apps > Web).
   2. Isi adminEmails dengan email akun pengurus yang boleh menyunting.
      Daftar ini HARUS sama dengan daftar di file firestore.rules.
   Selama apiKey masih diawali "ISI_", website otomatis berjalan dalam
   MODE LOKAL (data disimpan di browser saja, tidak tersinkron).
   ===================================================================== */
window.AKSARA_CONFIG = {
  firebaseConfig: {
    apiKey: "IAIzaSyD_N5kVq-kRgSjqCgdtNO4l8DQqkUBO6xk",
    authDomain: "aksara-fip-unm.firebaseapp.com",
    projectId: "aksara-fip-unm",
    storageBucket: "aksara-fip-unm.firebasestorage.app",
    messagingSenderId: "199067907797",
    appId: "1:199067907797:web:178d456f1b5e5077ff145c"
  },

  // Email akun pengurus (huruf kecil). Kosongkan [] agar semua akun yang
  // terdaftar di Firebase Authentication dianggap pengurus.
  adminEmails: ["syahrulunm12@gmail.com"],

  // Kata sandi Portal Pengurus KHUSUS mode lokal (sebelum Firebase diisi).
  // Tidak dipakai lagi setelah Firebase aktif.
  sandiModeLokal: "aksara2026",

  // Versi Firebase JS SDK yang dimuat dari CDN gstatic.
  firebaseVersion: "10.12.2"
};
