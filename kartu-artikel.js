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
    document.querySelectorAll('.info img,.faktor-kartu img,.kenal>img').forEach(i=>{const k=KEBUN.indexOf(i.getAttribute('src'));if(k>=0)n[k]++;});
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
    return '<a class="artikel'+(b.ringkasan?'':' tanpa-ringkasan')+'" href="'+(web(b.url)?esc(b.url):'#')+'" target="_blank" rel="noopener">'+gkFotoArtikel(b)+
      '<h4>'+esc(b.judul)+'</h4>'+(b.ringkasan?'<p>'+esc(String(b.ringkasan).split('\n')[0])+'</p>':'')+
      '<span class="artikel-kaki"><span class="artikel-asal"><span>'+esc(b.sumber)+'</span><time>'+tgl(b.tanggal)+'</time></span><span class="artikel-baca">Baca</span></span></a>';
  };
  document.addEventListener('error',e=>{
    const i=e.target;
    if(i&&i.dataset&&i.dataset.cadangan!==undefined){const j=i.dataset.cadangan;delete i.dataset.cadangan;i.src=cadangan(j);}
  },true);
})();
