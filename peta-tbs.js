(function(){
'use strict';
var wadah=document.querySelector('[data-peta-tbs]');
if(!wadah||typeof PETA_INDONESIA==='undefined')return;
var P=PETA_INDONESIA.provinsi,K=PETA_INDONESIA.kabupaten,RASIO=PETA_INDONESIA.rasio;
var NAMA_LAIN={'Kepulauan Bangka Belitung':'Bangka Belitung','Kabupaten Batubara':'Kabupaten Batu Bara','Kabupaten Fakfak':'Kabupaten Fak Fak'};
var tenang=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

function buka(g){
  var a=[],pos=0,t=g.t,lebar=46.3,tinggi=17.3,langkah=g===PETA_INDONESIA.rapat?0.24:0.4;
  for(var i=0;i<t.length;i+=3){
    pos+=t[i];
    for(var n=0;n<t[i+1];n++){
      var s=pos+n;
      a.push({x:(s%g.k+.5)*langkah/lebar,y:(Math.floor(s/g.k)+.5)*langkah/tinggi,k:t[i+2],p:K[t[i+2]][0]});
    }
  }
  a.langkah=langkah/lebar;
  return a;
}
var rapat=buka(PETA_INDONESIA.rapat),renggang=buka(PETA_INDONESIA.renggang);

wadah.innerHTML='<div class="pt-kepala"><div><h3>Peta harga TBS Indonesia</h3><p>Arahkan kursor atau sentuh peta untuk melihat provinsi, kabupaten, dan harganya</p></div><p class="pt-jumlah"></p></div>'+
'<div class="pt-bidang"><canvas aria-hidden="true"></canvas><div class="pt-info"><b></b><span></span><strong></strong></div></div>'+
'<div class="pt-pilihan" role="tablist" aria-label="Pilih provinsi pada peta"></div>'+
'<div class="pt-kartu" role="tabpanel" id="ptKartu"><img src="bg-sawit.jpg" alt="Tandan sawit di kebun" loading="lazy"><div class="pt-isi"></div></div>'+
'<p class="pt-catatan">Harga resmi ditetapkan per provinsi, jadi kabupaten dalam satu provinsi memakai harga yang sama<span class="k"></span> Khusus Aceh, harga dibagi menjadi wilayah timur dan barat</p>'+
'<p class="pt-catatan" style="margin-top:4px">Batas wilayah: BPS (2020) via HDX, CC BY 3.0 IGO<span class="k"></span> Peta ini ilustrasi, bukan batas hukum</p>';
var bidang=wadah.querySelector('.pt-bidang'),kanvas=wadah.querySelector('canvas'),info=wadah.querySelector('.pt-info'),pilihan=wadah.querySelector('.pt-pilihan'),isi=wadah.querySelector('.pt-isi');
bidang.style.aspectRatio=String(RASIO);

var harga={},aktif=-1,kab=-1,tingkat=P.map(function(){return 0;}),lebar=0,jalan=0,penanda={};

function el(tag,kelas,teks){var e=document.createElement(tag);if(kelas)e.className=kelas;if(teks!=null)e.textContent=teks;return e;}
function angka(n){return Number(n).toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2});}

var pabrik={};
if(typeof PKS_DATA!=='undefined')Object.keys(PKS_DATA).forEach(function(p){
  pabrik[NAMA_LAIN[p]||p]=Object.keys(PKS_DATA[p]).map(function(k){return {nama:NAMA_LAIN[k]||k,n:PKS_DATA[p][k].length};}).sort(function(a,b){return b.n-a.n;});
});

function gambar(){
  var dpr=Math.min(window.devicePixelRatio||1,3),w=bidang.clientWidth,h=w/RASIO;
  if(!w)return;
  if(kanvas.width!==Math.round(w*dpr)){kanvas.width=Math.round(w*dpr);kanvas.height=Math.round(h*dpr);}
  lebar=w;
  var c=kanvas.getContext('2d'),titik=w<560?renggang:rapat,r=titik.langkah*w*.31;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  var kel=P.map(function(){return [];}),sorot=[];
  titik.forEach(function(d){(d.k===kab?sorot:kel[d.p]).push(d);});
  function isiTitik(a,warna,rr){
    if(!a.length)return;
    c.beginPath();
    a.forEach(function(d){c.moveTo(d.x*w+rr,d.y*h);c.arc(d.x*w,d.y*h,rr,0,6.2832);});
    c.fillStyle=warna;c.fill();
  }
  kel.forEach(function(a,i){
    var t=tingkat[i],d=harga[P[i][0]]?[128,137,130]:[66,74,69],u=[79,203,121];
    isiTitik(a,'rgb('+d.map(function(v,j){return Math.round(v+(u[j]-v)*t);}).join(',')+')',r);
  });
  isiTitik(sorot,'#E6FFEF',r*1.12);
}
function animasi(){
  var lanjut=false;
  tingkat=tingkat.map(function(t,i){var u=i===aktif?1:0;if(tenang||Math.abs(u-t)<.02)return u;lanjut=true;return t+(u-t)*.22;});
  gambar();
  jalan=lanjut?requestAnimationFrame(animasi):0;
}
function segarkan(){if(!jalan)jalan=requestAnimationFrame(animasi);}

