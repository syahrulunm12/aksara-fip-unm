/* =====================================================================
   STORE — lapisan data AKSARA FIP UNM
   Mode "cloud": Firebase Cloud Firestore + Authentication (real-time).
     - Dokumen  aksara/site        → identitas, tema, profil, divisi
     - Koleksi  anggota/{id}       → data anggota (berbasis NRA)
     - Koleksi  publikasi/{id}     → berita, agenda, dokumentasi, karya
   Mode "lokal": fallback otomatis bila config belum diisi / Firebase gagal
     dimuat. Data disimpan di localStorage (hanya di perangkat ini).
   ===================================================================== */
(function () {
  'use strict';

  const C = window.AKSARA_CONFIG || {};
  const D = window.AKSARA_DATA_AWAL;
  const KUNCI_DATA = 'aksara_fipunm_data_v2';
  const KUNCI_SESI = 'aksara_fipunm_sesi_lokal';
  const salin = (o) => JSON.parse(JSON.stringify(o));

  // Gabung data cloud di atas data bawaan agar field baru tetap ada.
  function gabung(dasar, timpa) {
    if (timpa === undefined || timpa === null) return dasar;
    if (Array.isArray(dasar) || Array.isArray(timpa)) return timpa;
    if (dasar && typeof dasar === 'object' && typeof timpa === 'object') {
      const hasil = { ...dasar };
      Object.keys(timpa).forEach((k) => {
        hasil[k] = k in dasar ? gabung(dasar[k], timpa[k]) : timpa[k];
      });
      return hasil;
    }
    return timpa;
  }

  const S = {
    mode: 'memuat',            // memuat | cloud | lokal
    alasanLokal: '',
    site: salin(D.site),
    anggota: [],
    publikasi: [],
    user: null,
    galat: '',
    diperbarui: null,
    siteAdaDiCloud: false,
    tertunda: false            // ada perubahan yang belum terkirim ke server
  };

  const pendengar = new Set();
  const siarkan = () => pendengar.forEach((fn) => { try { fn(S); } catch (e) { console.error(e); } });
  let fb = null;

  function terkonfigurasi() {
    const k = C.firebaseConfig || {};
    return !!(k.apiKey && k.projectId && !/^ISI_/.test(k.apiKey) && !/ISI_/.test(k.projectId));
  }

  function pesanGalat(e) {
    const kode = (e && e.code) || '';
    const peta = {
      'permission-denied': 'Akses ditolak. Pastikan email Anda tercantum di Firestore Rules dan adminEmails.',
      'auth/invalid-credential': 'Email atau kata sandi salah.',
      'auth/wrong-password': 'Email atau kata sandi salah.',
      'auth/user-not-found': 'Akun tidak ditemukan.',
      'auth/invalid-email': 'Format email tidak valid.',
      'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.',
      'auth/network-request-failed': 'Jaringan bermasalah. Periksa koneksi internet.',
      'auth/unauthorized-domain': 'Domain ini belum diizinkan. Tambahkan di Firebase > Authentication > Settings > Authorized domains.',
      'unavailable': 'Server Firestore tidak terjangkau. Perubahan akan dikirim saat online.'
    };
    return peta[kode] || (e && e.message) || String(e);
  }

  /* ---------------- MODE LOKAL ---------------- */
  function bacaLokal() {
    try { return JSON.parse(localStorage.getItem(KUNCI_DATA)); } catch (e) { return null; }
  }
  function tulisLokal() {
    try {
      localStorage.setItem(KUNCI_DATA, JSON.stringify({ site: S.site, anggota: S.anggota, publikasi: S.publikasi, diperbarui: Date.now() }));
    } catch (e) { console.warn('localStorage tidak tersedia', e); }
    S.diperbarui = new Date();
  }
  function muatDariLokal() {
    const d = bacaLokal() || salin(D);
    S.site = gabung(salin(D.site), d.site || {});
    S.anggota = d.anggota || [];
    S.publikasi = d.publikasi || [];
    S.diperbarui = d.diperbarui ? new Date(d.diperbarui) : null;
  }
  function mulaiLokal(alasan) {
    S.mode = 'lokal';
    S.alasanLokal = alasan;
    muatDariLokal();
    try { if (sessionStorage.getItem(KUNCI_SESI)) S.user = { email: 'pengurus@lokal', nama: 'Pengurus (mode lokal)' }; } catch (e) { /* abaikan */ }
    // Sinkron antar-tab di browser yang sama
    window.addEventListener('storage', (ev) => { if (ev.key === KUNCI_DATA) { muatDariLokal(); siarkan(); } });
    siarkan();
  }

  /* ---------------- MODE CLOUD ---------------- */
  async function mulaiCloud() {
    const v = C.firebaseVersion || '10.12.2';
    const dasar = `https://www.gstatic.com/firebasejs/${v}/`;
    const [appM, fsM, authM] = await Promise.all([
      import(dasar + 'firebase-app.js'),
      import(dasar + 'firebase-firestore.js'),
      import(dasar + 'firebase-auth.js')
    ]);
    const app = appM.initializeApp(C.firebaseConfig);
    let db;
    try {
      // Cache offline + sinkron antar-tab
      db = fsM.initializeFirestore(app, {
        localCache: fsM.persistentLocalCache({ tabManager: fsM.persistentMultipleTabManager() })
      });
    } catch (e) {
      db = fsM.getFirestore(app);
    }
    const auth = authM.getAuth(app);
    fb = { fsM, authM, db, auth };
    S.mode = 'cloud';
    siarkan();

    const galat = (e) => { console.error(e); S.galat = pesanGalat(e); siarkan(); };

    fsM.onSnapshot(fsM.doc(db, 'aksara', 'site'), { includeMetadataChanges: true }, (snap) => {
      const data = snap.exists() ? snap.data() : {};
      const waktu = data.diperbarui && data.diperbarui.toDate ? data.diperbarui.toDate() : null;
      delete data.diperbarui;
      S.site = gabung(salin(D.site), data);
      S.siteAdaDiCloud = snap.exists();
      S.tertunda = snap.metadata.hasPendingWrites;
      if (waktu) S.diperbarui = waktu;
      S.galat = '';
      siarkan();
    }, galat);

    fsM.onSnapshot(fsM.collection(db, 'anggota'), (snap) => {
      S.anggota = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
      siarkan();
    }, galat);

    fsM.onSnapshot(fsM.collection(db, 'publikasi'), (snap) => {
      S.publikasi = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
      siarkan();
    }, galat);

    authM.onAuthStateChanged(auth, (u) => {
      S.user = u ? { email: u.email || '', nama: u.displayName || u.email } : null;
      siarkan();
    });
  }

  // Penulisan ke server bisa menunggu lama saat offline; batasi agar UI tidak macet.
  function denganBatas(janji, ms = 9000) {
    return Promise.race([
      janji.then(() => 'server'),
      new Promise((res) => setTimeout(() => res('antrean'), ms))
    ]);
  }

  async function init() {
    if (!terkonfigurasi()) { mulaiLokal('Konfigurasi Firebase belum diisi (js/config.js).'); return; }
    try {
      await mulaiCloud();
    } catch (e) {
      console.warn('Firebase gagal dimuat, beralih ke mode lokal:', e);
      mulaiLokal('Firebase gagal dimuat: ' + pesanGalat(e));
    }
  }

  /* ---------------- AUTENTIKASI ---------------- */
  async function masuk(email, sandi) {
    if (S.mode === 'cloud') {
      try { await fb.authM.signInWithEmailAndPassword(fb.auth, email.trim(), sandi); }
      catch (e) { throw new Error(pesanGalat(e)); }
      return;
    }
    if (sandi !== (C.sandiModeLokal || 'aksara2026')) throw new Error('Kata sandi mode lokal salah.');
    S.user = { email: 'pengurus@lokal', nama: 'Pengurus (mode lokal)' };
    try { sessionStorage.setItem(KUNCI_SESI, '1'); } catch (e) { /* abaikan */ }
    siarkan();
  }
  async function keluar() {
    if (S.mode === 'cloud') { await fb.authM.signOut(fb.auth); return; }
    S.user = null;
    try { sessionStorage.removeItem(KUNCI_SESI); } catch (e) { /* abaikan */ }
    siarkan();
  }
  async function resetSandi(email) {
    if (S.mode !== 'cloud') throw new Error('Reset sandi hanya tersedia saat Firebase aktif.');
    try { await fb.authM.sendPasswordResetEmail(fb.auth, email.trim()); }
    catch (e) { throw new Error(pesanGalat(e)); }
  }
  function isPengurus() {
    if (!S.user) return false;
    if (S.mode !== 'cloud') return true;
    const daftar = (C.adminEmails || []).map((x) => x.toLowerCase());
    return daftar.length === 0 || daftar.includes((S.user.email || '').toLowerCase());
  }

  /* ---------------- PENULISAN DATA ---------------- */
  async function simpanSitus(bagian, nilai) {
    if (S.mode === 'cloud') {
      const { fsM, db } = fb;
      const ref = fsM.doc(db, 'aksara', 'site');
      // Bagian disimpan utuh (bukan merge mendalam) agar item yang dihapus ikut hilang
      const janji = S.siteAdaDiCloud
        ? fsM.updateDoc(ref, { [bagian]: salin(nilai), diperbarui: fsM.serverTimestamp() })
        : fsM.setDoc(ref, { ...salin(S.site), [bagian]: salin(nilai), diperbarui: fsM.serverTimestamp() });
      try { return await denganBatas(janji); } catch (e) { throw new Error(pesanGalat(e)); }
    }
    S.site[bagian] = salin(nilai);
    tulisLokal(); siarkan();
    return 'lokal';
  }

  function idBaru() { return 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  async function simpanItem(koleksi, item) {
    const data = salin(item);
    const id = data.id; delete data.id;
    if (S.mode === 'cloud') {
      const { fsM, db } = fb;
      data.diperbarui = Date.now();
      const janji = id
        ? fsM.setDoc(fsM.doc(db, koleksi, id), data)
        : fsM.addDoc(fsM.collection(db, koleksi), data);
      try { return await denganBatas(janji); } catch (e) { throw new Error(pesanGalat(e)); }
    }
    const daftar = S[koleksi];
    if (id) {
      const i = daftar.findIndex((x) => x.id === id);
      if (i >= 0) daftar[i] = { ...data, id }; else daftar.push({ ...data, id });
    } else {
      daftar.push({ ...data, id: idBaru() });
    }
    tulisLokal(); siarkan();
    return 'lokal';
  }

  async function hapusItem(koleksi, id) {
    if (S.mode === 'cloud') {
      const { fsM, db } = fb;
      try { return await denganBatas(fsM.deleteDoc(fsM.doc(db, koleksi, id))); } catch (e) { throw new Error(pesanGalat(e)); }
    }
    S[koleksi] = S[koleksi].filter((x) => x.id !== id);
    tulisLokal(); siarkan();
    return 'lokal';
  }

  /* ---------------- CADANGAN & DATA CONTOH ---------------- */
  function ekspor() {
    return { aplikasi: 'AKSARA FIP UNM', dieksporPada: new Date().toISOString(), site: S.site, anggota: S.anggota, publikasi: S.publikasi };
  }

  async function impor(obj, { timpaSitus = true } = {}) {
    if (!obj || typeof obj !== 'object') throw new Error('Berkas tidak valid.');
    const anggota = Array.isArray(obj.anggota) ? obj.anggota : [];
    const publikasi = Array.isArray(obj.publikasi) ? obj.publikasi : [];
    if (S.mode === 'cloud') {
      const { fsM, db } = fb;
      const operasi = [];
      if (timpaSitus && obj.site) operasi.push((b) => b.set(fsM.doc(db, 'aksara', 'site'), { ...salin(obj.site), diperbarui: fsM.serverTimestamp() }));
      [['anggota', anggota], ['publikasi', publikasi]].forEach(([kol, daftar]) => {
        daftar.forEach((it) => {
          const data = salin(it); const id = data.id; delete data.id;
          const ref = id ? fsM.doc(db, kol, String(id)) : fsM.doc(fsM.collection(db, kol));
          operasi.push((b) => b.set(ref, data));
        });
      });
      try {
        for (let i = 0; i < operasi.length; i += 400) {
          const batch = fsM.writeBatch(db);
          operasi.slice(i, i + 400).forEach((op) => op(batch));
          await denganBatas(batch.commit(), 15000);
        }
      } catch (e) { throw new Error(pesanGalat(e)); }
      return operasi.length;
    }
    if (timpaSitus && obj.site) S.site = gabung(salin(D.site), obj.site);
    S.anggota = anggota.map((x) => ({ ...x, id: x.id || idBaru() }));
    S.publikasi = publikasi.map((x) => ({ ...x, id: x.id || idBaru() }));
    tulisLokal(); siarkan();
    return anggota.length + publikasi.length;
  }

  function isiDataContoh() { return impor(salin(D), { timpaSitus: true }); }

  window.Store = {
    state: S,
    init,
    dengar(fn) { pendengar.add(fn); return () => pendengar.delete(fn); },
    terkonfigurasi,
    masuk, keluar, resetSandi, isPengurus,
    simpanSitus, simpanItem, hapusItem,
    ekspor, impor, isiDataContoh,
    dataAwal: () => salin(D),
    projectId: () => (C.firebaseConfig || {}).projectId
  };
})();
