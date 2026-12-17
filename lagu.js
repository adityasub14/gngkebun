/* =========================================================
   GunungKebun - pemutar lagu
   Dipakai semua halaman. Tombol putar hanya ada di profil.html
   (di dalam <div id="gkLaguPanel">, dekat footer). Halaman lain
   tidak menampilkan apa pun, hanya meneruskan lagu.

   Cara kerja: posisi lagu dan status (diputar / dijeda)
   disimpan di localStorage ("gk_lagu"). Saat pengunjung pindah
   halaman, lagu dilanjutkan dari detik terakhir. Kalau browser
   menahan pemutaran otomatis, sentuhan pertama di halaman baru
   langsung melanjutkan lagu.

   GANTI LAGU: cukup ubah bagian LAGU di bawah ini dan unggah
   file lagunya ke folder utama repo (sejajar dengan index.html).
   ========================================================= */
(function(){
  'use strict';

  var LAGU = {
    src:   'lagu.mp3',                 /* nama file lagu di folder utama */
    judul: 'Sampai Jadi Debu',         /* judul lagu */
    artis: 'Banda Neira',              /* penyanyi / pencipta */
    gambar:'profil-utama.jpg'          /* gambar di layar kunci HP */
  };

  var KEY='gk_lagu', MAX_JEDA_MS=30*60*1000;
  var TXT={
    id:{label:'Lagu',putar:'PUTAR',jeda:'JEDA',tutup:'TUTUP',awal:'DARI AWAL',
        ajak:'Putar lagu ini, lalu jelajahi halaman lain. Lagu tetap berjalan saat Anda pindah halaman atau berganti aplikasi.',
        ketuk:'Ketuk di mana saja untuk melanjutkan lagu',
        hilang:'File lagu belum tersedia.',muat:'Memuat lagu',
        bar:'Pemutar lagu',posisi:'Posisi lagu'},
    en:{label:'Song',putar:'PLAY',jeda:'PAUSE',tutup:'CLOSE',awal:'RESTART',
        ajak:'Play this song, then browse the other pages. It keeps playing while you move between pages or switch apps.',
        ketuk:'Tap anywhere to continue the song',
        hilang:'The song file is not available yet.',muat:'Loading song',
        bar:'Song player',posisi:'Song position'}
  };

  /* ---------- status tersimpan ---------- */
  function baca(){ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } }
  function simpan(s){ try{ localStorage.setItem(KEY,JSON.stringify(s)); }catch(e){} }
  var st=baca();
  if(st.at && Date.now()-st.at>MAX_JEDA_MS){ st.on=false; }   /* lama tidak dibuka: jangan langsung bunyi */

  function lang(){ return (window.GK_LANG&&GK_LANG.get())||(document.documentElement.lang==='en'?'en':'id'); }
  function t(k){ return (TXT[lang()]||TXT.id)[k]; }
  function fmt(s){ s=Math.max(0,Math.floor(s||0)); var m=Math.floor(s/60), d=s%60; return m+':'+(d<10?'0':'')+d; }

  /* ---------- audio ---------- */
  var a=new Audio();
  a.loop=true;
  a.preload=st.on?'auto':'metadata';
  a.src=LAGU.src;
  var rusak=false, tertahan=false, siap=false, tab=Math.random().toString(36).slice(2);

  function tulis(){
    st.t=a.currentTime||st.t||0; st.at=Date.now(); simpan(st);
  }

  function putar(dariPengguna){
    if(rusak) return;
    st.on=true; st.aktif=true; tulis();
    var p=a.play();
    if(p&&p.then){
      p.then(function(){ tertahan=false; kabari(); render(); })
       .catch(function(e){
         if(e&&e.name==='NotAllowedError'){ tertahan=true; tungguSentuhan(); }
         render();
       });
    }
    render();
  }
  function jeda(){ st.on=false; tertahan=false; a.pause(); tulis(); render(); }
  function tutup(){ st.on=false; st.aktif=false; tertahan=false; a.pause(); tulis(); render(); }

  /* browser menahan suara otomatis: lanjutkan pada sentuhan pertama */
  var menunggu=false;
  function tungguSentuhan(){
    if(menunggu) return; menunggu=true;
    function go(e){
      if(e && e.target && e.target.closest && e.target.closest('.gk-lagu')) { lepas(); return; }
      lepas(); if(st.on) putar(true);
    }
    function lepas(){ menunggu=false; ['pointerdown','keydown','touchstart'].forEach(function(n){ document.removeEventListener(n,go,true); }); }
    ['pointerdown','keydown','touchstart'].forEach(function(n){ document.addEventListener(n,go,true); });
  }

  /* hanya satu tab yang berbunyi: tab terakhir yang memutar menang */
  var ch=null; try{ ch=new BroadcastChannel('gk_lagu'); }catch(e){}
  function kabari(){ if(ch) try{ ch.postMessage({main:tab}); }catch(e){} }
  if(ch) ch.onmessage=function(ev){ if(ev.data&&ev.data.main&&ev.data.main!==tab&&!a.paused){ a.pause(); render(); } };

  a.addEventListener('loadedmetadata',function(){
    siap=true;
    var mulai=+st.t||0;
    if(a.duration&&isFinite(a.duration)) mulai=mulai%a.duration;
    lanjut=mulai;
    if(mulai>0){ try{ a.currentTime=mulai; }catch(e){} }
    if(st.on) putar(false);
    render(); posisiMedia();
  });
  a.addEventListener('error',function(){ rusak=true; render(); });
  /* sebagian browser kembali ke detik 0 kalau pemutaran sempat ditahan: kembalikan ke posisi terakhir */
  var lanjut=0;
  a.addEventListener('playing',function(){
    if(lanjut>1 && a.currentTime<lanjut-1){ try{ a.currentTime=lanjut; }catch(e){} }
    lanjut=0;
  });
  a.addEventListener('play',function(){ render(); posisiMedia(); });
  a.addEventListener('pause',function(){ render(); });
  var terakhir=0;
  a.addEventListener('timeupdate',function(){
    var n=Date.now();
    if(n-terakhir>1000){ terakhir=n; if(!a.paused) tulis(); posisiMedia(); }
    progres();
  });

  window.addEventListener('pagehide',function(){ if(!a.paused) tulis(); });
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'&&!a.paused) tulis(); });
  /* kembali lewat tombol Back: ambil posisi terbaru dari halaman lain */
  window.addEventListener('pageshow',function(e){
    if(!e.persisted) return;
    st=baca();
    if(siap&&st.t!=null){ try{ a.currentTime=st.t%(a.duration||Infinity); }catch(x){} }
    if(st.on&&a.paused) putar(false); else render();
  });

  /* ---------- layar kunci / latar belakang (Media Session) ---------- */
  if('mediaSession' in navigator){
    try{
      navigator.mediaSession.metadata=new MediaMetadata({
        title:LAGU.judul, artist:LAGU.artis, album:'GunungKebun',
        artwork:[{src:new URL(LAGU.gambar,location.href).href,sizes:'512x512',type:'image/jpeg'}]
      });
      navigator.mediaSession.setActionHandler('play',function(){ putar(true); });
      navigator.mediaSession.setActionHandler('pause',function(){ jeda(); });
      navigator.mediaSession.setActionHandler('stop',function(){ tutup(); });
      try{ navigator.mediaSession.setActionHandler('seekto',function(d){ if(d&&d.seekTime!=null){ a.currentTime=d.seekTime; tulis(); progres(); } }); }catch(e){}
      try{ navigator.mediaSession.setActionHandler('seekbackward',function(d){ a.currentTime=Math.max(0,a.currentTime-((d&&d.seekOffset)||10)); }); }catch(e){}
      try{ navigator.mediaSession.setActionHandler('seekforward',function(d){ a.currentTime=Math.min(a.duration||0,a.currentTime+((d&&d.seekOffset)||10)); }); }catch(e){}
    }catch(e){}
  }
  function posisiMedia(){
    if(!('mediaSession' in navigator)) return;
    try{
      navigator.mediaSession.playbackState=a.paused?'paused':'playing';
      if(a.duration&&isFinite(a.duration)) navigator.mediaSession.setPositionState({duration:a.duration,playbackRate:a.playbackRate||1,position:Math.min(a.currentTime,a.duration)});
    }catch(e){}
  }

  /* ---------- tampilan (hanya di profil.html, dekat footer) ----------
     Halaman lain tidak menampilkan apa pun: lagu hanya diteruskan
     diam-diam. Kalau browser menahan suara, sentuhan pertama di
     halaman itu melanjutkan lagu. Jeda bisa dari kontrol media HP
     atau browser, atau kembali ke halaman profil. */
  var css=
  '#gkLaguPanel{max-width:1180px;margin:0 auto;padding:0 20px 26px}'+
  '.gk-lagu{display:flex;align-items:center;gap:12px;width:100%;max-width:360px;padding:9px 10px 9px 14px;border:1px solid var(--line,#DCD5BB);border-radius:12px;background:var(--card-w,#fff)}'+
  '.gk-lagu-isi{flex:1;min-width:0}'+
  '.gk-lagu-kecil{font:600 9px/1.3 var(--font-mono,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--muted,#4B544C)}'+
  '.gk-lagu-judul{margin-top:2px;font-size:13px;line-height:1.35;font-weight:600;color:var(--forest,#0E2117);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.gk-lagu-judul span{font-weight:400;color:var(--muted,#4B544C)}'+
  '.gk-lagu-track{position:relative;height:3px;margin-top:7px;border-radius:3px;background:var(--line,#DCD5BB);cursor:pointer;touch-action:none}'+
  '.gk-lagu-track i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--lime-deep,#A9D900);width:0}'+
  '.gk-lagu-btn{all:unset;box-sizing:border-box;cursor:pointer;height:30px;padding:0 12px;border-radius:9px;background:var(--lime,#afd517);color:var(--on-lime,#0E2117);border:1px solid var(--lime-deep,#A9D900);font:800 9.5px/1 var(--font-mono,monospace);letter-spacing:.08em;display:inline-flex;align-items:center;white-space:nowrap;transition:background .2s}'+
  '.gk-lagu-btn:hover{background:#c1e52a}'+
  '.gk-lagu-btn:focus-visible{outline:2px solid var(--lime-deep,#A9D900);outline-offset:2px}'+
  '@media(max-width:560px){#gkLaguPanel{padding:0 16px 22px}}'+
  '@media print{#gkLaguPanel{display:none!important}}';

  var panel=null;

  function pasang(){
    var host=document.getElementById('gkLaguPanel');
    if(!host) return;
    var s=document.createElement('style'); s.id='gk-lagu-css'; s.textContent=css; document.head.appendChild(s);
    host.setAttribute('data-no-tr','');
    panel=document.createElement('div'); panel.className='gk-lagu';
    panel.innerHTML='<div class="gk-lagu-isi"><div class="gk-lagu-kecil"></div><div class="gk-lagu-judul"></div><div class="gk-lagu-track" role="slider" tabindex="0" aria-valuemin="0"><i></i></div></div><button type="button" class="gk-lagu-btn"></button>';
    panel.querySelector('.gk-lagu-btn').addEventListener('click',function(){ if(a.paused&&!(st.on&&tertahan)) putar(true); else jeda(); });
    var tr=panel.querySelector('.gk-lagu-track'), tarik=false;
    function geser(e){
      if(!a.duration||!isFinite(a.duration)) return;
      var r=tr.getBoundingClientRect(), x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));
      a.currentTime=x*a.duration; tulis(); progres();
    }
    tr.addEventListener('pointerdown',function(e){ tarik=true; try{ tr.setPointerCapture(e.pointerId); }catch(x){} geser(e); });
    tr.addEventListener('pointermove',function(e){ if(tarik) geser(e); });
    tr.addEventListener('pointerup',function(){ tarik=false; });
    tr.addEventListener('pointercancel',function(){ tarik=false; });
    tr.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){ a.currentTime=Math.min(a.duration||0,a.currentTime+5); e.preventDefault(); }
      else if(e.key==='ArrowLeft'){ a.currentTime=Math.max(0,a.currentTime-5); e.preventDefault(); }
      tulis(); progres();
    });
    host.appendChild(panel);
    render();
    document.addEventListener('gk:lang',render);
  }

  function progres(){
    if(!panel) return;
    var d=a.duration&&isFinite(a.duration)?a.duration:0, c=a.currentTime||0;
    panel.querySelector('.gk-lagu-track i').style.width=(d?c/d*100:0)+'%';
    var tr=panel.querySelector('.gk-lagu-track');
    tr.setAttribute('aria-valuemax',Math.floor(d)); tr.setAttribute('aria-valuenow',Math.floor(c)); tr.setAttribute('aria-valuetext',fmt(c)+' / '+fmt(d));
  }

  function render(){
    if(!panel) return;
    panel.parentNode.hidden=rusak;
    var main=!a.paused||(st.on&&tertahan);
    panel.querySelector('.gk-lagu-kecil').textContent=t('label');
    var j=panel.querySelector('.gk-lagu-judul'); j.textContent=LAGU.judul+' '; var sp=document.createElement('span'); sp.textContent='· '+LAGU.artis; j.appendChild(sp);
    panel.querySelector('.gk-lagu-btn').textContent=main?t('jeda'):t('putar');
    panel.querySelector('.gk-lagu-track').setAttribute('aria-label',t('posisi'));
    progres();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',pasang); else pasang();
})();
