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
  var TOTAL=16005.1;
  var DATA=[['Riau','Riau',3408.7],['Kalimantan Tengah','Central Kalimantan',2164.3],['Kalimantan Barat','West Kalimantan',2157.0],['Kalimantan Timur','East Kalimantan',1486.3],['Sumatera Utara','North Sumatra',1357.2]];
  DATA.push(['Provinsi lain','Other provinces',TOTAL-DATA.reduce(function(a,d){ return a+d[2]; },0)]);
  var NS='http://www.w3.org/2000/svg', CX=190, CY=118, R=150, r=98, K=.64, T=34;
  var cincin=kebun.querySelector('.cincin'), svg=cincin.querySelector('svg'), ket=kebun.querySelector('.cincin-ket');
  var besar=cincin.querySelector('b'), satuan=cincin.querySelector('.sat'), dipilih=-1, tetap=-1, bagian=[], tombol=[];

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
    [['sisi',sisi],['atas',garis(muka)]].forEach(function(x){ var p=document.createElementNS(NS,'path'); p.setAttribute('class',x[0]); p.setAttribute('d',x[1]); g.appendChild(p); });
    bagian.push({g:g,x:Math.cos(tengah)*14,y:Math.sin(tengah)*14*K-5,z:Math.sin(tengah)});
    var t=document.createElement('button'); t.type='button'; t.style.setProperty('--w','var(--g-'+(i+1)+')');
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
  var bacaHarga=function(){ harga=+(sumber?sumber.textContent:'').replace(/\D/g,'')||0; susun(); };
  if(sumber) new MutationObserver(bacaHarga).observe(sumber,{childList:true,characterData:true,subtree:true});
  bacaHarga(); document.addEventListener('gk:lang',susun);
}
})();