function tulisHarga(r){return 'Rp '+angka(r.harga);}
function tulisKartu(){
  var nama=P[aktif][0],data=harga[nama];
  isi.textContent='';
  var atas=el('div','pt-atas'),kiri=el('div');
  kiri.appendChild(el('b','',nama));
  kiri.appendChild(el('small','',kab>=0?K[kab][1]:'Semua kabupaten dan kota'));
  atas.appendChild(kiri);
  var kanan=el('div','pt-harga');
  if(data)data.forEach(function(r){
    var s=el('strong','',tulisHarga(r));s.appendChild(el('i','',' /kg'));kanan.appendChild(s);
    if(r.wilayah){s.classList.add('zona');s.insertBefore(el('small','',r.wilayah),s.firstChild);}
  });
  else kanan.appendChild(el('strong','kosong','Belum ada harga resmi'));
  atas.appendChild(kanan);isi.appendChild(atas);
  if(data){
    var r=data[0],b=el('div','pt-baris');
    b.appendChild(el('em','',r.jenis==='mitra'?'Harga resmi petani mitra':'Harga resmi petani plasma'));
    b.appendChild(el('span','','Tanaman umur 10–20 tahun'));
    b.appendChild(document.createTextNode(', '));
    b.appendChild(el('span','',r.periode));
    data.forEach(function(q){
      if(q.harga_lalu==null)return;
      var d=q.harga-q.harga_lalu,k=Math.abs(d)<.5?'tetap':d>0?'naik':'turun',g=el('div','pt-ubah '+k);
      g.appendChild(el('span','',k==='tetap'?'Tetap':k==='naik'?'Naik':'Turun'));
      if(k!=='tetap')g.appendChild(el('span','',' Rp '+angka(Math.abs(d))+' ('+angka(Math.abs(d)/q.harga_lalu*100)+'%)'));
      if(q.wilayah){g.appendChild(document.createTextNode(', '));g.appendChild(el('span','',q.wilayah));}
      b.appendChild(g);
    });
    isi.appendChild(b);
  }
  var pk=pabrik[nama];
  if(pk&&pk.length){
    var c=el('div','pt-baris');
    c.appendChild(el('em','','Kabupaten dengan pabrik sawit'));
    c.appendChild(el('span','',pk.slice(0,5).map(function(x){return x.nama.replace(/^Kabupaten /,'');}).join(', ')));
    if(pk.length>5)c.appendChild(el('span','',' dan '+(pk.length-5)+' lainnya'));
    isi.appendChild(c);
  }
  if(data&&/^https?:/.test(data[0].sumber||'')){
    var s=el('div','pt-baris'),a=el('a','',new URL(data[0].sumber).hostname.replace(/^www\./,''));
    a.href=data[0].sumber;a.target='_blank';a.rel='noopener';
    s.appendChild(el('span','','Sumber'));s.appendChild(document.createTextNode(' '));s.appendChild(a);
    if(data[0].rekap)s.appendChild(el('span','',' · rekap APKASINDO'));
    isi.appendChild(s);
  }
}
function pilih(p,k,geser){
  if(p===aktif&&k===kab)return;
  aktif=p;kab=k;
  Object.keys(penanda).forEach(function(i){penanda[i].classList.toggle('aktif',+i===p);});
  var ada=false;
  pilihan.querySelectorAll('button').forEach(function(b){
    var on=+b.dataset.p===p;if(on)ada=true;
    b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;
    if(on&&geser&&pilihan.scrollWidth>pilihan.clientWidth)pilihan.scrollTo({left:b.offsetLeft-pilihan.offsetLeft-(pilihan.clientWidth-b.offsetWidth)/2,behavior:tenang?'auto':'smooth'});
  });
  if(!ada&&pilihan.firstChild)pilihan.firstChild.tabIndex=0;
  tulisKartu();segarkan();
}
function tutup(){info.classList.remove('buka');}
function tampilkanInfo(x,y,sentuh){
  var nama=P[aktif][0],data=harga[nama],baru=!info.classList.contains('buka');
  info.children[0].textContent=nama;
  info.children[1].textContent=kab>=0?K[kab][1]:'Semua kabupaten dan kota';
  var h=info.children[2];h.className=data?'':'kosong';h.textContent='';
  if(!data)h.textContent='Belum ada harga resmi';
  else data.forEach(function(r){var d=el('div');d.appendChild(el('i','',tulisHarga(r)+' /kg'));d.firstChild.style.fontStyle='normal';if(r.wilayah){var w=el('span','',r.wilayah);d.appendChild(w);}h.appendChild(d);});
  var w=info.offsetWidth,t=info.offsetHeight,jarak=sentuh?26:16;
  var kx=Math.max(0,Math.min(lebar-w,sentuh?x-w/2:(x+jarak+w>lebar?x-jarak-w:x+jarak)));
  var ky=y-t-jarak;if(ky<-90||bidang.getBoundingClientRect().top+ky<84)ky=y+jarak;
  if(baru)info.style.transition='opacity .15s';
  info.style.transform='translate('+Math.round(kx)+'px,'+Math.round(ky)+'px)';
  if(baru){info.offsetWidth;info.classList.add('buka');requestAnimationFrame(function(){info.style.transition='';});}
}
function arahkan(e){
  var b=bidang.getBoundingClientRect(),w=b.width,h=b.height,x=e.clientX-b.left,y=e.clientY-b.top,sentuh=e.pointerType!=='mouse',dekat=null,jarak=sentuh?14:Math.max(9,rapat.langkah*w*1.4);
  jarak*=jarak;
  rapat.forEach(function(d){var dx=d.x*w-x,dy=d.y*h-y,q=dx*dx+dy*dy;if(q<jarak){jarak=q;dekat=d;}});
  if(!dekat){tutup();return;}
  pilih(dekat.p,dekat.k,true);tampilkanInfo(x,y,sentuh);
}
bidang.addEventListener('pointermove',arahkan);
bidang.addEventListener('pointerdown',arahkan);
bidang.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')tutup();});
document.addEventListener('pointerdown',function(e){if(!bidang.contains(e.target))tutup();});
pilihan.addEventListener('click',function(e){var b=e.target.closest('button');if(b){tutup();pilih(+b.dataset.p,-1,true);}});
pilihan.addEventListener('keydown',function(e){
  var a=[].slice.call(pilihan.children),i=a.indexOf(document.activeElement),n=a.length;
  var ke={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:n-1}[e.key];
  if(ke==null||i<0)return;
  e.preventDefault();ke=(ke+n)%n;tutup();pilih(+a[ke].dataset.p,-1,true);a[ke].focus({preventScroll:true});
});

