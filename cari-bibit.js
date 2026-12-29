(function(){
'use strict';
var akar=document.getElementById('cariBibit'); if(!akar) return;
var KEMENTAN='https://repository.pertanian.go.id/server/api/core/bitstreams/5314fefe-5bbe-4ad8-8e6a-4934d6d74f8d/content';
var OUTLET='https://ppksoutletkalsel.blogspot.com/2017/01/bahan-tanaman-unggul-kelapa-sawit.html';
var IKLIM='https://agroklimatologippks.com/wp-content/uploads/2020/09/11725-47025-2-pb.pdf';
var TOPAZ='https://www.asianagri.com/en/media-publications/articles/know-your-topaz-seed-varieties/';
var GANO='https://www.socfindo.co.id/products/mt-gano', LAME='https://www.socfindo.co.id/products/lame-and-yangambi';
var SPRING='https://asd-bakrie.com/product/7/spring-mr-gano', THEMBA='https://asd-bakrie.com/product/8/themba-mr-gano', MRG='https://www.asd-bakrie.com/assets/file/mrgano-spring-themba.pdf';
var AAL='https://finance.detik.com/industri/d-8600218/menjawab-tantangan-industri-sawit-berkelanjutan-lewat-ramuan-bibit-super/amp';
var AALMRG='https://market.bisnis.com/read/20250528/192/1880652/astra-agro-aali-luncurkan-3-varietas-bibit-unggul-sawit';
var MTK='https://market.bisnis.com/read/20251117/94/1929495/inovasi-benih-perkuat-ketahanan-iklim-sawit-indonesia';
var VIR='https://ekonomi.republika.co.id/berita/toc6b7416/bsm-kembangkan-varietas-baru-untuk-tingkatkan-efektivitas-panen';

var BUTUH=[
  ['gambut','Lahan gambut','Tanah lembek, mudah tergenang','Peat soil','Soft ground that floods easily'],
  ['kering','Lahan kering','Kemarau panjang, air terbatas','Dry land','Long dry season, little water'],
  ['bukit','Lahan berbukit','Lereng atau terasering','Hilly land','Slopes or terraces'],
  ['gano','Rawan Ganoderma','Ada busuk pangkal batang','Ganoderma risk','Basal stem rot is present'],
  ['pendek','Lambat meninggi','Buah lama mudah dijangkau','Slow height growth','Bunches stay within reach longer'],
  ['cepat','Cepat panen','Mulai panen sekitar 2 tahun','Early harvest','First harvest at about 2 years']
];
function tinggi(a){ return ['Tinggi bertambah '+a+' cm per tahun','Grows '+a.replace(',','.')+' cm taller per year']; }
var TAHAN=['Moderat tahan Ganoderma','Moderately resistant to Ganoderma'];
var PRED=['Diprediksi cocok di daerah kering','Predicted to suit dry areas'];
var PANEN=['Mulai panen umur 2 tahun','First harvest at 2 years'];
function s(t,u){ return [t[0],t[1],u]; }
var PPKS=['Pusat Penelitian Kelapa Sawit (PPKS)','Medan'], SOC=['PT Socfin Indonesia','Medan'], TYE=['PT Tunggal Yunus Estate','Pekanbaru'], BAK=['PT ASD Bakrie Oil Palm Seed Indonesia','Asahan'], AST=['PT Gunung Sejahtera Ibu Pertiwi','Kotawaringin Barat'];
var BIBIT=[
  ['Socfindo MT Gano',SOC,{gano:s(TAHAN,GANO),pendek:s(tinggi('40–50'),GANO),cepat:s(PANEN,GANO)}],
  ['Dumpy (Sungai Pancur 1)',PPKS,{gambut:['Cocok di lahan gambut dan pasang surut','Suits peat and tidal land',KEMENTAN],pendek:s(tinggi('40–55'),KEMENTAN)}],
  ['Langkat',PPKS,{bukit:['Cocok di lahan bergelombang dan berbukit','Suits undulating and hilly land',OUTLET],kering:s(PRED,IKLIM)}],
  ['Topaz 3',TYE,{gambut:['Disarankan produsen untuk lahan gambut','Recommended by the producer for peat',TOPAZ]}],
  ['Dami Mas MTK',['PT Dami Mas Sejahtera','Kampar'],{kering:['Moderat toleran kekeringan','Moderately drought tolerant',MTK]}],
  ['Topaz 2',TYE,{bukit:['Disarankan produsen untuk lahan berbukit','Recommended by the producer for hilly land',TOPAZ]}],
  ['Spring MR Gano',BAK,{gano:s(TAHAN,MRG),pendek:s(tinggi('50–55'),SPRING),cepat:s(PANEN,SPRING)}],
  ['Socfindo LaMe dan Yangambi',SOC,{kering:['Mampu menahan kekurangan air, menurut produsen','Withstands water shortage, says the producer',LAME],pendek:s(tinggi('40–60'),LAME),cepat:s(PANEN,LAME)},'Socfindo LaMe and Yangambi'],
  ['Topaz 1',TYE,{kering:['Disarankan produsen untuk lahan kering','Recommended by the producer for dry land',TOPAZ]}],
  ['DxP 540 NG',PPKS,{gano:s(TAHAN,KEMENTAN)}],
  ['Topaz GT',TYE,{gano:['Disarankan produsen untuk lahan rawan Ganoderma','Recommended by the producer for Ganoderma areas',TOPAZ]}],
  ['AAL Lestari, Sejahtera, dan Nirmala',AST,{pendek:s(tinggi('39–42'),AAL)},'AAL Lestari, Sejahtera and Nirmala'],
  ['AAL Lestari, Sejahtera, dan Nirmala MRG',AST,{gano:s(TAHAN,AALMRG)},'AAL Lestari, Sejahtera and Nirmala MRG'],
  ['Themba MR Gano',BAK,{gano:s(TAHAN,MRG),cepat:s(PANEN,THEMBA)}],
  ['Sriwijaya VIR',['PT Bina Sawit Makmur','Palembang'],{pendek:s(tinggi('40,5'),VIR)}],
  ['PPKS 540',PPKS,{kering:s(PRED,IKLIM)}],
  ['Simalungun',PPKS,{kering:s(PRED,IKLIM)}]
];
var AWAL=6;
var tombol=akar.querySelector('.cb-tombol'), lipat=akar.querySelector('.cb-lipat'), daftar=akar.querySelector('.cb-daftar'), hasil=akar.querySelector('.cb-hasil');
var dipilih=[], semua=false, lama={};
function en(){ return !!(window.GK_LANG&&GK_LANG.get()==='en'); }
function t(a,b){ return en()?b:a; }
function buat(tag,kelas,teks){ var e=document.createElement(tag); if(kelas) e.className=kelas; if(teks!=null) e.textContent=teks; return e; }

BUTUH.forEach(function(b,i){
  var l=buat('label'); l.style.setProperty('--f',i);
  l.appendChild(buat('span','cb-foto'));
  var d=buat('span'); d.appendChild(buat('b')); d.appendChild(buat('small')); l.appendChild(d);
  var c=buat('input'); c.type='checkbox'; c.value=b[0]; l.appendChild(c);
  var k=buat('span','cb-kotak'); k.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'; l.appendChild(k);
  c.addEventListener('change',function(){
    if(c.checked) dipilih.push(b[0]); else dipilih.splice(dipilih.indexOf(b[0]),1);
    semua=false; susunTombol(); susunHasil();
  });
  daftar.appendChild(l);
});

function susunTombol(){
  var tumpuk=tombol.querySelector('.cb-tumpuk'), teks=tombol.querySelector('.cb-teks'), baru={};
  tumpuk.textContent='';
  dipilih.forEach(function(k){
    var i=BUTUH.findIndex(function(b){ return b[0]===k; }), f=buat('span','cb-foto'+(lama[k]?' lama':''));
    f.style.setProperty('--f',i); f.style.zIndex=9-tumpuk.children.length; f.style.position='relative'; baru[k]=1; tumpuk.appendChild(f);
  });
  lama=baru;
  teks.textContent=dipilih.length?'':t('Pilih keadaan kebun','Choose your farm conditions');
  tombol.classList.toggle('ada',!!dipilih.length);
  tombol.setAttribute('aria-label',t('Pilih keadaan kebun','Choose your farm conditions')+(dipilih.length?', '+dipilih.length+t(' dipilih',' selected'):''));
}

function urut(){
  var nilai=BIBIT.map(function(b){ return {b:b,n:dipilih.filter(function(k){ return b[2][k]; }).length}; });
  var atas=Math.max.apply(null,nilai.map(function(x){ return x.n; }));
  var isi=nilai.filter(function(x){ return x.n===atas; }).map(function(x){ return x.b; });
  if(atas<dipilih.length){
    var giliran=[], sisa=isi.slice();
    while(sisa.length) dipilih.forEach(function(k){
      var i=sisa.findIndex(function(b){ return b[2][k]; });
      if(i>-1) giliran.push(sisa.splice(i,1)[0]);
    });
    isi=giliran;
  }
  return {isi:isi,penuh:atas===dipilih.length};
}

function susunHasil(){
  hasil.textContent='';
  if(!dipilih.length){ hasil.appendChild(buat('div','cb-kosong',t('Centang satu atau beberapa pilihan, varietas yang sesuai muncul di sini','Tick one or more options and matching varieties appear here'))); return; }
  var u=urut(), n=u.isi.length;
  hasil.appendChild(buat('p','cb-jumlah',u.penuh?n+t(' varietas sesuai',n>1?' matching varieties':' matching variety'):t('Belum ada yang memenuhi semuanya, ini yang paling mendekati','None meets every choice, these come closest')));
  var ul=buat('ul','cb-varietas');
  u.isi.slice(0,semua?n:AWAL).forEach(function(b,i){
    var li=buat('li'); li.style.setProperty('--n',semua&&i>=AWAL?i-AWAL:i);
    li.appendChild(buat('b','',t(b[0],b[3]||b[0]))); li.appendChild(buat('span','',b[1][0]+', '+b[1][1]));
    dipilih.forEach(function(k){
      var x=b[2][k]; if(!x) return;
      var a=buat('a','',t(x[0],x[1])); a.href=x[2]; a.target='_blank'; a.rel='noopener'; li.appendChild(a);
    });
    ul.appendChild(li);
  });
  hasil.appendChild(ul);
  if(!semua&&n>AWAL){
    var l=buat('button','kode-lagi',t('Lihat lainnya','Show more')); l.type='button';
    l.addEventListener('click',function(){ semua=true; susunHasil(); var a=hasil.querySelectorAll('li')[AWAL]; if(a) a.querySelector('a').focus({preventScroll:true}); });
    hasil.appendChild(l);
  }
}

function bahasa(){
  akar.querySelectorAll('[data-en]').forEach(function(e){
    if(!e.__id) e.__id=e.innerHTML;
    e.innerHTML=en()?e.getAttribute('data-en').split('|').join('<span class="k"></span> '):e.__id;
  });
  Array.prototype.forEach.call(daftar.children,function(l,i){
    var b=BUTUH[i]; l.querySelector('b').textContent=t(b[1],b[3]); l.querySelector('small').textContent=t(b[2],b[4]);
  });
  daftar.setAttribute('aria-label',t('Keadaan kebun','Farm conditions'));
  susunTombol(); susunHasil();
}
tombol.addEventListener('click',function(){
  var b=!lipat.classList.contains('buka'); lipat.classList.toggle('buka',b); tombol.setAttribute('aria-expanded',b);
});
bahasa(); document.addEventListener('gk:lang',bahasa);
})();
