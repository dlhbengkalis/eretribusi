/* Tampilan komputer untuk aplikasi Wajib Retribusi: daftar layar di kiri, aplikasi asli di dalam bingkai ponsel, keterangan di kanan.
   Dimuat oleh index.html hanya di layar lebar. Aplikasi di dalam bingkai adalah ./?polos=1 (data sungguhan). */
(function () {
  'use strict';
  var L = [
    ['Mulai', [
      ['masuk', 'Masuk', 'Pemilik objek masuk dengan nomor HP dan kata sandi. Lupa sandi diatur ulang oleh petugas UPT.', 0],
      ['daftar', 'Daftar Akun', 'Pendaftaran cukup nama, nomor HP, dan kata sandi. Objek dihubungkan setelahnya.', 0]]],
    ['Beranda', [
      ['beranda', 'Beranda', 'Ringkasan tunggakan tahun berjalan, jumlah objek, bukti yang menunggu verifikasi, permohonan aktif, dan tagihan per objek.', 1],
      ['notif', 'Notifikasi', 'Kabar hasil verifikasi objek, bukti bayar, dan tanggapan permohonan dari UPT.', 1]]],
    ['Tagihan', [
      ['tagihan', 'Tagihan & Pembayaran', 'Status tiap bulan: lunas, kurang, belum bayar, atau menunggu verifikasi, beserta riwayat pembayaran.', 1],
      ['bayar', 'Kirim Bukti Transfer', 'Pilih rentang bulan, jumlah dihitung otomatis, lalu foto bukti transfer ke rekening retribusi.', 2],
      ['qris', 'Bayar dengan QRIS', 'Kode QRIS retribusi tampil di aplikasi. Setelah membayar, pemilik mengirim foto buktinya.', 2],
      ['bukti', 'Bukti Bayar Terkirim', 'Riwayat bukti yang dikirim: menunggu, diterima dengan nomor kuitansi, atau ditolak beserta alasannya.', 1],
      ['kuitansi', 'Kuitansi', 'Bukti pembayaran resmi per transaksi, bisa disimpan atau dicetak.', 2]]],
    ['Objek', [
      ['objek', 'Objek Saya', 'Objek yang terhubung dan yang menunggu verifikasi petugas, dengan jenis, tarif, dan status MOU.', 1],
      ['klaim', 'Hubungkan Objek', 'Pemilik mencari ID objek dari kuitansi atau stiker, lalu mengirim permintaan untuk diverifikasi UPT.', 1],
      ['detail', 'Detail Objek & MOU', 'Data objek, tarif bulanan, serta nomor, tanggal, dan status penandatanganan MOU.', 2]]],
    ['Layanan', [
      ['layanan', 'Ajukan Layanan', 'Perubahan data, keberatan tarif, permohonan MOU, atau berhenti usaha, beserta tanggapan UPT.', 1]]],
    ['Akun', [
      ['profil', 'Profil', 'Data akun, ganti kata sandi, bukti bayar, notifikasi, dan keluar.', 1],
      ['ubah', 'Ubah Profil', 'Mengubah nama dan alamat surel. Nomor HP hanya bisa diubah oleh petugas.', 1],
      ['sandi', 'Ganti Kata Sandi', 'Mengganti kata sandi dengan memasukkan kata sandi lama.', 1]]]
  ];
  var flat = [], byKey = {};
  L.forEach(function (g) { g[1].forEach(function (x) { flat.push(x); byKey[x[0]] = x; }); });

  var css = '' +
    'html.bingkai,html.bingkai body{height:100%;margin:0;overflow:hidden}' +
    'html.bingkai body{background:#f4f5f1;color:#1d1d1d;font-family:Inter,system-ui,sans-serif}' +
    '#bk{display:grid;grid-template-columns:300px minmax(0,1fr) 310px;gap:28px;height:100vh;padding:24px;box-sizing:border-box}' +
    '#bk *{box-sizing:border-box}' +
    '#bk .pan{background:#fbfbf9;border:1px solid #e6e7e2;border-radius:28px;padding:22px 18px;display:flex;flex-direction:column;overflow:hidden;min-height:0}' +
    '#bk .brand{display:flex;gap:12px;align-items:center;padding:0 6px}' +
    '#bk .brand i{width:46px;height:46px;border-radius:13px;background:#fff url(../logo.svg) center/76% no-repeat;border:1px solid #e6e7e2;flex:none}' +
    '#bk .brand b{font:800 21px/1.1 Urbanist,Inter,sans-serif;display:block}#bk .brand small{color:#6b716d;font-size:13px}' +
    '#bk .cnt{margin:18px 0 6px;background:#e4f1ea;border-radius:16px;padding:11px 14px;display:flex;gap:10px;align-items:center}' +
    '#bk .cnt span{width:9px;height:9px;border-radius:50%;background:#14684d;flex:none;box-shadow:0 0 0 4px rgba(20,104,77,.2)}' +
    '#bk .cnt b{color:#14684d;font-size:16px}#bk .cnt small{display:block;color:#6b716d;font-size:12.5px;line-height:1.3}' +
    '#bk .idx{flex:1;overflow:auto;margin:4px -6px;padding:0 6px;min-height:0}' +
    '#bk .idx h3{font-size:12px;font-weight:700;letter-spacing:.06em;color:#6b716d;margin:16px 8px 4px;text-transform:uppercase}' +
    '#bk .idx button{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:12px;cursor:pointer;font:inherit;font-size:14.5px;color:inherit}' +
    '#bk .idx button:hover{background:#e4f1ea}' +
    '#bk .idx button.kunci{color:#9aa09c}#bk .idx button.kunci:after{content:"Perlu masuk";font-size:10.5px;font-weight:600;color:#9aa09c}' +
    '#bk .idx button.on{background:#14684d;color:#fff;font-weight:600}' +
    '#bk .idx button.on:after{content:"Aktif";font-size:10.5px;font-weight:700;color:#fff;background:rgba(255,255,255,.22);padding:2px 7px;border-radius:6px}' +
    '#bk .aksi{border-top:1px solid #e6e7e2;padding-top:14px;margin-top:8px;display:grid;gap:8px}' +
    '#bk .aksi a,#bk .aksi button{display:flex;justify-content:center;align-items:center;gap:8px;border-radius:14px;font:600 15px Inter,sans-serif;text-decoration:none;cursor:pointer}' +
    '#bk .aksi a{background:#14684d;color:#fff;padding:12px}#bk .aksi a:hover{background:#0f5640}' +
    '#bk .aksi button{border:0;background:none;color:#6b716d;font-size:13px;padding:4px}' +
    '#bk .ctr{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:0;min-width:0;position:relative;padding:0;flex:none}' +
    '#bk .phw{display:flex;justify-content:center;width:100%;flex:none}' +
    '#bk .ph{width:410px;height:864px;flex:none;border-radius:58px;background:#151817;padding:10px;box-shadow:0 30px 70px rgba(0,0,0,.18),inset 0 0 0 2px #2b302d;transform-origin:center top;position:relative}' +
    '#bk .scr{width:390px;height:844px;border-radius:48px;overflow:hidden;background:#f3f6f2}' +
    '#bk .sb{height:46px;display:flex;align-items:center;justify-content:space-between;padding:6px 30px 0 36px;font:600 15px Inter,sans-serif;color:#111;background:#f3f6f2}' +
    '#bk .sb svg{height:13px}#bk iframe{display:block;width:390px;height:798px;border:0;background:#f3f6f2}' +
    '#bk .isl{position:absolute;top:20px;left:50%;transform:translateX(-50%);width:110px;height:30px;border-radius:20px;background:#151817}' +
    '#bk .cap{color:#6b716d;font-size:13px;text-align:center;max-width:470px;margin:0}#bk .cap b{color:#1d1d1d}' +
    '#bk .cap span{display:inline-block;width:8px;height:8px;border-radius:50%;background:#14684d;margin-right:6px}' +
    '#bk .pesan{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:2;width:max-content;max-width:90%;margin:0;background:#fff4dc;color:#7a4d00;border-radius:12px;padding:10px 16px;font-size:13.5px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.12)}' +
    '#bk .rt{display:flex;flex-direction:column;gap:16px;overflow:auto;min-height:0}' +
    '#bk .box{background:#fbfbf9;border:1px solid #e6e7e2;border-radius:24px;padding:20px}' +
    '#bk .box h4{margin:0 0 10px;font-size:12px;letter-spacing:.06em;color:#6b716d;text-transform:uppercase}' +
    '#bk .box h2{font:800 26px/1.12 Urbanist,Inter,sans-serif;margin:0 0 10px}' +
    '#bk .box p{color:#6b716d;font-size:14px;margin:0;line-height:1.55}' +
    '#bk .box a{display:inline-flex;gap:6px;align-items:center;color:#14684d;font-weight:600;text-decoration:none;margin-top:14px;font-size:14px}' +
    '#bk .sw{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;font-size:13px;color:#6b716d}' +
    '#bk .sw div{display:flex;gap:8px;align-items:center}#bk .sw i{width:22px;height:22px;border-radius:50%;border:1px solid #e6e7e2;flex:none}' +
    '#bk .ty{display:flex;gap:12px;align-items:center;border-top:1px solid #e6e7e2;margin-top:14px;padding-top:14px}' +
    '#bk .ty b{font:800 40px/1 Urbanist,sans-serif}#bk .ty small{display:block;color:#6b716d;font-size:12px}' +
    '#bk .big{font:800 44px/1 Urbanist,sans-serif}' +
    '@media(max-width:1320px){#bk{grid-template-columns:270px minmax(0,1fr)}#bk .rt{display:none}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var bk = document.createElement('div'); bk.id = 'bk';
  bk.innerHTML =
    '<aside class="pan"><div class="brand"><i></i><div><b>E-Retribusi</b><small>Aplikasi wajib retribusi</small></div></div>' +
    '<div class="cnt"><span></span><div><b>' + flat.length + ' layar</b><small>Semua layar pemilik objek retribusi</small></div></div>' +
    '<nav class="idx" aria-label="Daftar layar">' + L.map(function (g) { return '<h3>' + g[0] + '</h3>' + g[1].map(function (x) { return '<button data-k="' + x[0] + '">' + x[1] + '</button>'; }).join(''); }).join('') + '</nav>' +
    '<div class="aksi"><a href="./?polos=1" target="_blank" rel="noopener">&#9654;&nbsp; Buka aplikasi</a><button type="button" id="bkUlang">&#8635; Muat ulang</button></div></aside>' +
    '<main class="ctr"><div class="phw" id="bkW"><div class="ph" id="bkPh"><div class="scr"><div class="sb"><span id="bkJam"></span>' +
    '<svg viewBox="0 0 64 14" aria-hidden="true"><rect x="0" y="9" width="3" height="4" rx="1"/><rect x="5" y="6" width="3" height="7" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="13" rx="1"/><path d="M24 5a9 9 0 0 1 12 0l-1.6 1.7a6.6 6.6 0 0 0-8.8 0zm3 3.2a5 5 0 0 1 6 0L30 12z"/><rect x="42" y="1" width="19" height="11" rx="3" fill="none" stroke="#111" stroke-width="1.5"/><rect x="44" y="3" width="14" height="7" rx="1.5"/></svg></div>' +
    '<iframe id="bkApp" src="./?polos=1' + (location.hash.length > 1 ? location.hash : '') + '" title="Aplikasi Wajib Retribusi"></iframe></div><div class="isl"></div></div></div>' +
    '<p class="pesan" id="bkPesan" hidden></p>' +
    '</main>' +
    '<aside class="rt"><div class="box"><h4>Sedang dilihat</h4><h2 id="bkJudul">Masuk</h2><p id="bkDesk"></p>' +
    '<a href="https://eretribusi.dlhbengkalis.id/">Aplikasi petugas E-Retribusi &#8599;</a></div>' +
    '<div class="box"><h4>Bahasa desain</h4><div class="sw"><div><i style="background:#14684d"></i>#14684D</div><div><i style="background:#0f3d2a"></i>#0F3D2A</div><div><i style="background:#f0b91a"></i>#F0B91A</div><div><i style="background:#f3f6f2"></i>#F3F6F2</div></div>' +
    '<div class="ty"><b>Aa</b><div><strong>Urbanist + Inter</strong><small>Judul Urbanist &middot; Teks Inter Regular, Semibold</small></div></div></div>' +
    '<div class="box"><h4>Cakupan</h4><div style="display:flex;gap:10px;align-items:baseline"><span class="big">' + flat.length + '</span><span style="color:#6b716d;font-size:13px">layar &amp; keadaan terhubung</span></div>' +
    '<p style="margin-top:10px">Masuk, beranda, tagihan, kirim bukti bayar dengan QRIS atau transfer, kuitansi, objek &amp; MOU, layanan, notifikasi, dan profil. Petugas memverifikasi lewat menu Wajib Retribusi di aplikasi E-Retribusi.</p></div></aside>';
  document.body.appendChild(bk);
  if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* abaikan */ } }

  var q = function (s) { return bk.querySelector(s); }, app = q('#bkApp');
  var tidur = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var aktif = '', jeda = 0, tP;
  function pesan(m) { var p = q('#bkPesan'); p.textContent = m; p.hidden = false; clearTimeout(tP); tP = setTimeout(function () { p.hidden = true; }, 4500); }
  function tandai(k) {
    if (!byKey[k] || k === aktif) return; aktif = k;
    bk.querySelectorAll('.idx button').forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); });
    q('#bkJudul').textContent = byKey[k][1]; q('#bkDesk').textContent = byKey[k][2];
  }
  function kunci(masuk) { bk.querySelectorAll('.idx button').forEach(function (b) { b.classList.toggle('kunci', !masuk && byKey[b.dataset.k][3] > 0); }); }

  async function objekPertama(w) {
    var r = await w.api('objekSaya', w.S.token);
    return (r || []).filter(function (o) { return o.klaim === 'disetujui'; })[0];
  }
  async function buka(k) {
    var w = app.contentWindow; if (!w || !w.go || !w.S) return;
    var masuk = !!(w.S.token && w.S.akun);
    jeda = Date.now() + 1500;
    if (k === 'masuk' || k === 'daftar') {
      if (masuk) { pesan('Anda sedang masuk. Keluar lewat Profil untuk melihat layar ' + byKey[k][1] + '.'); return; }
      w.tutup(); tandai(k); if (w.tampilForm) w.tampilForm(k); return;
    }
    if (!masuk) { pesan('Masuk dulu ke aplikasi untuk membuka layar ' + byKey[k][1] + '.'); return; }
    w.tutup(); tandai(k);
    var pg = { beranda: 'beranda', notif: 'beranda', tagihan: 'tagihan', bayar: 'tagihan', qris: 'tagihan', bukti: 'tagihan', kuitansi: 'tagihan', objek: 'objek', klaim: 'objek', detail: 'objek', layanan: 'layanan', profil: 'profil', ubah: 'profil', sandi: 'profil' }[k];
    try {
      var o = null;
      if (byKey[k][3] === 2) {
        o = await objekPertama(w);
        if (!o) { w.go('objek'); tandai('objek'); pesan('Belum ada objek yang terhubung dan disetujui petugas. Hubungkan objek dulu.'); return; }
        w.S.pilihObjek = o.id;
      }
      if (w.S.page !== pg || k === pg) { w.go(pg); await tidur(400); }
      if (k === 'notif') w.bukaNotif();
      else if (k === 'bayar' || k === 'qris') {
        await w.formBayar(o.id);
        if (k === 'qris') { await tidur(250); var b = w.document.querySelector('[data-m=QRIS]'); if (b) b.click(); else { tandai('bayar'); pesan('Pembayaran QRIS belum diatur petugas, jadi yang tampil formulir transfer.'); } }
      }
      else if (k === 'bukti') w.daftarBukti();
      else if (k === 'kuitansi') {
        var t2 = await w.api('tagihan', w.S.token, o.id, '');
        var r = (t2 && t2.riwayat) || [];
        if (r.length) w.kuitansi(r[0].id); else pesan('Belum ada pembayaran tercatat untuk ' + o.nama + ', jadi belum ada kuitansi.');
      }
      else if (k === 'klaim') w.formKlaim('');
      else if (k === 'detail') w.detailObjek(o);
      else if (k === 'ubah') w.formProfil();
      else if (k === 'sandi') w.formSandi(false);
    } catch (e) { pesan(e && e.message ? e.message : 'Layar belum bisa dibuka.'); }
  }

  /* Ikuti layar yang dibuka langsung di dalam ponsel */
  setInterval(function () {
    var w = app.contentWindow, d; try { d = w && w.document; } catch (e) { return; }
    if (!d || !w.S) return;
    var lg = d.querySelector('#vLogin'), masuk = !!(w.S.token && w.S.akun) && lg && lg.hidden;
    kunci(masuk);
    if (Date.now() < jeda) return;
    if (lg && !lg.hidden) { var fd = d.querySelector('#fDaftar'); return tandai(fd && !fd.hidden ? 'daftar' : 'masuk'); }
    var h = d.querySelector('#ov h2'), t = h ? h.textContent : '';
    var peta = { 'Notifikasi': 'notif', 'Kirim Bukti Bayar': d.querySelector('#ov .on[data-m=QRIS]') ? 'qris' : 'bayar', 'Bukti Bayar Terkirim': 'bukti', 'Kuitansi': 'kuitansi', 'Hubungkan Objek': 'klaim', 'Ubah Profil': 'ubah', 'Ganti Kata Sandi': 'sandi', 'Buat Kata Sandi': 'sandi' };
    tandai(peta[t] || (h ? 'detail' : w.S.page));
  }, 400);

  q('.idx').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) buka(b.dataset.k); });
  q('#bkUlang').addEventListener('click', function () { aktif = ''; app.contentWindow.location.reload(); });

  var ph = q('#bkPh'), wr = q('#bkW');
  function skala() { var s = Math.min(1.2, (innerHeight - 48) / 864, wr.clientWidth / 410); ph.style.transform = 'scale(' + s + ')'; ph.style.marginBottom = (864 * s - 864) + 'px'; wr.style.height = 864 * s + 'px'; }
  addEventListener('resize', skala); skala();
  addEventListener('scroll', function () { if (scrollY) scrollTo(0, 0); });
  function jam() { var d = new Date(); q('#bkJam').textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  jam(); setInterval(jam, 30000);
  /* Layar kembali sempit: tampilkan aplikasi biasa */
  matchMedia('(min-width:1100px)').addEventListener('change', function (m) { if (!m.matches) location.replace('./?polos=1'); });
})();
