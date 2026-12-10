/* =====================================================================
   APP — tampilan publik & Portal Pengurus AKSARA FIP UNM
   ===================================================================== */
(function () {
  'use strict';

  const St = window.Store;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const salin = (o) => JSON.parse(JSON.stringify(o));
  const site = () => St.state.site;

  const KATEGORI = ['Berita', 'Agenda', 'Dokumentasi', 'Karya Sastra'];
  const STATUS = ['Pengurus', 'Aktif', 'Demisioner', 'Alumni'];
  const AKSEN = { oranye: 'var(--oranye)', emas: 'var(--emas)', hijau: 'var(--hijau)', arang: 'var(--teks)' };
  const VIEWS = ['beranda', 'profil', 'divisi', 'karya', 'anggota'];

  /* ---------------- IKON ---------------- */
  const IKON = {
    pena: '<path d="M20 4c-7 0-12 5-13 12l-2 4 4-2c7-1 11-6 11-14z"/><path d="M5 20l8-8"/>',
    topeng: '<path d="M4 4h16v7a8 8 0 0 1-16 0z"/><path d="M8 10h2.5M13.5 10H16"/><path d="M9 15c2 1.5 4 1.5 6 0"/>',
    musik: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    kipas: '<path d="M12 20 3 11a12 12 0 0 1 18 0z"/><path d="M12 20 7.5 8.3M12 20V7M12 20l4.5-11.7"/>',
    kuas: '<path d="M18.5 3.5a2 2 0 0 1 2.8 2.8L12 15.6 8.4 12z"/><path d="M8 13c-2.5 0-4 1.6-4 4 0 1.6-.6 2.6-2 3 4 1.4 8.4.3 8.6-3.4z"/>',
    gembok: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
  };
  const ikon = (n, k = 'ikon') => `<svg class="${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[n] || IKON.pena}</svg>`;

  /* ---------------- LOGO RESMI (SVG) ---------------- */
  let nLogo = 0;
  function logo(kelas = '') {
    const I = site().identitas;
    if (I.logoUrl) return `<img class="logo ${kelas}" src="${esc(I.logoUrl)}" alt="Logo ${esc(I.nama)}">`;
    const n = ++nLogo;
    const huruf = "'Plus Jakarta Sans', system-ui, sans-serif";
    return `<svg class="logo ${kelas}" viewBox="0 0 200 200" role="img" aria-label="Logo ${esc(I.nama)}">
      <defs>
        <clipPath id="lgc${n}"><polygon points="100,8 192,100 100,192 8,100"/></clipPath>
        <path id="lgw${n}" d="M44,132 Q72,120 100,132 T156,132" fill="none"/>
      </defs>
      <g clip-path="url(#lgc${n})">
        <rect width="200" height="106" fill="#EA580C"/>
        <circle cx="100" cy="64" r="34" fill="#F97316" opacity=".6"/>
        <rect y="106" width="200" height="94" fill="#1C1917"/>
        <g stroke="#141312" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M96 16V92M134 40V92" fill="none"/>
          <path d="M94 20 94 86 64 86Z" fill="#fff"/>
          <path d="M99 28 99 86 126 86Z" fill="#fff"/>
          <path d="M137 46 137 86 155 86Z" fill="#141312"/>
          <path d="M50 90H162L151 102H66Z" fill="#141312"/>
        </g>
        <rect y="104" width="200" height="3" fill="#FACC15"/>
        <text font-family="${huruf}" font-weight="800" font-size="18.5" fill="#fff" letter-spacing="1"><textPath href="#lgw${n}" startOffset="50%" text-anchor="middle">AKSARA</textPath></text>
        <text x="100" y="155" text-anchor="middle" font-family="${huruf}" font-weight="800" font-size="11" fill="#22C55E" letter-spacing="1.5">FIP UNM</text>
      </g>
      <polygon points="100,8 192,100 100,192 8,100" fill="none" stroke="#FACC15" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="100,18 182,100 100,182 18,100" fill="none" stroke="#141312" stroke-opacity=".35" stroke-width="1"/>
    </svg>`;
  }

  /* ---------------- UTILITAS ---------------- */
  const divisiById = (id) => site().divisi.find((d) => d.id === id);
  const prodiNama = (k) => { const p = (site().identitas.prodi || []).find((x) => x.kode === k); return p ? p.nama : (k || '—'); };
  function tgl(s) {
    if (!s) return '';
    const d = new Date(s + 'T00:00:00');
    return isNaN(d) ? s : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  const inisial = (n) => String(n || '?').trim().split(/\s+/).filter((w) => /[A-Za-z]/.test(w[0])).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  const urutPub = () => [...St.state.publikasi].sort((a, b) => String(b.tanggal || '').localeCompare(String(a.tanggal || '')));
  const urutAng = (arr) => [...arr].sort((a, b) => String(a.nra || '').localeCompare(String(b.nra || ''), 'id', { numeric: true }));
  const paragraf = (t) => String(t || '').split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join('');
  const hariIni = () => new Date().toISOString().slice(0, 10);

  let waktuToast;
  function toast(pesan, jenis = '') {
    const el = $('#toast');
    el.textContent = pesan;
    el.className = 'toast tampil ' + jenis;
    clearTimeout(waktuToast);
    waktuToast = setTimeout(() => { el.className = 'toast'; }, 3600);
  }
  function hasilSimpan(r) {
    if (r === 'server') toast('Tersimpan ke Cloud — semua perangkat diperbarui.', 'sukses');
    else if (r === 'antrean') toast('Tersimpan di perangkat ini; akan dikirim ke Cloud saat koneksi pulih.', 'peringatan');
    else toast('Tersimpan (mode lokal — hanya di perangkat ini).', 'peringatan');
  }

  /* ---------------- TEMA ---------------- */
  function terapkanTema(t) {
    const r = document.documentElement;
    ['latar', 'teks', 'oranye', 'emas', 'hijau'].forEach((k) => { if (t[k]) r.style.setProperty('--' + k, t[k]); });
    const sk = Math.min(130, Math.max(80, Number(t.skalaFont) || 100));
    r.style.fontSize = sk + '%';
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = t.teks || '#141312';
  }

  /* =================================================================
     TAMPILAN PUBLIK
     ================================================================= */
  let viewAktif = null;
  let divAktif = null;
  const filterKarya = { kat: 'Semua', q: '' };
  const filterAng = { q: '', div: '', prodi: '', angk: '', status: '', mode: 'kartu' };

  function renderBrand() {
    const I = site().identitas;
    const [kata1, ...sisa] = String(I.nama).split(' ');
    $('#nav-brand').innerHTML = `${logo('logo-nav')}<span><strong>${esc(kata1)}</strong> <em>${esc(sisa.join(' '))}</em></span>`;
    document.title = `${I.nama} — ${I.tagline}`;
  }

  function kartuDivisi(d) {
    const jml = St.state.anggota.filter((a) => a.divisi === d.id).length;
    return `<a class="kartu-divisi" href="#/divisi/${esc(d.id)}" style="--aksen:${AKSEN[d.aksen] || AKSEN.oranye}">
      <span class="lencana-ikon">${ikon(d.ikon)}</span>
      <span class="kd-bidang">${esc(d.bidang)}</span>
      <h3>${esc(d.nama)}</h3>
      <p>${esc(d.deskripsi)}</p>
      <span class="kd-kaki">${jml} anggota · ${esc(d.koordinator || '—')}</span>
    </a>`;
  }

  function kartuPub(p) {
    const d = divisiById(p.divisi);
    const sastra = p.kategori === 'Karya Sastra';
    const agenda = p.kategori === 'Agenda';
    const lewat = agenda && p.tanggal && p.tanggal < hariIni();
    const media = p.gambar
      ? `<div class="kp-media"><img src="${esc(p.gambar)}" alt="" loading="lazy"></div>`
      : sastra
        ? `<div class="kp-media kp-puisi"><span>${esc(String(p.isi || '').split('\n').slice(0, 3).join('\n'))}</span></div>`
        : `<div class="kp-media kp-pola" data-kat="${esc(p.kategori)}">${ikon(d ? d.ikon : 'pena', 'ikon-besar')}</div>`;
    return `<article class="kartu-pub" tabindex="0" data-buka-pub="${esc(p.id)}" aria-label="Baca ${esc(p.judul)}">
      ${media}
      <div class="kp-isi">
        <div class="kp-meta"><span class="label-kat" data-kat="${esc(p.kategori)}">${esc(p.kategori)}</span>${lewat ? '<span class="label-lewat">Selesai</span>' : ''}<time>${esc(tgl(p.tanggal))}</time></div>
        <h3>${esc(p.judul)}</h3>
        ${agenda && p.lokasi ? `<p class="kp-lokasi">📍 ${esc(p.lokasi)}${p.waktu ? ' · ' + esc(p.waktu) : ''}</p>` : ''}
        <p class="kp-ringkas">${esc(p.ringkasan)}</p>
        <span class="kp-penulis">${sastra ? 'Karya ' : 'Oleh '}${esc(p.penulis || 'Redaksi')}</span>
      </div>
    </article>`;
  }

  const kosong = (judul, isi = '') => `<div class="kosong"><span>${ikon('pena', 'ikon-besar')}</span><h3>${esc(judul)}</h3>${isi ? `<p>${isi}</p>` : ''}</div>`;

  function renderBeranda() {
    const I = site().identitas, S = St.state;
    $('#hero-logo').innerHTML = logo('logo-hero');
    $('#hero-kepanjangan').textContent = I.kepanjangan;
    $('#hero-nama').textContent = I.nama;
    $('#hero-tagline').textContent = I.tagline;
    $('#hero-sambutan').textContent = I.sambutan;

    const aktif = S.anggota.filter((a) => a.status !== 'Alumni').length;
    const karya = S.publikasi.filter((p) => p.kategori === 'Karya Sastra').length;
    const agenda = S.publikasi.filter((p) => p.kategori === 'Agenda' && (p.tanggal || '') >= hariIni()).length;
    $('#statistik').innerHTML = [
      [aktif, 'Anggota aktif'], [site().divisi.length, 'Divisi berkarya'], [karya, 'Karya sastra terarsip'], [agenda, 'Agenda mendatang']
    ].map(([n, l]) => `<div class="stat"><strong>${n}</strong><span>${l}</span></div>`).join('');

    const K = I.kutipan || {};
    $('#kutipan').innerHTML = K.teks ? `<blockquote>${esc(K.teks)}</blockquote><figcaption>— ${esc(K.sumber)}</figcaption>` : '';
    $('#beranda-divisi').innerHTML = site().divisi.map(kartuDivisi).join('');
    const terbaru = urutPub().slice(0, 3);
    $('#beranda-terbaru').innerHTML = terbaru.length ? terbaru.map(kartuPub).join('') : kosong('Belum ada publikasi', 'Publikasi yang ditambahkan dari Portal Pengurus akan muncul di sini.');
  }

  function renderProfil() {
    const I = site().identitas, P = site().profil;
    $('#profil-judul').textContent = I.nama;
    $('#profil-kepanjangan').textContent = I.kepanjangan;
    $('#filosofi-logo').innerHTML = logo('logo-filosofi') + `<p class="tagline-kecil">${esc(I.tagline)}</p>`;
    $('#filosofi-list').innerHTML = (P.filosofiLogo || []).map((f) => `<li><strong>${esc(f.simbol)}</strong><span>${esc(f.makna)}</span></li>`).join('');
    $('#visi').textContent = P.visi;
    $('#misi').innerHTML = (P.misi || []).map((m) => `<li>${esc(m)}</li>`).join('');

    const tingkat = [1, 2, 3].map((t) => (P.struktur || []).filter((s) => Number(s.tingkat) === t)).filter((g) => g.length);
    $('#struktur').innerHTML = tingkat.map((g, i) => `<div class="bagan-baris tingkat-${i + 1}">${g.map((s) => `
      <div class="simpul"><span class="avatar kecil">${esc(inisial(s.nama))}</span><div><small>${esc(s.jabatan)}</small><strong>${esc(s.nama)}</strong></div></div>`).join('')}</div>`).join('');

    $('#sejarah').innerHTML = (P.sejarah || []).map((s) => `<li><span class="lm-tahun">${esc(s.tahun)}</span><div class="lm-isi"><h3>${esc(s.judul)}</h3><p>${esc(s.isi)}</p></div></li>`).join('');
  }

  function renderDivisi() {
    const daftar = site().divisi;
    if (!daftar.length) { $('#panel-divisi').innerHTML = kosong('Belum ada divisi'); $('#tab-divisi').innerHTML = ''; return; }
    if (!divisiById(divAktif)) divAktif = daftar[0].id;
    $('#tab-divisi').innerHTML = daftar.map((d) => `<button type="button" role="tab" aria-selected="${d.id === divAktif}" data-divisi="${esc(d.id)}" style="--aksen:${AKSEN[d.aksen] || AKSEN.oranye}">${ikon(d.ikon)}<span><strong>${esc(d.nama)}</strong><small>${esc(d.bidang)}</small></span></button>`).join('');
    const d = divisiById(divAktif);
    const anggota = urutAng(St.state.anggota.filter((a) => a.divisi === d.id));
    const karya = urutPub().filter((p) => p.divisi === d.id).slice(0, 3);
    $('#panel-divisi').innerHTML = `
      <div class="panel-divisi" style="--aksen:${AKSEN[d.aksen] || AKSEN.oranye}">
        <div class="pd-kepala">
          <span class="lencana-ikon besar">${ikon(d.ikon)}</span>
          <div>
            <p class="alis">${esc(d.bidang)}</p>
            <h2>${esc(d.nama)}</h2>
            <p class="pd-makna">${esc(d.makna)}</p>
          </div>
        </div>
        <div class="pd-grid">
          <div class="pd-utama">
            <p class="pd-desk">${esc(d.deskripsi)}</p>
            <h3>Fokus Garapan</h3>
            <div class="chips statis">${(d.fokus || []).map((f) => `<span class="chip">${esc(f)}</span>`).join('')}</div>
            <h3>Program Kerja</h3>
            <ol class="daftar-proker">${(d.proker || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
            ${karya.length ? `<h3>Publikasi Divisi</h3><div class="grid-karya mini">${karya.map(kartuPub).join('')}</div>` : ''}
          </div>
          <aside class="pd-samping">
            <div class="kartu koordinator">
              <small>Koordinator</small>
              <div class="baris-orang"><span class="avatar">${esc(inisial(d.koordinator))}</span><strong>${esc(d.koordinator || '—')}</strong></div>
            </div>
            <div class="kartu">
              <div class="kepala-kecil"><h3>Anggota Terhubung</h3><span class="angka">${anggota.length}</span></div>
              ${anggota.length ? `<ul class="daftar-orang">${anggota.map((a) => `<li><span class="avatar kecil">${esc(inisial(a.nama))}</span><div><strong>${esc(a.nama)}</strong><small>${esc(a.nra)} · ${esc(a.prodi)} ${esc(a.angkatan)}${a.status === 'Alumni' ? ' · Alumni' : ''}</small></div></li>`).join('')}</ul>` : '<p class="redup">Belum ada anggota di divisi ini.</p>'}
              <a class="tautan" href="#/anggota" data-filter-divisi="${esc(d.id)}">Lihat di direktori →</a>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function renderKarya() {
    $('#karya-filter').innerHTML = ['Semua', ...KATEGORI].map((k) => {
      const n = k === 'Semua' ? St.state.publikasi.length : St.state.publikasi.filter((p) => p.kategori === k).length;
      return `<button type="button" class="chip ${filterKarya.kat === k ? 'aktif' : ''}" data-kat="${esc(k)}">${esc(k)} <small>${n}</small></button>`;
    }).join('');
    const q = filterKarya.q.toLowerCase();
    const hasil = urutPub().filter((p) => (filterKarya.kat === 'Semua' || p.kategori === filterKarya.kat) &&
      (!q || [p.judul, p.penulis, p.ringkasan].join(' ').toLowerCase().includes(q)));
    $('#karya-hasil').innerHTML = hasil.length ? hasil.map(kartuPub).join('') : kosong('Tidak ada publikasi yang cocok', 'Coba ubah kategori atau kata kunci pencarian.');
  }

  function isiSelect(sel, opsi, nilai, semua) {
    sel.innerHTML = `<option value="">${semua}</option>` + opsi.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
    sel.value = opsi.some(([v]) => v === nilai) ? nilai : '';
  }

  function renderAnggota() {
    const S = St.state;
    isiSelect($('#ang-div'), site().divisi.map((d) => [d.id, d.nama]), filterAng.div, 'Semua divisi');
    isiSelect($('#ang-prodi'), (site().identitas.prodi || []).map((p) => [p.kode, p.kode + ' — ' + p.nama]), filterAng.prodi, 'Semua prodi');
    const angk = [...new Set(S.anggota.map((a) => String(a.angkatan || '')).filter(Boolean))].sort().reverse();
    isiSelect($('#ang-angk'), angk.map((a) => [a, a]), filterAng.angk, 'Semua angkatan');
    isiSelect($('#ang-status'), STATUS.map((s) => [s, s]), filterAng.status, 'Semua status');
    if ($('#ang-cari').value !== filterAng.q) $('#ang-cari').value = filterAng.q;
    $$('[data-tampil]').forEach((b) => b.classList.toggle('aktif', b.dataset.tampil === filterAng.mode));
    renderHasilAnggota();
  }

  function renderHasilAnggota() {
    const q = filterAng.q.trim().toLowerCase();
    const hasil = urutAng(St.state.anggota.filter((a) =>
      (!q || String(a.nama).toLowerCase().includes(q) || String(a.nra).toLowerCase().includes(q)) &&
      (!filterAng.div || a.divisi === filterAng.div) &&
      (!filterAng.prodi || a.prodi === filterAng.prodi) &&
      (!filterAng.angk || String(a.angkatan) === filterAng.angk) &&
      (!filterAng.status || a.status === filterAng.status)));
    $('#ang-jumlah').innerHTML = `Menampilkan <strong>${hasil.length}</strong> dari ${St.state.anggota.length} anggota`;
    const sorot = (t) => {
      const s = esc(t);
      if (!q) return s;
      const i = String(t).toLowerCase().indexOf(q);
      return i < 0 ? s : esc(String(t).slice(0, i)) + '<mark>' + esc(String(t).slice(i, i + q.length)) + '</mark>' + esc(String(t).slice(i + q.length));
    };
    if (!hasil.length) { $('#ang-hasil').innerHTML = kosong('Anggota tidak ditemukan', 'Periksa ejaan nama atau NRA, atau reset filter.'); return; }
    if (filterAng.mode === 'tabel') {
      $('#ang-hasil').innerHTML = `<div class="tabel-wrap"><table class="tabel"><thead><tr><th>NRA</th><th>Nama</th><th>Divisi</th><th>Prodi</th><th>Angkatan</th><th>Jabatan</th><th>Status</th></tr></thead><tbody>
        ${hasil.map((a) => { const d = divisiById(a.divisi); return `<tr><td class="mono">${sorot(a.nra)}</td><td><strong>${sorot(a.nama)}</strong></td><td>${esc(d ? d.nama : '—')}</td><td title="${esc(prodiNama(a.prodi))}">${esc(a.prodi)}</td><td>${esc(a.angkatan)}</td><td>${esc(a.jabatan)}</td><td><span class="label-status" data-status="${esc(a.status)}">${esc(a.status)}</span></td></tr>`; }).join('')}
      </tbody></table></div>`;
    } else {
      $('#ang-hasil').innerHTML = `<div class="grid-anggota">${hasil.map((a) => { const d = divisiById(a.divisi); return `
        <article class="kartu-anggota" style="--aksen:${AKSEN[d && d.aksen] || AKSEN.oranye}">
          <span class="avatar">${esc(inisial(a.nama))}</span>
          <div class="ka-isi">
            <h3>${sorot(a.nama)}</h3>
            <p class="mono">${sorot(a.nra)}</p>
            <p>${esc(prodiNama(a.prodi))} · ${esc(a.angkatan)}</p>
            <div class="ka-label"><span class="chip kecil">${esc(d ? d.nama : '—')}</span>${a.jabatan && a.jabatan !== 'Anggota' ? `<span class="chip kecil emas">${esc(a.jabatan)}</span>` : ''}<span class="label-status" data-status="${esc(a.status)}">${esc(a.status)}</span></div>
          </div>
        </article>`; }).join('')}</div>`;
    }
  }

  function renderKaki() {
    const I = site().identitas;
    $('#kaki-brand').innerHTML = `<div class="kb-atas">${logo('logo-kaki')}<div><strong>${esc(I.nama)}</strong><p>${esc(I.kepanjangan)}</p></div></div><p class="kb-tagline">“${esc(I.tagline)}”</p>`;
    $('#kaki-alamat').textContent = I.alamat;
    const ig = String(I.instagram || '').replace(/^@/, '');
    $('#kaki-kontak').innerHTML = [
      I.email ? `<li><a href="mailto:${esc(I.email)}">✉ ${esc(I.email)}</a></li>` : '',
      ig ? `<li><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">◎ @${esc(ig)}</a></li>` : '',
      I.telepon ? `<li><a href="tel:${esc(String(I.telepon).replace(/[^\d+]/g, ''))}">☏ ${esc(I.telepon)}</a></li>` : ''
    ].join('');
    $('#kaki-hak').textContent = `© ${new Date().getFullYear()} ${I.nama}. ${I.tagline}.`;
    renderStatus();
  }

  function renderStatus() {
    const S = St.state;
    const el = $('#status-sync');
    let teks, kelas;
    if (S.mode === 'cloud') {
      if (S.galat) { teks = 'Cloud: ' + S.galat; kelas = 'galat'; }
      else if (S.tertunda) { teks = 'Menyinkronkan…'; kelas = 'tunda'; }
      else { teks = 'Tersinkron real-time'; kelas = 'ok'; }
    } else if (S.mode === 'lokal') { teks = 'Mode lokal'; kelas = 'lokal'; }
    else { teks = 'Memuat…'; kelas = 'tunda'; }
    const waktu = S.diperbarui ? ` · diperbarui ${S.diperbarui.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}` : '';
    el.className = 'status-sync ' + kelas;
    el.innerHTML = `<i></i>${esc(teks)}${esc(waktu)}`;
    el.title = S.mode === 'lokal' ? S.alasanLokal : '';
  }

  function renderView() {
    ({ beranda: renderBeranda, profil: renderProfil, divisi: renderDivisi, karya: renderKarya, anggota: renderAnggota })[viewAktif]();
  }

  function renderSemua() {
    if (!(portalTerbuka && tabPortal === 'tema')) terapkanTema(site().tema);
    renderBrand();
    if (viewAktif) renderView();
    renderKaki();
  }

  /* ---------------- ROUTER ---------------- */
  function rute() {
    const bagian = location.hash.replace(/^#\/?/, '').split('/');
    let v = bagian[0] || 'beranda';
    if (v === 'portal') { bukaPortal(); history.replaceState(null, '', '#/' + (viewAktif || 'beranda')); v = viewAktif || 'beranda'; }
    if (!VIEWS.includes(v)) v = 'beranda';
    if (v === 'divisi' && bagian[1]) divAktif = decodeURIComponent(bagian[1]);
    const ganti = v !== viewAktif;
    viewAktif = v;
    $$('.view').forEach((el) => { el.hidden = el.dataset.view !== v; });
    $$('[data-nav]').forEach((a) => { a.classList.toggle('aktif', a.dataset.nav === v); a.setAttribute('aria-current', a.dataset.nav === v ? 'page' : 'false'); });
    tutupMenu();
    renderView();
    if (ganti) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  /* ---------------- MODAL BACA ---------------- */
  let fokusSebelum = null;
  function bukaPub(id) {
    const p = St.state.publikasi.find((x) => x.id === id);
    if (!p) return;
    const d = divisiById(p.divisi);
    const sastra = p.kategori === 'Karya Sastra';
    $('#modal-konten').innerHTML = `
      <header class="baca-kepala">
        <div class="kp-meta"><span class="label-kat" data-kat="${esc(p.kategori)}">${esc(p.kategori)}</span>${d ? `<span class="chip kecil">${esc(d.nama)}</span>` : ''}<time>${esc(tgl(p.tanggal))}</time></div>
        <h2 id="modal-judul">${esc(p.judul)}</h2>
        <p class="baca-penulis">${sastra ? 'Karya' : 'Oleh'} <strong>${esc(p.penulis || 'Redaksi')}</strong></p>
        ${p.kategori === 'Agenda' && (p.lokasi || p.waktu) ? `<div class="info-agenda"><span>📅 ${esc(tgl(p.tanggal))}</span>${p.waktu ? `<span>🕖 ${esc(p.waktu)}</span>` : ''}${p.lokasi ? `<span>📍 ${esc(p.lokasi)}</span>` : ''}</div>` : ''}
      </header>
      ${p.gambar ? `<img class="baca-gambar" src="${esc(p.gambar)}" alt="">` : ''}
      <div class="baca-isi ${sastra ? 'puisi' : ''}">${paragraf(p.isi)}</div>`;
    fokusSebelum = document.activeElement;
    $('#modal').hidden = false;
    document.body.classList.add('kunci');
    $('#modal .tutup').focus();
  }
  function tutupModal() {
    $('#modal').hidden = true;
    if (!portalTerbuka) document.body.classList.remove('kunci');
    if (fokusSebelum) fokusSebelum.focus();
  }

  function tutupMenu() { $('#menu').classList.remove('buka'); $('#burger').setAttribute('aria-expanded', 'false'); }

  /* =================================================================
     PORTAL PENGURUS (CMS)
     ================================================================= */
  let portalTerbuka = false;
  let tabPortal = 'identitas';
  let draft = null;           // salinan bagian situs yang sedang disunting
  let divEdit = 0;            // indeks divisi yang disunting
  let formItem = null;        // { koleksi, data } saat form anggota/publikasi terbuka
  let cariPortal = { anggota: '', publikasi: '' };
  let sidikUser = null;

  const TAB = [
    ['identitas', 'Identitas & Redaksi', 'pena'],
    ['tema', 'Tampilan & Warna', 'kuas'],
    ['profil', 'Profil & Sejarah', 'topeng'],
    ['divisi', 'Manajemen Divisi', 'kipas'],
    ['anggota', 'Data Anggota', 'musik'],
    ['publikasi', 'Publikasi & Karya', 'pena'],
    ['sistem', 'Sinkronisasi & Cadangan', 'gembok']
  ];
  const BAGIAN_SITUS = ['identitas', 'tema', 'profil', 'divisi'];

  function bukaPortal() {
    portalTerbuka = true;
    $('#portal').hidden = false;
    document.body.classList.add('kunci');
    tutupMenu();
    siapkanDraft();
    renderPortal();
  }
  function tutupPortal() {
    portalTerbuka = false;
    $('#portal').hidden = true;
    document.body.classList.remove('kunci');
    formItem = null;
    terapkanTema(site().tema);
  }
  function siapkanDraft() {
    draft = BAGIAN_SITUS.includes(tabPortal) ? salin(site()[tabPortal]) : null;
  }

  // ---- akses path "a.b.0.c" ----
  function ambil(obj, path) { return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj); }
  function setel(obj, path, nilai) {
    const k = path.split('.');
    let o = obj;
    for (let i = 0; i < k.length - 1; i++) o = o[k[i]];
    o[k[k.length - 1]] = nilai;
  }
  const nilaiDraft = (p) => { const v = ambil(draft, p); return v == null ? '' : v; };

  // ---- pembuat field ----
  const fTeks = (l, p, ph = '', bantu = '') => `<label class="fld"><span>${l}</span><input data-p="${p}" value="${esc(nilaiDraft(p))}" placeholder="${esc(ph)}">${bantu ? `<small>${bantu}</small>` : ''}</label>`;
  const fArea = (l, p, baris = 3, bantu = '') => `<label class="fld"><span>${l}</span><textarea data-p="${p}" rows="${baris}">${esc(nilaiDraft(p))}</textarea>${bantu ? `<small>${bantu}</small>` : ''}</label>`;
  const fPilih = (l, p, opsi) => `<label class="fld"><span>${l}</span><select data-p="${p}">${opsi.map(([v, t]) => `<option value="${esc(v)}" ${String(nilaiDraft(p)) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const fWarna = (l, p, bantu) => `<label class="fld warna"><span>${l}</span><div class="warna-baris"><input type="color" data-p="${p}" value="${esc(nilaiDraft(p))}"><input data-p="${p}" class="mono" value="${esc(nilaiDraft(p))}" maxlength="7" pattern="#[0-9A-Fa-f]{6}"></div>${bantu ? `<small>${bantu}</small>` : ''}</label>`;

  function aksiItem(p, i, n) {
    return `<div class="aksi-item">
      <button type="button" class="ikon-tbl" data-naik="${p}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Naikkan">↑</button>
      <button type="button" class="ikon-tbl" data-turun="${p}" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="Turunkan">↓</button>
      <button type="button" class="ikon-tbl bahaya" data-del="${p}" data-i="${i}" aria-label="Hapus">✕</button>
    </div>`;
  }
  function fDaftarTeks(l, p, ph = '') {
    const arr = nilaiDraft(p) || [];
    return `<div class="fld daftar"><span>${l}</span>
      ${arr.map((v, i) => `<div class="baris-daftar"><span class="nomor">${i + 1}</span><input data-p="${p}.${i}" value="${esc(v)}" placeholder="${esc(ph)}">${aksiItem(p, i, arr.length)}</div>`).join('')}
      <button type="button" class="tbl tbl-kecil tbl-garis" data-add="${p}" data-tpl='""'>+ Tambah</button></div>`;
  }
  function fDaftarObj(l, p, kolom, templat, label = 'Tambah') {
    const arr = nilaiDraft(p) || [];
    return `<div class="fld daftar"><span>${l}</span>
      ${arr.map((it, i) => `<div class="kartu-daftar"><div class="kd-kepala"><span class="nomor">${i + 1}</span>${aksiItem(p, i, arr.length)}</div>
        <div class="grid-fld">${kolom.map((k) => {
          const path = `${p}.${i}.${k.k}`;
          const v = it[k.k] == null ? '' : it[k.k];
          if (k.t === 'area') return `<label class="fld penuh"><span>${k.l}</span><textarea data-p="${path}" rows="${k.r || 2}">${esc(v)}</textarea></label>`;
          if (k.t === 'pilih') return `<label class="fld"><span>${k.l}</span><select data-p="${path}" data-num="${k.num ? 1 : ''}">${k.o.map(([ov, ot]) => `<option value="${esc(ov)}" ${String(v) === String(ov) ? 'selected' : ''}>${esc(ot)}</option>`).join('')}</select></label>`;
          return `<label class="fld ${k.penuh ? 'penuh' : ''}"><span>${k.l}</span><input data-p="${path}" value="${esc(v)}"></label>`;
        }).join('')}</div></div>`).join('')}
      <button type="button" class="tbl tbl-kecil tbl-garis" data-add="${p}" data-tpl='${esc(JSON.stringify(templat))}'>+ ${label}</button></div>`;
  }
  const tombolSimpan = (teks = 'Simpan & Publikasikan') => `<div class="bilah-simpan"><span class="redup">Perubahan baru tampil di website setelah disimpan.</span><div><button type="button" class="tbl tbl-garis" data-batal>Batalkan</button><button type="button" class="tbl tbl-utama" data-simpan>${teks}</button></div></div>`;

  // ---- isi tiap tab ----
  function tabIdentitas() {
    return `<h2>Identitas &amp; Redaksi</h2><p class="redup">Nama lembaga, tagline, teks sambutan Hero, kutipan sastra, dan informasi kontak di footer.</p>
      <div class="grid-fld">
        ${fTeks('Nama lembaga', 'nama')}
        ${fTeks('Tagline resmi', 'tagline')}
        <div class="penuh">${fTeks('Kepanjangan', 'kepanjangan')}</div>
        <div class="penuh">${fArea('Teks sambutan Hero (Beranda)', 'sambutan', 4)}</div>
        <div class="penuh">${fArea('Kutipan sastra', 'kutipan.teks', 2)}</div>
        ${fTeks('Sumber kutipan', 'kutipan.sumber')}
        ${fTeks('URL / path logo resmi (opsional)', 'logoUrl', 'assets/logo.png', 'Kosongkan untuk memakai logo SVG bawaan. Unggah logo ke folder <code>assets/</code> lalu isi <code>assets/logo.png</code>.')}
        <div class="penuh">${fArea('Alamat sekretariat (footer)', 'alamat', 2)}</div>
        ${fTeks('Email', 'email', 'nama@email.com')}
        ${fTeks('Instagram', 'instagram', '@akun_instagram')}
        ${fTeks('Telepon / WhatsApp', 'telepon', '08xx-xxxx-xxxx')}
      </div>
      ${fDaftarObj('Daftar Program Studi (filter direktori)', 'prodi', [{ k: 'kode', l: 'Kode' }, { k: 'nama', l: 'Nama program studi' }], { kode: '', nama: '' }, 'Tambah prodi')}
      ${tombolSimpan()}`;
  }

  function tabTema() {
    return `<h2>Tampilan &amp; Tema Warna</h2><p class="redup">Pratinjau langsung diterapkan pada website di belakang portal ini. Simpan untuk menerapkannya ke semua perangkat.</p>
      <div class="grid-fld">
        ${fWarna('Latar utama (krem kertas)', 'latar')}
        ${fWarna('Teks & kontras (hitam arang)', 'teks')}
        ${fWarna('Aksen utama (oranye)', 'oranye')}
        ${fWarna('Aksen emas', 'emas')}
        ${fWarna('Aksen hijau zamrud', 'hijau')}
        <label class="fld"><span>Skala ukuran font: <strong id="label-skala">${esc(draft.skalaFont)}%</strong></span><input type="range" min="85" max="125" step="5" data-p="skalaFont" data-num="1" value="${esc(draft.skalaFont)}"></label>
      </div>
      <div class="pratinjau-warna">${['latar', 'teks', 'oranye', 'emas', 'hijau'].map((k) => `<span style="background:${esc(draft[k])}"></span>`).join('')}</div>
      <button type="button" class="tbl tbl-kecil tbl-garis" data-tema-bawaan>Kembalikan warna bawaan</button>
      ${tombolSimpan('Simpan Tema')}`;
  }

  function tabProfil() {
    return `<h2>Profil &amp; Sejarah</h2>
      ${fArea('Visi', 'visi', 3)}
      ${fDaftarTeks('Misi', 'misi', 'Poin misi…')}
      ${fDaftarObj('Filosofi logo', 'filosofiLogo', [{ k: 'simbol', l: 'Unsur / simbol' }, { k: 'makna', l: 'Makna', t: 'area' }], { simbol: '', makna: '' }, 'Tambah unsur')}
      ${fDaftarObj('Struktur kepengurusan', 'struktur', [{ k: 'jabatan', l: 'Jabatan' }, { k: 'nama', l: 'Nama' }, { k: 'tingkat', l: 'Tingkat bagan', t: 'pilih', num: true, o: [[1, '1 — Pimpinan'], [2, '2 — Pengurus inti'], [3, '3 — Koordinator / bidang']] }], { jabatan: '', nama: '', tingkat: 3 }, 'Tambah jabatan')}
      ${fDaftarObj('Linimasa sejarah', 'sejarah', [{ k: 'tahun', l: 'Tahun / masa' }, { k: 'judul', l: 'Judul peristiwa' }, { k: 'isi', l: 'Keterangan', t: 'area' }], { tahun: '', judul: '', isi: '' }, 'Tambah peristiwa')}
      ${tombolSimpan()}`;
  }

  function tabDivisi() {
    if (!draft.length) return `<h2>Manajemen Divisi</h2>${kosong('Tidak ada divisi')}`;
    divEdit = Math.min(divEdit, draft.length - 1);
    const p = `${divEdit}`;
    const nama = draft.map((d, i) => `<button type="button" class="chip ${i === divEdit ? 'aktif' : ''}" data-pilih-div="${i}">${esc(d.nama || 'Divisi ' + (i + 1))}</button>`).join('');
    return `<h2>Manajemen 5 Divisi</h2>
      <div class="chips">${nama}</div>
      <div class="grid-fld">
        ${fTeks('Nama divisi', p + '.nama')}
        ${fTeks('Bidang', p + '.bidang', 'Divisi Sastra')}
        ${fTeks('Koordinator', p + '.koordinator')}
        ${fPilih('Warna aksen', p + '.aksen', [['oranye', 'Oranye'], ['emas', 'Emas'], ['hijau', 'Hijau zamrud'], ['arang', 'Hitam arang']])}
        ${fPilih('Ikon', p + '.ikon', [['pena', 'Pena (sastra)'], ['topeng', 'Topeng (teater)'], ['musik', 'Not (musik)'], ['kipas', 'Kipas (tari)'], ['kuas', 'Kuas (artistik)']])}
        ${fTeks('ID (tautan & relasi anggota)', p + '.id', '', 'Jangan diubah bila sudah ada anggota terhubung.')}
        <div class="penuh">${fArea('Makna filosofis nama', p + '.makna', 2)}</div>
        <div class="penuh">${fArea('Deskripsi', p + '.deskripsi', 3)}</div>
      </div>
      ${fDaftarTeks('Fokus garapan', p + '.fokus', 'mis. Puisi')}
      ${fDaftarTeks('Program kerja', p + '.proker', 'mis. Malam Sastra bulanan')}
      ${tombolSimpan('Simpan Semua Divisi')}`;
  }

  function opsiDivisi() { return site().divisi.map((d) => [d.id, d.nama]); }
  function opsiProdi() { return (site().identitas.prodi || []).map((p) => [p.kode, `${p.kode} — ${p.nama}`]); }

  function tabAnggota() {
    if (formItem && formItem.koleksi === 'anggota') return formAnggota();
    const q = cariPortal.anggota.toLowerCase();
    const daftar = urutAng(St.state.anggota.filter((a) => !q || (a.nama + ' ' + a.nra).toLowerCase().includes(q)));
    return `<div class="kepala-tab"><div><h2>Data Anggota</h2><p class="redup">${St.state.anggota.length} anggota tersimpan. NRA harus unik.</p></div><button type="button" class="tbl tbl-utama" data-baru="anggota">+ Tambah Anggota</button></div>
      <label class="cari"><input type="search" data-cari-portal="anggota" value="${esc(cariPortal.anggota)}" placeholder="Cari nama atau NRA…"></label>
      <div class="tabel-wrap"><table class="tabel"><thead><tr><th>NRA</th><th>Nama</th><th>Divisi</th><th>Prodi</th><th>Angk.</th><th>Status</th><th></th></tr></thead><tbody>
      ${daftar.map((a) => { const d = divisiById(a.divisi); return `<tr><td class="mono">${esc(a.nra)}</td><td><strong>${esc(a.nama)}</strong><br><small class="redup">${esc(a.jabatan)}</small></td><td>${esc(d ? d.nama : '—')}</td><td>${esc(a.prodi)}</td><td>${esc(a.angkatan)}</td><td><span class="label-status" data-status="${esc(a.status)}">${esc(a.status)}</span></td>
        <td class="aksi"><button type="button" class="tbl tbl-kecil tbl-garis" data-edit="anggota" data-id="${esc(a.id)}">Edit</button><button type="button" class="tbl tbl-kecil tbl-bahaya" data-hapus="anggota" data-id="${esc(a.id)}">Hapus</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="redup tengah">Belum ada data.</td></tr>'}
      </tbody></table></div>`;
  }

  function formAnggota() {
    const a = formItem.data;
    const opsi = (arr, v) => arr.map(([ov, ot]) => `<option value="${esc(ov)}" ${String(v) === String(ov) ? 'selected' : ''}>${esc(ot)}</option>`).join('');
    return `<form class="form-item" data-form="anggota" novalidate>
      <div class="kepala-tab"><h2>${a.id ? 'Edit' : 'Tambah'} Anggota</h2><button type="button" class="tbl tbl-garis" data-tutup-form>← Kembali</button></div>
      <div class="grid-fld">
        <label class="fld"><span>NRA (Nomor Registrasi Anggota) *</span><input name="nra" required value="${esc(a.nra)}" placeholder="AKS.2025.001" class="mono"></label>
        <label class="fld"><span>Nama lengkap *</span><input name="nama" required value="${esc(a.nama)}"></label>
        <label class="fld"><span>Program studi</span><select name="prodi">${opsi(opsiProdi(), a.prodi)}</select></label>
        <label class="fld"><span>Angkatan</span><input name="angkatan" inputmode="numeric" maxlength="4" value="${esc(a.angkatan)}" placeholder="${new Date().getFullYear()}"></label>
        <label class="fld"><span>Divisi</span><select name="divisi">${opsi(opsiDivisi(), a.divisi)}</select></label>
        <label class="fld"><span>Jabatan</span><input name="jabatan" value="${esc(a.jabatan || 'Anggota')}" list="daftar-jabatan"><datalist id="daftar-jabatan"><option>Anggota</option><option>Koordinator</option><option>Ketua Umum</option><option>Sekretaris Umum</option><option>Bendahara Umum</option></datalist></label>
        <label class="fld"><span>Status</span><select name="status">${opsi(STATUS.map((s) => [s, s]), a.status || 'Aktif')}</select></label>
      </div>
      <p class="pesan-form" id="pesan-form"></p>
      <div class="bilah-simpan"><span></span><div><button type="button" class="tbl tbl-garis" data-tutup-form>Batal</button><button type="submit" class="tbl tbl-utama">Simpan Anggota</button></div></div>
    </form>`;
  }

  function tabPublikasi() {
    if (formItem && formItem.koleksi === 'publikasi') return formPublikasi();
    const q = cariPortal.publikasi.toLowerCase();
    const daftar = urutPub().filter((p) => !q || (p.judul + ' ' + p.penulis + ' ' + p.kategori).toLowerCase().includes(q));
    return `<div class="kepala-tab"><div><h2>Publikasi &amp; Karya</h2><p class="redup">Berita, agenda, dokumentasi, dan karya sastra.</p></div><button type="button" class="tbl tbl-utama" data-baru="publikasi">+ Tulis Publikasi</button></div>
      <label class="cari"><input type="search" data-cari-portal="publikasi" value="${esc(cariPortal.publikasi)}" placeholder="Cari judul, penulis, kategori…"></label>
      <div class="tabel-wrap"><table class="tabel"><thead><tr><th>Tanggal</th><th>Judul</th><th>Kategori</th><th>Penulis</th><th></th></tr></thead><tbody>
      ${daftar.map((p) => `<tr><td class="nowrap">${esc(tgl(p.tanggal))}</td><td><strong>${esc(p.judul)}</strong></td><td><span class="label-kat" data-kat="${esc(p.kategori)}">${esc(p.kategori)}</span></td><td>${esc(p.penulis)}</td>
        <td class="aksi"><button type="button" class="tbl tbl-kecil tbl-garis" data-edit="publikasi" data-id="${esc(p.id)}">Edit</button><button type="button" class="tbl tbl-kecil tbl-bahaya" data-hapus="publikasi" data-id="${esc(p.id)}">Hapus</button></td></tr>`).join('') || '<tr><td colspan="5" class="redup tengah">Belum ada publikasi.</td></tr>'}
      </tbody></table></div>`;
  }

  function formPublikasi() {
    const p = formItem.data;
    const opsi = (arr, v) => arr.map(([ov, ot]) => `<option value="${esc(ov)}" ${String(v) === String(ov) ? 'selected' : ''}>${esc(ot)}</option>`).join('');
    return `<form class="form-item" data-form="publikasi" novalidate>
      <div class="kepala-tab"><h2>${p.id ? 'Edit' : 'Tulis'} Publikasi</h2><button type="button" class="tbl tbl-garis" data-tutup-form>← Kembali</button></div>
      <div class="grid-fld">
        <label class="fld"><span>Kategori</span><select name="kategori" id="pilih-kategori">${opsi(KATEGORI.map((k) => [k, k]), p.kategori)}</select></label>
        <label class="fld"><span>Tanggal *</span><input type="date" name="tanggal" required value="${esc(p.tanggal)}"></label>
        <label class="fld penuh"><span>Judul *</span><input name="judul" required value="${esc(p.judul)}"></label>
        <label class="fld"><span>Penulis / sumber</span><input name="penulis" value="${esc(p.penulis)}"></label>
        <label class="fld"><span>Divisi terkait</span><select name="divisi"><option value="">— Lembaga (umum) —</option>${opsi(opsiDivisi(), p.divisi)}</select></label>
        <label class="fld khusus-agenda"><span>Lokasi (agenda)</span><input name="lokasi" value="${esc(p.lokasi)}"></label>
        <label class="fld khusus-agenda"><span>Waktu (agenda)</span><input name="waktu" value="${esc(p.waktu)}" placeholder="19.30 WITA"></label>
        <label class="fld penuh"><span>URL gambar sampul (opsional)</span><input name="gambar" value="${esc(p.gambar)}" placeholder="https://… atau assets/foto.jpg"><small>Gunakan tautan gambar publik (mis. dari Google Drive yang dibagikan, Imgur) atau unggah ke folder <code>assets/</code>.</small></label>
        <label class="fld penuh"><span>Ringkasan (tampil di kartu)</span><textarea name="ringkasan" rows="2">${esc(p.ringkasan)}</textarea></label>
        <label class="fld penuh"><span>Isi lengkap *</span><textarea name="isi" rows="12" required class="isi-panjang">${esc(p.isi)}</textarea><small>Pisahkan paragraf/bait dengan satu baris kosong. Baris baru di dalam bait puisi tetap dipertahankan.</small></label>
      </div>
      <p class="pesan-form" id="pesan-form"></p>
      <div class="bilah-simpan"><span></span><div><button type="button" class="tbl tbl-garis" data-tutup-form>Batal</button><button type="submit" class="tbl tbl-utama">Simpan Publikasi</button></div></div>
    </form>`;
  }

  function tabSistem() {
    const S = St.state;
    const cloud = S.mode === 'cloud';
    return `<h2>Sinkronisasi &amp; Cadangan</h2>
      <div class="kartu status-kartu ${cloud ? 'ok' : 'lokal'}">
        <strong>${cloud ? '● Terhubung ke Firebase Cloud Firestore' : '● Mode Lokal (belum tersinkron)'}</strong>
        <p>${cloud
          ? `Proyek <code>${esc(St.projectId())}</code>. Setiap perubahan tersimpan ke Cloud dan langsung diterima semua perangkat yang membuka website.${S.galat ? `<br><span class="teks-bahaya">Galat: ${esc(S.galat)}</span>` : ''}`
          : `${esc(S.alasanLokal)} Data hanya tersimpan di browser ini. Isi <code>js/config.js</code> dengan kredensial Firebase untuk mengaktifkan sinkronisasi multi-perangkat (lihat README).`}</p>
        <p class="redup">Anggota: ${S.anggota.length} · Publikasi: ${S.publikasi.length}${S.diperbarui ? ` · Terakhir diperbarui: ${esc(S.diperbarui.toLocaleString('id-ID'))}` : ''}</p>
      </div>
      <div class="grid-kartu-aksi">
        <div class="kartu"><h3>Isi data contoh</h3><p class="redup">${cloud ? 'Mengunggah identitas, profil, 5 divisi, anggota & publikasi contoh ke Cloud. Cocok untuk inisialisasi pertama kali. Data dengan ID sama akan ditimpa.' : 'Mengembalikan seluruh data di perangkat ini ke data contoh bawaan.'}</p>
          <button type="button" class="tbl tbl-garis" data-aksi="contoh">${cloud ? 'Unggah Data Contoh ke Cloud' : 'Pulihkan Data Contoh'}</button></div>
        <div class="kartu"><h3>Ekspor cadangan</h3><p class="redup">Unduh seluruh data (situs, anggota, publikasi) sebagai berkas JSON.</p>
          <button type="button" class="tbl tbl-garis" data-aksi="ekspor">Unduh Cadangan JSON</button></div>
        <div class="kartu"><h3>Impor cadangan</h3><p class="redup">${cloud ? 'Unggah berkas JSON ke Cloud. Cara pindah data dari mode lokal: ekspor di mode lokal, aktifkan Firebase, lalu impor di sini.' : 'Ganti data di perangkat ini dengan isi berkas JSON.'}</p>
          <label class="tbl tbl-garis"><input type="file" accept="application/json,.json" data-aksi="impor" hidden>Pilih Berkas JSON…</label></div>
      </div>`;
  }

  function formLogin() {
    const cloud = St.state.mode === 'cloud';
    return `<div class="login">
      <div class="login-kartu">
        ${logo('logo-login')}
        <h2>Portal Pengurus</h2>
        <p class="redup">${cloud ? 'Masuk dengan akun pengurus yang terdaftar di Firebase Authentication.' : 'Mode lokal aktif — gunakan kata sandi mode lokal dari <code>js/config.js</code>.'}</p>
        <form id="form-login">
          ${cloud ? '<label class="fld"><span>Email</span><input type="email" name="email" required autocomplete="username"></label>' : ''}
          <label class="fld"><span>Kata sandi</span><input type="password" name="sandi" required autocomplete="current-password"></label>
          <p class="pesan-form" id="pesan-login"></p>
          <button class="tbl tbl-utama penuh" type="submit">Masuk</button>
          ${cloud ? '<button type="button" class="tautan-tombol" data-reset-sandi>Lupa kata sandi?</button>' : ''}
        </form>
        ${St.state.user && !St.isPengurus() ? `<p class="teks-bahaya">Akun <strong>${esc(St.state.user.email)}</strong> bukan pengurus terdaftar. <button type="button" class="tautan-tombol" data-keluar>Keluar</button></p>` : ''}
      </div>
    </div>`;
  }

  function renderPortal() {
    const S = St.state;
    $('#portal-brand').innerHTML = `${logo('logo-nav')}<div><strong>Portal Pengurus</strong><small>${esc(site().identitas.nama)}</small></div>`;
    const masuk = St.isPengurus();
    $('#portal-akun').innerHTML = masuk ? `<span class="status-sync ${S.mode === 'cloud' ? 'ok' : 'lokal'}"><i></i>${S.mode === 'cloud' ? 'Cloud' : 'Lokal'}</span><span class="email-akun">${esc(S.user.email)}</span><button type="button" class="tbl tbl-kecil tbl-garis-terang" data-keluar>Keluar</button>` : '';
    sidikUser = masuk ? S.user.email : null;
    if (!masuk) { $('#portal-badan').innerHTML = formLogin(); return; }
    $('#portal-badan').innerHTML = `
      <nav class="portal-tab" aria-label="Bagian portal">${TAB.map(([id, l, ik]) => `<button type="button" data-tab="${id}" class="${id === tabPortal ? 'aktif' : ''}">${ikon(ik)}<span>${l}</span></button>`).join('')}</nav>
      <section class="portal-isi" id="portal-isi"></section>`;
    renderIsiPortal();
  }

  function renderIsiPortal() {
    const el = $('#portal-isi');
    if (!el) return;
    const fn = { identitas: tabIdentitas, tema: tabTema, profil: tabProfil, divisi: tabDivisi, anggota: tabAnggota, publikasi: tabPublikasi, sistem: tabSistem }[tabPortal];
    el.innerHTML = fn();
    const kat = $('#pilih-kategori');
    if (kat) { const ubah = () => $$('.khusus-agenda').forEach((x) => { x.hidden = kat.value !== 'Agenda'; }); kat.addEventListener('change', ubah); ubah(); }
  }

  // Saat data berubah dari Cloud ketika portal terbuka
  function segarkanPortal() {
    const masuk = St.isPengurus();
    if ((masuk ? St.state.user.email : null) !== sidikUser) { siapkanDraft(); renderPortal(); return; }
    if (!masuk) return;
    $('#portal-brand').innerHTML = `${logo('logo-nav')}<div><strong>Portal Pengurus</strong><small>${esc(site().identitas.nama)}</small></div>`;
    const ae = document.activeElement;
    const sedangKetik = ae && $('#portal-isi') && $('#portal-isi').contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName);
    if (['anggota', 'publikasi', 'sistem'].includes(tabPortal) && !formItem && !sedangKetik) renderIsiPortal();
  }

  async function simpanDraft() {
    const tombol = $('[data-simpan]');
    if (tombol) { tombol.disabled = true; tombol.textContent = 'Menyimpan…'; }
    try {
      if (tabPortal === 'divisi') {
        const ids = draft.map((d) => d.id);
        if (ids.some((x) => !x) || new Set(ids).size !== ids.length) throw new Error('Setiap divisi wajib punya ID unik.');
      }
      if (tabPortal === 'tema') {
        const salah = ['latar', 'teks', 'oranye', 'emas', 'hijau'].find((k) => !/^#[0-9a-f]{6}$/i.test(draft[k]));
        if (salah) throw new Error(`Kode warna "${salah}" tidak valid (format #RRGGBB).`);
      }
      hasilSimpan(await St.simpanSitus(tabPortal, draft));
      siapkanDraft();
      renderIsiPortal();
    } catch (e) {
      toast(e.message, 'galat');
      if (tombol) { tombol.disabled = false; tombol.textContent = 'Coba Simpan Lagi'; }
    }
  }

  async function kirimForm(form) {
    const koleksi = form.dataset.form;
    const fd = Object.fromEntries(new FormData(form).entries());
    Object.keys(fd).forEach((k) => { fd[k] = String(fd[k]).trim(); });
    const pesan = $('#pesan-form');
    const salahkan = (m) => { pesan.textContent = m; pesan.classList.add('galat'); };
    if (koleksi === 'anggota') {
      fd.nra = fd.nra.toUpperCase();
      if (!fd.nra || !fd.nama) return salahkan('NRA dan nama wajib diisi.');
      if (fd.angkatan && !/^\d{4}$/.test(fd.angkatan)) return salahkan('Angkatan harus 4 digit tahun, mis. 2025.');
      const ganda = St.state.anggota.find((a) => String(a.nra).toUpperCase() === fd.nra && a.id !== formItem.data.id);
      if (ganda) return salahkan(`NRA ${fd.nra} sudah dipakai oleh ${ganda.nama}.`);
    } else {
      if (!fd.judul || !fd.tanggal || !fd.isi) return salahkan('Judul, tanggal, dan isi wajib diisi.');
      if (fd.kategori !== 'Agenda') { fd.lokasi = ''; fd.waktu = ''; }
      if (!fd.ringkasan) fd.ringkasan = fd.isi.replace(/\s+/g, ' ').slice(0, 140) + (fd.isi.length > 140 ? '…' : '');
    }
    const tombol = form.querySelector('[type="submit"]');
    tombol.disabled = true; tombol.textContent = 'Menyimpan…';
    try {
      const r = await St.simpanItem(koleksi, { ...fd, id: formItem.data.id || undefined });
      hasilSimpan(r);
      formItem = null;
      renderIsiPortal();
    } catch (e) {
      salahkan(e.message);
      tombol.disabled = false; tombol.textContent = 'Coba Simpan Lagi';
    }
  }

  function unduh(nama, isi) {
    const blob = new Blob([isi], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = nama;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // Tombol dua langkah (tanpa dialog browser)
  function konfirmasi(tombol, teks = 'Yakin?') {
    if (tombol.dataset.siap === '1') return true;
    const asli = tombol.textContent;
    tombol.dataset.siap = '1'; tombol.textContent = teks; tombol.classList.add('siaga');
    setTimeout(() => { if (tombol.isConnected) { tombol.dataset.siap = ''; tombol.textContent = asli; tombol.classList.remove('siaga'); } }, 3500);
    return false;
  }

  /* ---------------- EVENT ---------------- */
  function pasangEvent() {
    window.addEventListener('hashchange', rute);

    $('#burger').addEventListener('click', () => {
      const buka = $('#menu').classList.toggle('buka');
      $('#burger').setAttribute('aria-expanded', String(buka));
    });
    window.addEventListener('scroll', () => $('#nav').classList.toggle('bergulir', window.scrollY > 8), { passive: true });

    document.addEventListener('click', (e) => {
      const t = e.target;
      const bukaP = t.closest('[data-buka-portal]');
      if (bukaP) { bukaPortal(); return; }
      const pub = t.closest('[data-buka-pub]');
      if (pub && !t.closest('#portal')) { bukaPub(pub.dataset.bukaPub); return; }
      if (t.closest('[data-tutup-modal]')) { tutupModal(); return; }
      const div = t.closest('[data-divisi]');
      if (div) { history.replaceState(null, '', '#/divisi/' + div.dataset.divisi); divAktif = div.dataset.divisi; renderDivisi(); $('#panel-divisi').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
      const fd = t.closest('[data-filter-divisi]');
      if (fd) { Object.assign(filterAng, { q: '', div: fd.dataset.filterDivisi, prodi: '', angk: '', status: '' }); return; }
      const kat = t.closest('#karya-filter [data-kat]');
      if (kat) { filterKarya.kat = kat.dataset.kat; renderKarya(); return; }
      const tm = t.closest('[data-tampil]');
      if (tm) { filterAng.mode = tm.dataset.tampil; renderAnggota(); }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('#modal').hidden) tutupModal();
        else if (portalTerbuka) tutupPortal();
        else tutupMenu();
      }
      if (e.key === 'Enter' && e.target.matches('[data-buka-pub]')) bukaPub(e.target.dataset.bukaPub);
    });

    $('#karya-cari').addEventListener('input', (e) => { filterKarya.q = e.target.value; renderKarya(); });
    $('#ang-cari').addEventListener('input', (e) => { filterAng.q = e.target.value; renderHasilAnggota(); });
    [['#ang-div', 'div'], ['#ang-prodi', 'prodi'], ['#ang-angk', 'angk'], ['#ang-status', 'status']].forEach(([s, k]) =>
      $(s).addEventListener('change', (e) => { filterAng[k] = e.target.value; renderHasilAnggota(); }));

    /* ----- Portal ----- */
    $('#portal-tutup').addEventListener('click', tutupPortal);
    const portal = $('#portal');

    portal.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target;
      if (f.id === 'form-login') {
        const pesan = $('#pesan-login');
        const tombol = f.querySelector('[type="submit"]');
        tombol.disabled = true; tombol.textContent = 'Memeriksa…'; pesan.textContent = '';
        try {
          await St.masuk(f.email ? f.email.value : '', f.sandi.value);
          if (St.state.mode === 'lokal') { siapkanDraft(); renderPortal(); }
          toast('Selamat datang di Portal Pengurus.', 'sukses');
        } catch (err) {
          pesan.textContent = err.message; pesan.classList.add('galat');
          tombol.disabled = false; tombol.textContent = 'Masuk';
        }
        return;
      }
      if (f.dataset.form) kirimForm(f);
    });

    portal.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.cariPortal) { cariPortal[el.dataset.cariPortal] = el.value; const pos = el.selectionStart; renderIsiPortal(); const baru = $(`[data-cari-portal="${el.dataset.cariPortal}"]`); baru.focus(); baru.setSelectionRange(pos, pos); return; }
      const p = el.dataset.p;
      if (!p || !draft) return;
      let v = el.value;
      if (el.dataset.num) v = Number(v);
      if (el.type === 'color') v = v.toUpperCase();
      setel(draft, p, v);
      // sinkronkan pasangan input warna
      $$(`[data-p="${p}"]`, portal).forEach((x) => { if (x !== el && /^#[0-9a-f]{6}$/i.test(v)) x.value = el.type === 'color' ? v : v.toLowerCase(); });
      if (tabPortal === 'tema') {
        terapkanTema(draft);
        if (p === 'skalaFont') $('#label-skala').textContent = v + '%';
        const pw = $('.pratinjau-warna'); if (pw) pw.innerHTML = ['latar', 'teks', 'oranye', 'emas', 'hijau'].map((k) => `<span style="background:${esc(draft[k])}"></span>`).join('');
      }
      if (tabPortal === 'divisi' && p.endsWith('.nama')) { const c = $(`[data-pilih-div="${divEdit}"]`); if (c) c.textContent = v || 'Divisi'; }
    });
    portal.addEventListener('change', async (e) => {
      const el = e.target;
      if (el.dataset.aksi === 'impor' && el.files[0]) {
        try {
          const obj = JSON.parse(await el.files[0].text());
          const n = await St.impor(obj);
          toast(`Impor selesai: ${n} entri diproses.`, 'sukses');
          siapkanDraft(); renderIsiPortal();
        } catch (err) { toast('Impor gagal: ' + err.message, 'galat'); }
        el.value = '';
      }
    });

    portal.addEventListener('click', async (e) => {
      const t = e.target.closest('button, [data-tab]');
      if (!t) return;
      const d = t.dataset;
      if (d.keluar !== undefined) { await St.keluar(); tabPortal = 'identitas'; formItem = null; renderPortal(); toast('Anda telah keluar.'); return; }
      if (d.resetSandi !== undefined) {
        const email = ($('#form-login [name="email"]') || {}).value || '';
        const pesan = $('#pesan-login');
        if (!email) { pesan.textContent = 'Isi email terlebih dahulu.'; pesan.classList.add('galat'); return; }
        try { await St.resetSandi(email); pesan.textContent = 'Tautan reset kata sandi dikirim ke email.'; pesan.classList.remove('galat'); }
        catch (err) { pesan.textContent = err.message; pesan.classList.add('galat'); }
        return;
      }
      if (d.tab) { tabPortal = d.tab; formItem = null; terapkanTema(site().tema); siapkanDraft(); $$('.portal-tab button').forEach((b) => b.classList.toggle('aktif', b.dataset.tab === tabPortal)); renderIsiPortal(); $('#portal-isi').scrollTop = 0; return; }
      if (d.add) { ambil(draft, d.add).push(JSON.parse(d.tpl)); renderIsiPortal(); return; }
      if (d.del) { ambil(draft, d.del).splice(Number(d.i), 1); renderIsiPortal(); return; }
      if (d.naik || d.turun) {
        const arr = ambil(draft, d.naik || d.turun); const i = Number(d.i); const j = d.naik ? i - 1 : i + 1;
        [arr[i], arr[j]] = [arr[j], arr[i]]; renderIsiPortal(); return;
      }
      if (d.pilihDiv !== undefined) { divEdit = Number(d.pilihDiv); renderIsiPortal(); return; }
      if (d.simpan !== undefined) { simpanDraft(); return; }
      if (d.batal !== undefined) { siapkanDraft(); terapkanTema(site().tema); renderIsiPortal(); toast('Perubahan dibatalkan.'); return; }
      if (d.temaBawaan !== undefined) { Object.assign(draft, St.dataAwal().site.tema); terapkanTema(draft); renderIsiPortal(); return; }
      if (d.baru) {
        formItem = { koleksi: d.baru, data: d.baru === 'anggota'
          ? { nra: '', nama: '', prodi: (opsiProdi()[0] || [''])[0], angkatan: String(new Date().getFullYear()), divisi: (opsiDivisi()[0] || [''])[0], jabatan: 'Anggota', status: 'Aktif' }
          : { kategori: 'Berita', judul: '', penulis: '', tanggal: hariIni(), divisi: '', lokasi: '', waktu: '', gambar: '', ringkasan: '', isi: '' } };
        renderIsiPortal(); $('#portal-isi').scrollTop = 0; return;
      }
      if (d.edit) { const it = St.state[d.edit].find((x) => x.id === d.id); if (it) { formItem = { koleksi: d.edit, data: salin(it) }; renderIsiPortal(); $('#portal-isi').scrollTop = 0; } return; }
      if (d.tutupForm !== undefined) { formItem = null; renderIsiPortal(); return; }
      if (d.hapus) {
        if (!konfirmasi(t, 'Yakin hapus?')) return;
        try { hasilSimpan(await St.hapusItem(d.hapus, d.id)); renderIsiPortal(); } catch (err) { toast(err.message, 'galat'); }
        return;
      }
      if (d.aksi === 'ekspor') { unduh(`aksara-fipunm-cadangan-${hariIni()}.json`, JSON.stringify(St.ekspor(), null, 2)); return; }
      if (d.aksi === 'contoh') {
        if (!konfirmasi(t, 'Klik sekali lagi untuk melanjutkan')) return;
        t.disabled = true;
        try { const n = await St.isiDataContoh(); toast(`Data contoh dimuat (${n} entri).`, 'sukses'); siapkanDraft(); renderIsiPortal(); }
        catch (err) { toast(err.message, 'galat'); t.disabled = false; }
      }
    });
  }

  /* ---------------- MULAI ---------------- */
  pasangEvent();
  St.dengar(() => { renderSemua(); if (portalTerbuka) segarkanPortal(); });
  renderSemua();
  rute();
  St.init();
})();
