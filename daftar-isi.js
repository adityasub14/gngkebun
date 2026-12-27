(function(){
'use strict';
var main=document.querySelector('main.page-main');
if(!main) return;
var judul=[].slice.call(main.querySelectorAll('[data-isi]'));
if(judul.length<3) return;

var KATA={id:{isi:'Di halaman ini',buka:'Lihat isi',tutup:'Tutup',sisa:' menit lagi',tamat:'Selesai dibaca'},
          en:{isi:'On this page',buka:'Contents',tutup:'Close',sisa:' min left',tamat:'Finished'}};
var KATA_PER_MENIT=200;
var tenang=matchMedia('(prefers-reduced-motion: reduce)');
var lebar=matchMedia('(min-width:1100px)');
var NS='http://www.w3.org/2000/svg';
function bahasa(){ return window.GK_LANG&&GK_LANG.get()==='en'?'en':'id'; }
function buat(tag,kelas,induk){ var e=document.createElement(tag); if(kelas) e.className=kelas; if(induk) induk.appendChild(e); return e; }
function gambar(tag,kelas,induk){ var e=document.createElementNS(NS,tag); e.setAttribute('class',kelas); induk.appendChild(e); return e; }

var nav=buat('nav','daftar-isi'); nav.setAttribute('data-no-tr','');
var tombol=buat('button','di-tombol',nav); tombol.type='button'; tombol.setAttribute('aria-expanded','false'); tombol.setAttribute('aria-controls','diKotak');
var tIsi=buat('span','',tombol), tSisa=buat('span','di-sisa',tombol), tAktif=buat('b','',tombol), tBuka=buat('span','di-buka',tombol);
var kotak=buat('div','di-kotak',nav); kotak.id='diKotak';
var kepala=buat('div','di-kepala',kotak), kIsi=buat('b','',kepala), kSisa=buat('span','di-sisa',kepala);
var badan=buat('div','di-badan',kotak);
var svg=gambar('svg','',badan); svg.setAttribute('aria-hidden','true'); svg.setAttribute('width','1'); svg.setAttribute('height','1');
var jalur=gambar('path','di-jalur',svg), lewat=gambar('path','di-lewat',svg);
var ol=buat('ol','',badan);

var butir=judul.map(function(h,i){
  var target=h;
  if(h.matches('.panel-title')){ var s=h.closest('section[id]'); if(s) target=s; }
  if(!target.id) target.id='isi-'+(i+1);
  var nama=h.getAttribute('data-isi').split('|');
  var tingkat=+(h.getAttribute('data-tingkat')||0);
  var a=buat('a','',buat('li','',ol)); a.href='#'+target.id; a.style.setProperty('--t',tingkat);
  a.addEventListener('click',function(){ kunci=i; diam=-1; jeda=setTimeout(berhenti,400); tutup(); minta(); });
  return {el:target,a:a,nama:{id:nama[0],en:nama[1]||nama[0]},t:tingkat,atas:0,y:0,x:0};
});

var anak=[].slice.call(main.children);
anak.forEach(function(e,i){ e.style.setProperty('--urut',i+1); });
main.style.setProperty('--baris',anak.length);
main.insertBefore(nav,main.firstChild);
main.classList.add('ada-isi');

var diam=-1, jeda=0, kunci=-1, aktif=-1, sampel=[], panjang=0, kini=0, tuju=0, gerak=0, minTunda=0, menit=1, terakhir='';

function teks(){
  var k=KATA[bahasa()], l=bahasa();
  nav.setAttribute('aria-label',k.isi);
  tIsi.textContent=kIsi.textContent=k.isi;
  tBuka.textContent=nav.classList.contains('buka')?k.tutup:k.buka;
  butir.forEach(function(b){ b.a.textContent=b.nama[l]; });
  if(aktif>=0) tAktif.textContent=butir[aktif].nama[l];
  terakhir='';
}
function ukur(){
  var kep=document.querySelector('header');
  main.style.setProperty('--di-kepala',(kep?kep.offsetHeight:68)+'px');
  butir.forEach(function(b){ b.atas=b.el.getBoundingClientRect().top+scrollY; });
  menit=Math.max(1,Math.ceil(main.innerText.split(/\s+/).length/KATA_PER_MENIT));
  if(!badan.offsetHeight) return;
  var d='', n=butir.length;
  butir.forEach(function(b,i){
    b.x=5+b.t*12; b.y0=b.a.offsetTop; b.y1=b.y0+b.a.offsetHeight; b.y=(b.y0+b.y1)/2;
    if(!i) d='M'+b.x+' '+(b.y0+9);
    else{
      var p=butir[i-1];
      if(p.x!==b.x) d+='L'+p.x+' '+(p.y1-6)+'C'+p.x+' '+p.y1+' '+b.x+' '+b.y0+' '+b.x+' '+(b.y0+6);
    }
    if(i===n-1) d+='L'+b.x+' '+(b.y1-4);
  });
  jalur.setAttribute('d',d); lewat.setAttribute('d',d);
  panjang=jalur.getTotalLength(); sampel=[];
  for(var s=0;s<=panjang;s+=2){ var q=jalur.getPointAtLength(s); sampel.push([q.y,s]); }
}
function keJalur(y){
  var a=0,b=sampel.length-1;
  while(a<b){ var m=(a+b)>>1; if(sampel[m][0]<y) a=m+1; else b=m; }
  return sampel[a]?sampel[a][1]:0;
}
function hitung(){
  minTunda=0;
  var vh=innerHeight, atasMain=main.getBoundingClientRect().top+scrollY, bawah=atasMain+main.offsetHeight;
  var dasar=lebar.matches?150:190, habis=Math.min(document.documentElement.scrollHeight-vh,bawah-vh);
  var dekat=Math.min(1,Math.max(0,1-(habis-scrollY)/(vh*.6)));
  var garis=scrollY+dasar+dekat*(vh-dasar);
  var i=0, n=butir.length, maju;
  while(i<n-1&&butir[i+1].atas<=garis) i++;
  var akhir=i<n-1?butir[i+1].atas:bawah;
  maju=Math.min(1,Math.max(0,(garis-butir[i].atas)/Math.max(1,akhir-butir[i].atas)));
  if(kunci>=0){ i=kunci; maju=0; }
  var total=Math.min(1,Math.max(0,(garis-butir[0].atas)/Math.max(1,bawah-butir[0].atas)));
  var tamat=scrollY>=habis-4;
  if(i!==aktif){
    aktif=i;
    butir.forEach(function(b,j){
      b.a.classList.toggle('aktif',j===i); b.a.classList.toggle('lewat',j<i);
      if(j===i) b.a.setAttribute('aria-current','location'); else b.a.removeAttribute('aria-current');
    });
    tAktif.textContent=butir[i].nama[bahasa()];
    ikutkan();
  }
  var k=KATA[bahasa()], sisa=tamat?k.tamat:Math.max(1,Math.ceil(menit*(1-total)))+k.sisa;
  if(sisa!==terakhir){ terakhir=tSisa.textContent=kSisa.textContent=sisa; nav.classList.toggle('tamat',tamat); }
  tombol.style.setProperty('--maju',tamat?1:total);
  if(!sampel.length) return;
  var b=butir[i], y=i<n-1?b.y+(butir[i+1].y-b.y)*maju:b.y+(b.y1-4-b.y)*maju;
  tuju=i===0&&maju===0&&kunci<0?0:keJalur(y);
  if(tenang.matches){ kini=tuju; lukis(); } else if(!gerak) gerak=requestAnimationFrame(langkah);
}
function langkah(){
  kini+=(tuju-kini)*.18;
  if(Math.abs(tuju-kini)<.3){ kini=tuju; gerak=0; } else gerak=requestAnimationFrame(langkah);
  lukis();
}
function lukis(){
  lewat.setAttribute('stroke-dasharray',kini+' '+(panjang+10));
  lewat.style.visibility=kini<1?'hidden':'';
}
function ikutkan(){
  if(kotak.scrollHeight<=kotak.clientHeight) return;
  var b=butir[aktif].a, atas=b.offsetTop+badan.offsetTop;
  if(atas<kotak.scrollTop+40||atas+b.offsetHeight>kotak.scrollTop+kotak.clientHeight-40) kotak.scrollTop=atas-kotak.clientHeight/2;
}
function minta(){ if(!minTunda) minTunda=requestAnimationFrame(hitung); }
function ulang(){ ukur(); minta(); }
function tutup(){ if(nav.classList.contains('buka')){ nav.classList.remove('buka'); tombol.setAttribute('aria-expanded','false'); tBuka.textContent=KATA[bahasa()].buka; } }
function lepas(){ if(kunci>=0){ kunci=-1; minta(); } }

tombol.addEventListener('click',function(){
  var b=nav.classList.toggle('buka'); tombol.setAttribute('aria-expanded',b?'true':'false');
  tBuka.textContent=KATA[bahasa()][b?'tutup':'buka'];
  if(b){ ulang(); requestAnimationFrame(ikutkan); }
});
document.addEventListener('click',function(e){ if(!nav.contains(e.target)) tutup(); });
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&nav.classList.contains('buka')){ tutup(); tombol.focus(); }
  if(/^(Arrow|Page|Home|End| )/.test(e.key)) lepas();
});
function berhenti(){ diam=scrollY; }
addEventListener('scroll',function(){
  if(kunci>=0){
    if(diam>=0&&Math.abs(scrollY-diam)>40) kunci=-1;
    else if(diam<0){ clearTimeout(jeda); jeda=setTimeout(berhenti,200); }
  }
  minta();
},{passive:true});
addEventListener('wheel',lepas,{passive:true});
addEventListener('touchmove',lepas,{passive:true});
addEventListener('pointerdown',function(e){ if(!nav.contains(e.target)) lepas(); },{passive:true});
addEventListener('resize',ulang);
document.addEventListener('gk:lang',function(){ teks(); ulang(); });
teks(); ulang();
if(window.ResizeObserver) new ResizeObserver(ulang).observe(main);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(ulang);
})();
