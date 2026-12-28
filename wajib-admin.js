/* Menu "Wajib Retribusi" di aplikasi E-Retribusi (Admin DLH dan Operator Kecamatan):
   memverifikasi pendaftar objek, bukti bayar, permohonan layanan, mengatur ulang kata sandi, dan info pembayaran.
   Berkas ini dimuat oleh index.html dan memakai fungsi umum aplikasi (S, $, esc, rp, modal, closeModal, toast, jalan, kepala, ico). */
(function () {
  'use strict';
  var ER = window.ER; if (!ER) return;
  var S = ER.S, $ = ER.$, esc = ER.esc, rp = ER.rp, modal = ER.modal, closeModal = ER.closeModal, toast = ER.toast, jalan = ER.jalan, kepala = ER.kepala, tglID = ER.tglID, keluarLokal = ER.keluarLokal, go = ER.go;
  var URL_W = 'https://crwbrcnlgelcaggbckte.supabase.co/functions/v1/wajib';
  var IK = '<svg class="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/></svg>';
  var W = { tab: 'klaim', status: 'menunggu', n: null };
  function boleh() { return S.user && (S.user.role === 'ADMIN' || S.user.role === 'KECAMATAN'); }
  function wapi(fn) {
    var a = Array.prototype.slice.call(arguments, 1);
    return fetch(URL_W, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: [S.token].concat(a) }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('Tidak dapat terhubung ke server.'); })
      .then(function (r) { if (r && r.ok) return r.data; if (r && r.expired) { keluarLokal(); throw new Error('Sesi berakhir, silakan masuk kembali.'); } throw new Error((r && r.error) || 'Server tidak merespons.'); });
  }
  function hp(h) { h = String(h || ''); return h.indexOf('62') === 0 ? '0' + h.slice(2) : h; }
  function wa(h) { return 'https://wa.me/' + String(h || '').replace(/\D/g, ''); }
  function tg(s) { var d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }

  /* ---------- tombol menu dan halaman ---------- */
  function pasang() {
    if ($('#btnWajib')) return;
    var b = document.createElement('button');
    b.className = 'sb-it'; b.id = 'btnWajib'; b.title = 'Wajib Retribusi'; b.setAttribute('aria-label', 'Wajib Retribusi'); b.hidden = true;
    b.innerHTML = IK + '<span class="lb">Wajib Retribusi</span><span id="wjDot" hidden style="position:absolute;top:4px;right:4px;min-width:17px;height:17px;border-radius:9px;background:#c0392b;color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;padding:0 4px"></span>';
    b.style.position = 'relative';
    var set = $('#btnSet'); set.parentNode.insertBefore(b, set);
    b.onclick = function () { go('wajib'); };
    var p = document.createElement('div'); p.id = 'pWajib'; p.className = 'page'; p.hidden = true; $('#pAkun').parentNode.appendChild(p);
  }
  /** Dipanggil di awal go() aplikasi: true = halaman ini yang ditangani. */
  window.ERWajib = { go: function (p) {
    var pg = $('#pWajib'), bt = $('#btnWajib');
    if (p !== 'wajib' || !boleh()) { if (pg) pg.hidden = true; if (bt) bt.classList.remove('on'); return false; }
    S.page = 'wajib'; document.body.classList.remove('hal-home'); document.body.setAttribute('data-hal', 'wajib');
    document.querySelectorAll('.page').forEach(function (x) { x.hidden = x.id !== 'pWajib'; });
    document.querySelectorAll('.nav button').forEach(function (x) { x.classList.remove('on'); });
    ['#btnSet', '#btnPub', '#btnKelola'].forEach(function (s) { var x = $(s); if (x) x.classList.remove('on'); });
    bt.classList.add('on'); if ($('#fabTrx')) $('#fabTrx').hidden = true;
    window.scrollTo(0, 0); halaman();
    return true;
  } };
  function cekPeran() {
    var bt = $('#btnWajib'); if (!bt) return;
    bt.hidden = !boleh();
    if (boleh()) hitung();
  }
  async function hitung() {
    try { W.n = await wapi('aRingkas'); var t = W.n.klaim + W.n.bukti + W.n.layanan, d = $('#wjDot'); d.textContent = t > 99 ? '99+' : t; d.hidden = !t; } catch (e) { /* abaikan: menu tetap dapat dibuka */ }
  }

  /* ---------- halaman ---------- */
  var TAB = [['klaim', 'Pendaftaran objek'], ['bukti', 'Bukti bayar'], ['layanan', 'Permohonan'], ['akun', 'Akun pemilik']];
  async function halaman() {
    var h = $('#pWajib'), n = W.n || {};
    if (W.tab === 'bayar' && !n.admin) W.tab = 'klaim';
    var tabs = TAB.concat(n.admin ? [['bayar', 'Info pembayaran']] : []);
    h.innerHTML = kepala('Wajib Retribusi', '<a class="btn" href="wajib/" target="_blank" rel="noopener">Buka aplikasi pemilik</a>') +
      '<div class="fcard" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' + tabs.map(function (t) {
        var c = t[0] === 'klaim' ? n.klaim : t[0] === 'bukti' ? n.bukti : t[0] === 'layanan' ? n.layanan : 0;
        return '<button class="btn' + (W.tab === t[0] ? ' primary' : '') + '" data-wt="' + t[0] + '">' + t[1] + (c ? ' <span style="background:#c0392b;color:#fff;border-radius:9px;padding:0 7px;font-size:11px;margin-left:4px">' + c + '</span>' : '') + '</button>';
      }).join('') +
      (W.tab === 'klaim' || W.tab === 'bukti' || W.tab === 'layanan' ? '<select id="wSt" style="margin-left:auto;max-width:220px">' + (W.tab === 'layanan' ? [['baru', 'Belum ditanggapi'], ['diproses', 'Diproses'], ['selesai', 'Selesai'], ['ditolak', 'Ditolak'], ['', 'Semua']] : W.tab === 'bukti' ? [['menunggu', 'Menunggu verifikasi'], ['diterima', 'Diterima'], ['ditolak', 'Ditolak'], ['', 'Semua']] : [['menunggu', 'Menunggu verifikasi'], ['disetujui', 'Disetujui'], ['ditolak', 'Ditolak'], ['', 'Semua']])
        .map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === W.status ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' : '') + '</div><div id="wIsi"><div class="tcard"><div class="empty">Memuat…</div></div></div>';
    h.querySelectorAll('[data-wt]').forEach(function (b) { b.onclick = function () { W.tab = b.dataset.wt; W.status = W.tab === 'layanan' ? 'baru' : 'menunggu'; halaman(); }; });
    if ($('#wSt')) $('#wSt').onchange = function () { W.status = this.value; isi(); };
    isi(); hitung();
  }
  function daftar(isi) { return '<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">' + isi.join('') + '</div>'; }
  function item(judul, sub, status, baris, aksi) {
    return '<div class="tcard" style="padding:16px;margin:0"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div style="min-width:0"><b style="font-size:15px">' + esc(judul) + '</b><div style="font-size:12.5px;color:#5f6f66">' + esc(sub) + '</div></div>' + pill(status) + '</div>' +
      '<div style="display:grid;grid-template-columns:96px 1fr;gap:5px 10px;font-size:13.5px;margin-top:12px">' + baris.filter(Boolean).map(function (r) { return '<span style="color:#5f6f66">' + r[0] + '</span><span style="word-break:break-word">' + r[1] + '</span>'; }).join('') + '</div>' +
      (aksi ? '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">' + aksi + '</div>' : '') + '</div>';
  }
  function kartu(baris) { return '<div class="tcard"><div class="tw"><table class="t tfull"><tbody>' + baris + '</tbody></table></div></div>'; }
  function pill(s) {
    var c = { aktif: '#14684d', menunggu: '#1d4ed8', baru: '#1d4ed8', diproses: '#a86b00', disetujui: '#14684d', diterima: '#14684d', selesai: '#14684d', ditolak: '#c0392b' }[s] || '#5f6f66';
    return '<span style="color:' + c + ';font-weight:700;font-size:12px;text-transform:capitalize">' + s + '</span>';
  }
  function kosong(t) { return '<div class="tcard"><div class="empty" style="padding:30px;text-align:center;color:#5f6f66">' + t + '</div></div>'; }
  async function isi() {
    var el = $('#wIsi'); if (!el) return;
    var t = W.tab;
    if (t === 'bayar') return isiBayar(el);
    if (t === 'akun') return isiAkun(el);
    var d = await jalan(function () { return wapi(t === 'klaim' ? 'aKlaim' : t === 'bukti' ? 'aBukti' : 'aLayanan', W.status); }); if (!d || W.tab !== t) return;
    if (!d.length) { el.innerHTML = kosong('Tidak ada data.'); return; }
    var kontak = function (x) { return '<b>' + esc(x.akun) + '</b> · <a href="' + wa(x.hp) + '" target="_blank" rel="noopener">' + hp(x.hp) + '</a>'; };
    if (t === 'klaim') el.innerHTML = daftar(d.map(function (k) {
      return item(k.objek, k.idObjek + ' · ' + k.kec, k.status, [['Diajukan', tg(k.dibuat)], ['Pemohon', kontak(k)], ['Sebagai', esc(k.namaPemilik) + ' (' + esc(k.hubungan) + ')'], k.catatan ? ['Catatan', esc(k.catatan)] : null, k.alasan ? ['Alasan', '<span style="color:#c0392b">' + esc(k.alasan) + '</span>'] : null, k.oleh ? ['Diputus oleh', esc(k.oleh)] : null],
        k.status === 'menunggu' ? '<button class="btn" data-kt="' + k.id + '">Tolak</button><button class="btn primary" data-ks="' + k.id + '">Setujui</button>' : k.status === 'disetujui' ? '<button class="btn" data-kt="' + k.id + '">Cabut akses</button>' : '');
    }));
    else if (t === 'bukti') el.innerHTML = daftar(d.map(function (b) {
      return item(b.objek, b.idObjek + ' · ' + b.kec, b.status, [['Periode', esc(b.label)], ['Jumlah', '<b>' + rp(b.jumlah) + '</b>'], ['Dibayar', tglID(b.tanggal) + ' · ' + esc(b.metode)], ['Pemohon', kontak(b)], ['Dikirim', tg(b.dibuat)], b.catatan ? ['Catatan', esc(b.catatan)] : null, b.noBukti ? ['Kuitansi', esc(b.noBukti)] : null, b.alasan ? ['Alasan', '<span style="color:#c0392b">' + esc(b.alasan) + '</span>'] : null],
        '<button class="btn' + (b.status === 'menunggu' ? ' primary' : '') + '" data-bf="' + b.id + '">' + (b.status === 'menunggu' ? 'Periksa bukti' : 'Lihat bukti') + '</button>');
    }));
    else el.innerHTML = daftar(d.map(function (l) {
      return item(l.jenis, l.objek + ' · ' + l.idObjek, l.status, [['Permohonan', esc(l.isi)], ['Pemohon', kontak(l)], ['Diajukan', tg(l.dibuat)], l.tanggapan ? ['Tanggapan', '<span style="color:#14684d">' + esc(l.tanggapan) + '</span>'] : null, l.oleh ? ['Oleh', esc(l.oleh)] : null],
        '<button class="btn primary" data-lj="' + l.id + '">Tanggapi</button>');
    }));
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ks) putusKlaim(b.dataset.ks, true);
      else if (b.dataset.kt) putusKlaim(b.dataset.kt, false);
      else if (b.dataset.bf) periksaBukti(d.filter(function (x) { return String(x.id) === b.dataset.bf; })[0]);
      else if (b.dataset.lj) jawab(d.filter(function (x) { return String(x.id) === b.dataset.lj; })[0]);
    };
  }
  async function putusKlaim(id, setuju) {
    var alasan = '';
    if (!setuju) { alasan = prompt('Alasan penolakan / pencabutan (dikirim ke pemohon):', ''); if (alasan === null) return; }
    else if (!confirm('Setujui? Pemohon akan dapat melihat tagihan dan riwayat pembayaran objek ini.')) return;
    if (await jalan(function () { return wapi('aKlaimPutus', Number(id), setuju, alasan); })) { toast(setuju ? 'Disetujui.' : 'Diputuskan.'); isi(); hitung(); }
  }
  async function periksaBukti(b) {
    var menunggu = b.status === 'menunggu';
    var d = modal('Bukti Bayar', '<div style="display:grid;gap:14px;padding:0 16px 16px"><div id="wFoto" style="text-align:center;color:#5f6f66">Memuat foto…</div>' +
      '<div class="dl" style="display:grid;grid-template-columns:130px 1fr;gap:6px 10px;font-size:14px"><span>Objek</span><b>' + esc(b.objek) + ' (' + esc(b.idObjek) + ')</b><span>Periode</span><b>' + esc(b.label) + '</b><span>Jumlah</span><b>' + rp(b.jumlah) + '</b><span>Tanggal bayar</span><b>' + tglID(b.tanggal) + '</b><span>Cara bayar</span><b>' + esc(b.metode) + '</b><span>Pemohon</span><b>' + esc(b.akun) + ' · ' + hp(b.hp) + '</b>' + (b.catatan ? '<span>Catatan</span><b>' + esc(b.catatan) + '</b>' : '') + '</div>' +
      (menunggu ? '<div class="note">Pastikan dana sudah masuk ke rekening/QRIS retribusi. Bila diterima, transaksi dicatat atas nama Anda dengan kuitansi bernomor otomatis.</div><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" id="wTolak">Tolak</button><button class="btn primary" id="wTerima">Terima & catat transaksi</button></div>' : '') + '</div>', true);
    var f = await jalan(function () { return wapi('aBuktiFoto', b.id); }, true);
    if ($('#wFoto')) $('#wFoto').innerHTML = f ? '<img src="' + f + '" alt="Foto bukti bayar" style="max-width:100%;max-height:60vh;border-radius:10px">' : 'Foto tidak dapat dimuat.';
    if (!menunggu) return;
    $('#wTerima').onclick = async function () {
      this.disabled = true;
      var r = await jalan(function () { return wapi('aBuktiPutus', b.id, true, ''); });
      if (r) { closeModal(); toast('Diterima. Kuitansi ' + r.noBukti + '.'); S.trx = []; isi(); hitung(); } else this.disabled = false;
    };
    $('#wTolak').onclick = async function () {
      var a = prompt('Alasan penolakan (dikirim ke pemohon):', 'Dana belum masuk ke rekening.'); if (a === null) return;
      if (await jalan(function () { return wapi('aBuktiPutus', b.id, false, a); })) { closeModal(); toast('Bukti ditolak.'); isi(); hitung(); }
    };
  }
  function jawab(l) {
    modal('Tanggapi Permohonan', '<form id="wJ"><div class="fld"><label>Permohonan</label><div><b>' + esc(l.jenis) + '</b> · ' + esc(l.objek) + '<br>' + esc(l.isi) + '</div></div>' +
      '<div class="fld"><label>Status</label><select id="wJs"><option value="diproses">Diproses</option><option value="selesai">Selesai</option><option value="ditolak">Ditolak</option></select></div>' +
      '<div class="fld"><label>Tanggapan untuk pemohon</label><textarea id="wJt" rows="4" maxlength="1000">' + esc(l.tanggapan) + '</textarea></div><div class="mf"><span></span><button class="btn primary" type="submit">Kirim tanggapan</button></div></form>');
    if (l.status !== 'baru') $('#wJs').value = l.status;
    $('#wJ').onsubmit = async function (e) {
      e.preventDefault();
      if (await jalan(function () { return wapi('aLayananJawab', l.id, $('#wJs').value, $('#wJt').value); })) { closeModal(); toast('Tanggapan terkirim.'); isi(); hitung(); }
    };
  }
  async function isiAkun(el) {
    el.innerHTML = '<div class="fcard"><input id="wQ" type="search" placeholder="Cari nama atau nomor HP pemilik" style="width:100%"></div><div id="wAk"></div>';
    var cari = async function () {
      var d = await jalan(function () { return wapi('aAkun', $('#wQ').value); }); if (!d) return;
      $('#wAk').innerHTML = d.length ? daftar(d.map(function (a) {
        return item(a.nama, hp(a.hp), a.aktif ? 'aktif' : 'nonaktif', [['WhatsApp', '<a href="' + wa(a.hp) + '" target="_blank" rel="noopener">' + hp(a.hp) + '</a>'], ['Objek', a.objek.map(esc).join(', ') || '-']], '<button class="btn" data-rs="' + a.id + '">Atur ulang sandi</button>');
      })) : kosong('Tidak ada akun.');
    };
    var tm; $('#wQ').oninput = function () { clearTimeout(tm); tm = setTimeout(cari, 350); };
    el.onclick = async function (e) {
      var b = e.target.closest('[data-rs]'); if (!b || !confirm('Atur ulang kata sandi akun ini? Pemilik akan keluar dari semua perangkat.')) return;
      var r = await jalan(function () { return wapi('aReset', Number(b.dataset.rs)); });
      if (r) modal('Kata Sandi Sementara', '<p>Sampaikan kata sandi ini langsung kepada pemilik (misalnya lewat WhatsApp). Pemilik diminta menggantinya saat masuk.</p><div style="font:700 24px ui-monospace,monospace;letter-spacing:.08em;background:#e4f1ea;border-radius:12px;padding:14px;text-align:center;user-select:all">' + esc(r.sandi) + '</div>');
    };
    cari();
  }
  async function isiBayar(el) {
    var d = await jalan(function () { return wapi('aInfoBayar'); }); if (!d) return;
    var qris = '';
    el.innerHTML = '<div class="tcard" style="padding:18px"><form id="wB" style="display:grid;gap:14px;max-width:560px">' +
      '<div class="fld"><label>Rekening tujuan transfer</label><textarea id="wRek" rows="3" maxlength="400" placeholder="Contoh: Bank Riau Kepri Syariah 123-456-7890 a.n. RKUD Kabupaten Bengkalis">' + esc(d.rekening) + '</textarea></div>' +
      '<div class="fld"><label>Petunjuk pembayaran</label><textarea id="wPet" rows="3" maxlength="600" placeholder="Contoh: Tulis ID objek pada berita transfer.">' + esc(d.petunjuk) + '</textarea></div>' +
      '<div class="fld"><label>Gambar QRIS (JPEG)</label><div id="wQr">' + (d.qris ? '<img src="' + d.qris + '" alt="QRIS" style="max-width:220px;border-radius:10px;border:1px solid #e0e9e3">' : '<small>Belum ada. Pemilik hanya melihat pilihan transfer bank.</small>') + '</div>' +
      '<input type="file" id="wQf" accept="image/jpeg" style="margin-top:8px">' + (d.qris ? '<label style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="wQh"> Hapus QRIS</label>' : '') + '</div>' +
      '<div><button class="btn primary" type="submit">Simpan</button></div></form></div>';
    $('#wQf').onchange = function () {
      var f = this.files[0]; if (!f) return;
      if (f.type !== 'image/jpeg') { toast('Gunakan gambar JPEG.', true); this.value = ''; return; }
      var r = new FileReader(); r.onload = function () { qris = r.result; $('#wQr').innerHTML = '<img src="' + qris + '" alt="QRIS baru" style="max-width:220px;border-radius:10px">'; }; r.readAsDataURL(f);
    };
    $('#wB').onsubmit = async function (e) {
      e.preventDefault();
      if (await jalan(function () { return wapi('aAturBayar', { rekening: $('#wRek').value, petunjuk: $('#wPet').value, qris: qris, qrisHapus: !!($('#wQh') && $('#wQh').checked) }); })) { toast('Info pembayaran disimpan.'); isi(); }
    };
  }

  /* ---------- tunggu aplikasi selesai masuk ---------- */
  pasang();
  var lama = '';
  setInterval(function () { var k = S.user ? S.user.kode + S.user.role : ''; if (k !== lama) { lama = k; cekPeran(); } }, 800);
  setInterval(function () { if (boleh()) hitung(); }, 120000);
})();
