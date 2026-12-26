(function(){
  const BLN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const KEBUN=["foto-panen.jpg","foto-muat.jpg","foto-tandan.jpg","tandan.jpg","foto-kebun.jpg"];
  const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const web=u=>/^https?:\/\//i.test(String(u||""));
  const tgl=s=>{const d=new Date(String(s).slice(0,10)+"T00:00:00");return isNaN(d)?"":d.getDate()+" "+BLN[d.getMonth()]+" "+d.getFullYear();};
  function cadangan(b){let n=0;for(const c of String(b.judul||""))n=(n*31+c.charCodeAt(0))>>>0;return KEBUN[n%KEBUN.length];}
  window.gkFotoArtikel=function(b){
    const c=cadangan(b);
    return '<span class="artikel-foto"><img src="'+esc(web(b.foto)?b.foto:c)+'" data-cadangan="'+c+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>';
  };
  window.gkArtikel=function(b){
    return '<a class="artikel'+(b.ringkasan?'':' tanpa-ringkasan')+'" href="'+(web(b.url)?esc(b.url):'#')+'" target="_blank" rel="noopener">'+gkFotoArtikel(b)+
      '<h4>'+esc(b.judul)+'</h4>'+(b.ringkasan?'<p>'+esc(b.ringkasan)+'</p>':'')+
      '<span class="artikel-kaki"><span class="artikel-asal"><span>'+esc(b.sumber)+'</span><time>'+tgl(b.tanggal)+'</time></span><span class="artikel-baca">Baca</span></span></a>';
  };
  document.addEventListener('error',e=>{
    const i=e.target;
    if(i&&i.dataset&&i.dataset.cadangan){i.src=i.dataset.cadangan;delete i.dataset.cadangan;}
  },true);
})();