function isiData(rows){
  harga={};
  (rows||[]).forEach(function(r){
    if(!r||!r.provinsi||!r.harga||String(r.jenis).toLowerCase()==='swadaya')return;
    var p=NAMA_LAIN[r.provinsi]||r.provinsi;(harga[p]=harga[p]||[]).push(r);
  });
  Object.keys(penanda).forEach(function(i){penanda[i].remove();});penanda={};pilihan.textContent='';
  var jumlah=0,teratas=-1;
  P.forEach(function(p,i){
    var d=harga[p[0]];if(!d)return;
    jumlah++;d.sort(function(a,b){return b.harga-a.harga;});
    if(teratas<0||d[0].harga>harga[P[teratas][0]][0].harga)teratas=i;
    var t=el('span','pt-titik');t.style.left=p[1]*100+'%';t.style.top=p[2]*100+'%';bidang.insertBefore(t,info);penanda[i]=t;
    var b=el('button','',p[0]);b.type='button';b.dataset.p=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','ptKartu');pilihan.appendChild(b);
  });
  wadah.querySelector('.pt-jumlah').textContent=jumlah+' provinsi punya harga resmi';
  var p=aktif>=0?aktif:teratas,k=kab;aktif=-1;
  if(p>=0)pilih(p,k,false);else segarkan();
}
if(window.ResizeObserver)new ResizeObserver(function(){if(bidang.clientWidth!==lebar){tutup();gambar();}}).observe(bidang);
else window.addEventListener('resize',gambar);
window.GK_PETA={isi:isiData};
isiData(typeof HARGA_RESMI!=='undefined'?HARGA_RESMI:[]);
})();
