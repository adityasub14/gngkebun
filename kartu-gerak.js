(function(){
'use strict';
var kebun=document.getElementById('kebunSawit'), tukar=document.getElementById('tukarTbs');
function en(){ return !!(window.GK_LANG&&GK_LANG.get()==='en'); }
function angka(el,s){
  if(el.getAttribute('data-v')===s) return;
  el.setAttribute('data-v',s); el.textContent='';
  s.split('').forEach(function(c,n){ var i=document.createElement('i'); i.textContent=c; i.style.setProperty('--n',n); el.appendChild(i); });
}

if(kebun){
  var TOTAL=16013.04;
  var DATA=[['Riau','Riau',3371.42],['Kalimantan Barat','Kalimantan Barat',2209.64],['Kalimantan Tengah','Kalimantan Tengah',2147.08],['Kalimantan Timur','Kalimantan Timur',1441.49],['Sumatera Utara','Sumatera Utara',1351.37]];
  DATA.push(['Provinsi lain','Other provinces',TOTAL-DATA.reduce(function(a,d){ return a+d[2]; },0)]);
  var NS='http://www.w3.org/2000/svg', CX=190, CY=118, R=150, r=96, K=.64, T=28;
  var cincin=kebun.querySelector('.cincin'), svg=cincin.querySelector('svg'), ket=kebun.querySelector('.cincin-ket');
  var besar=cincin.querySelector('b'), satuan=cincin.querySelector('.sat'), dipilih=-1, tetap=-1, bagian=[], tombol=[];

  var buat=function(n,o,w){ var e=document.createElementNS(NS,n); Object.keys(o).forEach(function(k){ e.setAttribute(k,o[k]); }); w.appendChild(e); return e; };
  var gradasi=function(id,o,s,w){ o.id=id; o.gradientUnits='userSpaceOnUse'; var g=buat('linearGradient',o,w); s.forEach(function(x){ buat('stop',{offset:x[0],'class':x[1]},g); }); };
  var teduh=buat('radialGradient',{id:'kbTeduh'},svg);
  buat('stop',{offset:.5,'class':'kb-teduh','stop-opacity':0},teduh); buat('stop',{offset:.72,'class':'kb-teduh'},teduh); buat('stop',{offset:1,'class':'kb-teduh','stop-opacity':0},teduh);
  buat('ellipse',{'class':'alas',cx:CX,cy:CY+T+16,rx:R+22,ry:R*K+12,fill:'url(#kbTeduh)'},svg);

  var titik=function(j,s){ return [CX+j*Math.cos(s),CY+j*K*Math.sin(s)]; };
  var garis=function(p){ return 'M'+p.map(function(q){ return q[0].toFixed(1)+' '+q[1].toFixed(1); }).join('L')+'Z'; };
  var searah=function(p){
    var l=0; p.forEach(function(a,i){ var b=p[(i+1)%p.length]; l+=a[0]*b[1]-b[0]*a[1]; });
    return l<0?p.slice().reverse():p;
  };
  var sudut=-Math.PI/2;
  DATA.forEach(function(d,i){
    var a=sudut, b=sudut+d[2]/TOTAL*2*Math.PI, luar=[], dalam=[], n=Math.max(6,Math.ceil((b-a)*18)), k; sudut=b;
    var gl=6/R, gd=6/r;
    for(k=0;k<=n;k++){ luar.push(titik(R,a+gl+(b-a-2*gl)*k/n)); dalam.unshift(titik(r,a+gd+(b-a-2*gd)*k/n)); }
    var muka=luar.concat(dalam), bawah=muka.map(function(q){ return [q[0],q[1]+T]; }), sisi=garis(searah(bawah));
    muka.forEach(function(q,m){ var o=(m+1)%muka.length; sisi+=garis(searah([q,muka[o],bawah[o],bawah[m]])); });
    var g=document.createElementNS(NS,'g'), tengah=(a+b)/2;
    g.style.setProperty('--w','var(--g-'+(i+1)+')');
    g.style.setProperty('--n',i);
    gradasi('kbAtas'+i,{x1:CX-R,y1:CY-R*K,x2:CX+R*.6,y2:CY+R*K},[[0,'kb-terang'],[.75,'kb-warna']],g);
    gradasi('kbSisi'+i,{x1:CX-R,y1:0,x2:CX+R,y2:0},[[0,'kb-sisi-1'],[.38,'kb-sisi-2'],[1,'kb-sisi-3']],g);
    [['sisi',sisi],['atas',garis(muka)]].forEach(function(x){ var p=document.createElementNS(NS,'path'); p.setAttribute('class',x[0]); p.setAttribute('d',x[1]); p.style.fill=p.style.stroke='url(#kb'+(x[0]==='sisi'?'Sisi':'Atas')+i+')'; g.appendChild(p); });
    bagian.push({g:g,x:Math.cos(tengah)*14,y:Math.sin(tengah)*14*K-5,z:Math.sin(tengah)});
    var t=document.createElement('button'); t.type='button'; t.style.setProperty('--w','var(--g-'+(i+1)+')'); t.style.setProperty('--p',d[2]/TOTAL*100+'%');
    var li=document.createElement('li'); li.appendChild(t); ket.appendChild(li); tombol.push(t);
    [g,t].forEach(function(e){
      e.addEventListener('pointerenter',function(v){ if(v.pointerType==='mouse') pilih(i); });
      e.addEventListener('pointerleave',function(v){ if(v.pointerType==='mouse') pilih(tetap); });
      e.addEventListener('click',function(){ tetap=tetap===i?-1:i; pilih(tetap); });
    });
    t.addEventListener('focus',function(){ if(t.matches(':focus-visible')) pilih(i); });
    t.addEventListener('blur',function(){ pilih(tetap); });
  });
  bagian.slice().sort(function(a,b){ return a.z-b.z; }).forEach(function(b){ svg.appendChild(b.g); });
  document.addEventListener('click',function(e){ if(tetap>=0&&!kebun.contains(e.target)){ tetap=-1; pilih(-1); } });

  var pilih=function(i){
    dipilih=i;
    cincin.classList.toggle('pilih',i>=0); ket.classList.toggle('pilih',i>=0);
    bagian.forEach(function(b,j){ b.g.classList.toggle('on',i===j); b.g.style.transform=i===j?'translate('+b.x+'px,'+b.y+'px)':''; });
    tombol.forEach(function(t,j){ t.classList.toggle('on',i===j); });
    angka(besar,((i<0?TOTAL:DATA[i][2])/1000).toLocaleString(en()?'en-US':'id-ID',{minimumFractionDigits:1,maximumFractionDigits:1}));
  };
  var tulis=function(){
    var e=en()?1:0;
    kebun.querySelector('h2').textContent=e?'Oil palm land in Indonesia':'Luas kebun sawit Indonesia';
    satuan.textContent=e?'million ha':'juta ha';
    kebun.querySelector('.kecil').textContent=e?'Statistics Indonesia (BPS), 2024':'Badan Pusat Statistik, 2024';
    svg.setAttribute('aria-label',e?'Ring chart of oil palm land by province':'Diagram cincin luas kebun sawit menurut provinsi');
    DATA.forEach(function(d,i){
      tombol[i].textContent=d[e]+' ';
      var s=document.createElement('span'); s.textContent=Math.round(d[2]/TOTAL*100)+'%'; tombol[i].appendChild(s);
    });
    besar.removeAttribute('data-v'); pilih(dipilih);
  };
  tulis(); document.addEventListener('gk:lang',tulis);
  if(window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    kebun.classList.add('tunggu');
    var lihat=new IntersectionObserver(function(r){ if(r[r.length-1].isIntersecting){ lihat.disconnect(); kebun.classList.remove('tunggu'); kebun.classList.add('masuk'); } },{threshold:.3});
    lihat.observe(cincin);
  }
}

if(tukar){
  var kotak=tukar.querySelectorAll('.tukar-kotak'), wadah=tukar.querySelector('.tukar'), balik=tukar.querySelector('.tukar-balik'), sumber=document.getElementById('tbsAvg');
  var dariUang=false, kg=1000, uang=5000000, harga=0;
  var fmt=function(n){ return Math.round(n).toLocaleString('id-ID'); };
  var sisi=[].map.call(kotak,function(k){ return {k:k,label:k.querySelector('label'),masuk:k.querySelector('input'),hasil:k.querySelector('output'),sat:k.querySelector('b'),kecil:k.querySelector('small')}; });
  var hitung=function(){
    var a=sisi[0], b=sisi[1], aktif=dariUang?b:a, h=dariUang?a:b;
    var n=harga?(dariUang?Math.ceil(uang/harga):kg*harga):null;
    angka(h.hasil,n===null?'-':fmt(n)); h.hasil.classList.add('angka');
    if(document.activeElement!==aktif.masuk||!aktif.masuk.value) aktif.masuk.value=document.activeElement===aktif.masuk&&!(dariUang?uang:kg)?'':fmt(dariUang?uang:kg);
  };
  var susun=function(){
    var e=en(), a=sisi[0], b=sisi[1];
    tukar.querySelector('h2').textContent=e?'FFB to money':'Hitung uang TBS';
    a.label.textContent=dariUang?(e?'You need to sell':'Perlu dijual'):(e?'You sell':'Anda jual');
    b.label.textContent=dariUang?(e?'You want':'Uang yang diinginkan'):(e?'Estimated money':'Perkiraan uang');
    a.sat.textContent=e?'kg FFB':'kg TBS'; b.sat.textContent='rupiah';
    a.kecil.textContent=''; b.kecil.textContent=harga?(e?'Average official price Rp ':'Harga resmi rata-rata Rp ')+fmt(harga)+'/kg':'';
    balik.setAttribute('aria-label',e?'Swap direction':'Balik arah hitungan');
    sisi.forEach(function(s,i){ var isi=(i===1)===dariUang; s.k.classList.toggle('isi',isi); s.masuk.hidden=!isi; s.hasil.hidden=isi; });
    a.masuk.style.display=dariUang?'none':''; b.masuk.style.display=dariUang?'':'none';
    a.hasil.style.display=dariUang?'':'none'; b.hasil.style.display=dariUang?'none':'';
    wadah.classList.toggle('balik',dariUang);
    hitung();
  };
  sisi.forEach(function(s,i){
    s.masuk.addEventListener('input',function(){
      var akhir=s.masuk.value.length-s.masuk.selectionEnd, d=s.masuk.value.replace(/\D/g,'').slice(0,i?11:7), n=+d||0;
      if(i) uang=n; else kg=n;
      s.masuk.value=d?fmt(n):'';
      var p=Math.max(0,s.masuk.value.length-akhir); s.masuk.setSelectionRange(p,p);
      hitung();
    });
    s.masuk.addEventListener('blur',function(){ hitung(); });
    s.k.addEventListener('click',function(e){ if(s.k.classList.contains('isi')&&e.target!==s.masuk) s.masuk.focus(); });
  });
  balik.addEventListener('click',function(){
    if(harga){ if(dariUang) kg=Math.max(100,Math.round(uang/harga/100)*100); else uang=Math.max(100000,Math.round(kg*harga/100000)*100000); }
    dariUang=!dariUang; susun();
  });
  var ikon={
    kirim:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    salin:'<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5V4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',
    ulang:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
    hitung:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01"/>',
    jadi:'<path d="m5 12.5 4.5 4.5L19 7.5"/>'
  };
  var gambar=function(e,n){ e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ikon[n]+'</svg>'; };
  var pesan=function(){
    var e=en(), n=harga?(dariUang?Math.ceil(uang/harga):kg*harga):0;
    var s=dariUang?(e?'To get Rp '+fmt(uang)+' you need to sell about '+fmt(n)+' kg of FFB':'Untuk mendapat Rp '+fmt(uang)+' perlu menjual sekitar '+fmt(n)+' kg TBS'):(e?fmt(kg)+' kg of FFB is worth about Rp '+fmt(n):fmt(kg)+' kg TBS nilainya sekitar Rp '+fmt(n));
    return s+'\n'+(e?'Average official price Rp ':'Harga resmi rata-rata Rp ')+fmt(harga)+'/kg\nhttps://gunungkebun.com';
  };
  var aksi=document.createElement('div'); aksi.className='aksi';
  var daftar=[['kirim','Kirim ke WhatsApp','Send on WhatsApp',-54,-29],['salin','Salin hasil','Copy result',-5,-30],['ulang','Ulangi','Start over',28,6],['hitung','Kalkulator lengkap','Full calculator',30,55]].map(function(d,n){
    var t=document.createElement(d[0]==='hitung'?'a':'button');
    if(d[0]==='hitung') t.href='kalkulator.html'; else t.type='button';
    t.style.cssText='--n:'+n+';--x:'+d[3]+'px;--y:'+d[4]+'px';
    gambar(t,d[0]); aksi.appendChild(t);
    return {t:t,d:d};
  });
  wadah.insertBefore(aksi,wadah.firstChild);
  var tandai=function(){ var t=daftar[1].t; gambar(t,'jadi'); t.classList.add('jadi'); setTimeout(function(){ gambar(t,'salin'); t.classList.remove('jadi'); },1600); };
  daftar[0].t.addEventListener('click',function(){ if(harga) window.open('https://wa.me/?text='+encodeURIComponent(pesan()),'_blank','noopener'); });
  daftar[1].t.addEventListener('click',function(){ if(harga&&navigator.clipboard) navigator.clipboard.writeText(pesan()).then(tandai,function(){}); });
  daftar[2].t.addEventListener('click',function(){ kg=1000; uang=5000000; dariUang=false; susun(); });
  var namai=function(){ daftar.forEach(function(x){ var s=x.d[en()?2:1]; x.t.title=s; x.t.setAttribute('aria-label',s); }); };
  namai(); document.addEventListener('gk:lang',namai);
  var tunda=0, buka=function(b){ clearTimeout(tunda); if(b) wadah.classList.add('buka'); else tunda=setTimeout(function(){ if(!aksi.contains(document.activeElement)||!document.activeElement.matches(':focus-visible')) wadah.classList.remove('buka'); },260); };
  if(matchMedia('(hover:hover)').matches){
    wadah.addEventListener('pointerenter',function(){ buka(true); });
    wadah.addEventListener('pointerleave',function(){ buka(false); });
    wadah.addEventListener('focusin',function(){ buka(true); });
    wadah.addEventListener('focusout',function(){ if(!wadah.matches(':hover')) buka(false); });
  } else if(window.IntersectionObserver){
    new IntersectionObserver(function(r){ wadah.classList.toggle('buka',r[r.length-1].isIntersecting); },{threshold:.55}).observe(wadah);
  } else wadah.classList.add('buka');
  var bacaHarga=function(){ harga=+(sumber?sumber.textContent:'').replace(/\D/g,'')||0; susun(); };
  if(sumber) new MutationObserver(bacaHarga).observe(sumber,{childList:true,characterData:true,subtree:true});
  bacaHarga(); document.addEventListener('gk:lang',susun);
}
})();
