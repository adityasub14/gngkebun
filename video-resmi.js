(function(){
'use strict';
var grid=document.querySelector('.video-grid[data-mingguan]');
if(!grid)return;
var JAM=36e5,HARI=24*JAM,MINGGU=7*HARI,AWAL=Date.UTC(2026,11,28)-7*JAM;
var kartu=[].slice.call(grid.querySelectorAll('.video-kartu')),tampil=+grid.dataset.mingguan,geser=+grid.dataset.geser,ket=document.getElementById('videoMinggu');
var ke=Math.floor((Date.now()-AWAL)/MINGGU),n=kartu.length,mulai=((ke*geser)%n+n)%n;
var urut=kartu.slice(mulai).concat(kartu.slice(0,mulai));
urut.forEach(function(k,i){k.hidden=i>=tampil;grid.appendChild(k);});
function tulis(){
  var en=!!(window.GK_LANG&&GK_LANG.get()==='en'),a=new Date(AWAL+ke*MINGGU),b=new Date(AWAL+ke*MINGGU+6*HARI);
  function bagian(d,o){o.timeZone='Asia/Jakarta';return d.toLocaleDateString(en?'en-GB':'id-ID',o);}
  var th=bagian(a,{year:'numeric'})!==bagian(b,{year:'numeric'}),bl=bagian(a,{month:'long'})!==bagian(b,{month:'long'});
  var dari=bagian(a,th?{day:'numeric',month:'long',year:'numeric'}:bl?{day:'numeric',month:'long'}:{day:'numeric'}),hingga=bagian(b,{day:'numeric',month:'long',year:'numeric'});
  ket.textContent=(en?'This week\'s picks, ':'Pilihan minggu ini, ')+dari+(en?' to ':' sampai ')+hingga;
  ket.hidden=false;
}
if(ket){tulis();document.addEventListener('gk:lang',tulis);document.addEventListener('DOMContentLoaded',tulis);}
})();
(function(){
'use strict';
var layar=document.getElementById('videoLayar');
if(!layar)return;
var kotak=layar.querySelector('.video-bingkai'),judul=document.getElementById('videoJudul'),asli=document.getElementById('videoAsli'),kini=null;
function en(){return !!(window.GK_LANG&&GK_LANG.get()==='en');}
function tulis(){if(kini)judul.textContent=kini.querySelector('b').textContent;}
function tandai(k){if(kini)kini.removeAttribute('aria-current');kini=k;if(k)k.setAttribute('aria-current','true');}
document.querySelector('.video-grid').addEventListener('click',function(e){
  var k=e.target.closest('[data-video]');
  if(!k||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  tandai(k);tulis();
  asli.href=k.href;
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+k.getAttribute('data-video')+'?autoplay=1&rel=0&playsinline=1&hl='+(en()?'en':'id');
  f.title=judul.textContent;
  f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
  f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  kotak.replaceChildren(f);
  layar.hidden=false;
  judul.focus({preventScroll:true});
  layar.scrollIntoView({behavior:'smooth',block:'start'});
});
document.getElementById('videoTutup').addEventListener('click',function(){
  var k=kini;
  kotak.replaceChildren();layar.hidden=true;tandai(null);
  if(k){k.focus({preventScroll:true});k.scrollIntoView({behavior:'smooth',block:'center'});}
});
document.addEventListener('gk:lang',function(){setTimeout(tulis,60);});
window.addEventListener('gk:lang',function(){setTimeout(tulis,60);});
})();
