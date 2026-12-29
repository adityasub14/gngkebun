(function(){
  const BLN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const KEBUN=["tandan-kanan.jpg","foto-lahan.jpg","foto-lereng.jpg","foto-tandan.jpg","foto-panen.jpg","tandan-kiri.jpg","foto-hamparan.jpg","foto-persemaian.jpg","foto-pupuk.jpg","foto-malam.jpg","foto-bunga.jpg","foto-bibit.jpg","foto-pohon-muda.jpg","foto-biji.jpg","foto-muat.jpg","foto-jalan.jpg"];
  const terpakai={},pemilik={};
  const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const web=u=>/^https?:\/\//i.test(String(u||""));
  const tgl=s=>{const d=new Date(String(s).slice(0,10)+"T00:00:00");return isNaN(d)?"":d.getDate()+" "+BLN[d.getMonth()]+" "+d.getFullYear();};
  function cadangan(judul){
    if(terpakai[judul])return terpakai[judul];
    const n=KEBUN.map(()=>0);
    Object.keys(terpakai).forEach(j=>n[KEBUN.indexOf(terpakai[j])]++);
    document.querySelectorAll('.info img,.faktor-kartu img,.kenal>img,.panduan-foto img').forEach(i=>{const k=KEBUN.indexOf(i.getAttribute('src'));if(k>=0)n[k]++;});
    return terpakai[judul]=KEBUN[n.indexOf(Math.min(...n))];
  }
  const UTAMA=["CNN Indonesia","detikcom","Liputan6","Metro TV"];
  window.gkUrutBerita=function(a,b){
    const x=UTAMA.includes(a.sumber)?0:1,y=UTAMA.includes(b.sumber)?0:1;
    return x-y||(a.tanggal<b.tanggal?1:a.tanggal>b.tanggal?-1:0);
  };
  window.gkFotoArtikel=function(b){
    const j=String(b.judul||"");
    const f=web(b.foto)&&(pemilik[b.foto]||(pemilik[b.foto]=j))===j?b.foto:cadangan(j);
    return '<span class="artikel-foto"><img src="'+esc(f)+'" data-cadangan="'+esc(j)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>';
  };
  window.gkArtikel=function(b){
    return '<article class="artikel'+(b.ringkasan?'':' tanpa-ringkasan')+'">'+gkFotoArtikel(b)+
      '<h4><a class="artikel-taut" href="'+(web(b.url)?esc(b.url):'#')+'" target="_blank" rel="noopener">'+esc(b.judul)+'</a></h4>'+(b.ringkasan?'<p>'+esc(String(b.ringkasan).split('\n')[0])+'</p>':'')+
      '<div class="artikel-kaki">'+gkMedia(b)+gkTombolSimpan(b)+'</div></article>';
  };
  function lalu(s){
    const d=new Date(String(s).slice(0,10)+"T00:00:00");if(isNaN(d))return "";
    const k=new Date();k.setHours(0,0,0,0);
    const n=Math.round((k-d)/864e5);
    return n===0?"Hari ini":n===1?"Kemarin":n>1&&n<=7?n+" hari lalu":tgl(s);
  }
  const RONA=[142,28,205,350,48,175,262,95];
  window.gkMedia=function(b){
    const s=String(b.sumber||""),h=RONA[[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)%RONA.length];
    return '<span class="media"><span class="media-bola" style="--h:'+h+'" aria-hidden="true" data-no-tr>'+esc(s.charAt(0).toUpperCase())+'</span><span class="artikel-asal"><span>'+esc(s)+'</span><time datetime="'+esc(String(b.tanggal||"").slice(0,10))+'" title="'+tgl(b.tanggal)+'">'+lalu(b.tanggal)+'</time></span></span>';
  };
  const KUNCI="gk_berita_simpan",kenal={};
  let simpanan=[];
  function baca(){try{const v=JSON.parse(localStorage.getItem(KUNCI)||"[]");return Array.isArray(v)?v.filter(b=>b&&b.judul&&web(b.url)):[];}catch(e){return [];}}
  simpanan=baca();
  const ada=u=>simpanan.some(b=>b.url===u);
  const isi=on=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4.2L6 21z"/></svg><span>'+(on?"Tersimpan":"Simpan")+'</span>';
  window.gkTombolSimpan=function(b){
    if(!web(b.url))return "";
    kenal[b.url]=b;const on=ada(b.url);
    return '<button type="button" class="simpan" data-simpan="'+esc(b.url)+'" aria-pressed="'+on+'">'+isi(on)+'</button>';
  };
  window.gkBeritaTersimpan=()=>simpanan.slice();
  function segarkan(){
    document.querySelectorAll('[data-simpan]').forEach(t=>{
      const on=ada(t.dataset.simpan);
      if(t.getAttribute('aria-pressed')!==String(on)){t.setAttribute('aria-pressed',on);t.innerHTML=isi(on);}
    });
    document.querySelectorAll('[data-tersimpan]').forEach(t=>{t.hidden=!simpanan.length;t.textContent="Berita tersimpan ("+simpanan.length+")";});
    document.dispatchEvent(new CustomEvent('gk:simpan'));
  }
  document.addEventListener('click',e=>{
    const t=e.target.closest&&e.target.closest('[data-simpan]');if(!t)return;
    e.preventDefault();
    const u=t.dataset.simpan,b=kenal[u];
    simpanan=baca();
    if(ada(u))simpanan=simpanan.filter(x=>x.url!==u);
    else if(b){const c={};["judul","judul_en","ringkasan","ringkasan_en","tanggal","kategori","wilayah","sumber","url","foto"].forEach(k=>{if(b[k])c[k]=b[k];});simpanan.unshift(c);}
    try{localStorage.setItem(KUNCI,JSON.stringify(simpanan));}catch(x){}
    segarkan();
  });
  window.addEventListener('storage',e=>{if(e.key===KUNCI){simpanan=baca();segarkan();}});
  if(document.readyState==="loading")document.addEventListener('DOMContentLoaded',segarkan);else segarkan();
  document.addEventListener('error',e=>{
    const i=e.target;
    if(i&&i.dataset&&i.dataset.cadangan!==undefined){const j=i.dataset.cadangan;delete i.dataset.cadangan;i.src=cadangan(j);}
  },true);
})();
