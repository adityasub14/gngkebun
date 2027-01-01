(function(){
'use strict';
var el=function(i){return document.getElementById(i);};
function en(){return !!(window.GK_LANG&&GK_LANG.get()==='en');}
function t(a,b){return en()?b:a;}
function f(x,d){return x.toLocaleString(en()?'en-US':'id-ID',{maximumFractionDigits:d||0,minimumFractionDigits:0});}
var KUNCI='gk_ukur_kebun',CONTOH=[[0.512345,101.447812],[0.512690,101.449020],[0.512100,101.449610],[0.511260,101.449180],[0.511180,101.447960]];
var titik=[],contoh=false,pesan=null,sibuk=false,luasDiubah=false;
try{titik=(JSON.parse(localStorage.getItem(KUNCI))||[]).filter(function(p){return Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1]);});}catch(e){}
function simpan(){try{if(titik.length&&!contoh)localStorage.setItem(KUNCI,JSON.stringify(titik));else if(!contoh)localStorage.removeItem(KUNCI);}catch(e){}}

function datar(p){
  var n=p.length,la=0,lo=0;
  p.forEach(function(x){la+=x[0]/n;lo+=x[1]/n;});
  var r=Math.PI/180,a=6378137,e2=0.00669437999014,s=Math.sin(la*r),w=1-e2*s*s;
  var ky=a*(1-e2)/Math.pow(w,1.5)*r,kx=a/Math.sqrt(w)*Math.cos(la*r)*r;
  return p.map(function(x){return [(x[1]-lo)*kx,(x[0]-la)*ky];});
}
function luas(m){var s=0;m.forEach(function(a,i){var b=m[(i+1)%m.length];s+=a[0]*b[1]-b[0]*a[1];});return Math.abs(s)/2;}
function keliling(m){var s=0;m.forEach(function(a,i){var b=m[(i+1)%m.length];s+=Math.hypot(a[0]-b[0],a[1]-b[1]);});return s;}
function arah(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function bersilang(m){
  var n=m.length;
  for(var i=0;i<n;i++)for(var j=i+2;j<n;j++){
    if(i===0&&j===n-1)continue;
    var a=m[i],b=m[i+1],c=m[j],d=m[(j+1)%n];
    if(arah(a,b,c)*arah(a,b,d)<0&&arah(c,d,a)*arah(c,d,b)<0)return true;
  }
  return false;
}

function gambar(m,silang){
  var s='';
  for(var x=40;x<400;x+=40)s+='<path class="kisi" d="M'+x+' 0V260"/>';
  for(var y=20;y<260;y+=40)s+='<path class="kisi" d="M0 '+y+'H400"/>';
  if(!m.length){el('uGambar').innerHTML=s+'<text class="redup" x="200" y="134">'+t('Gambar kebun muncul di sini','Your farm appears here')+'</text>';return;}
  var xs=m.map(function(p){return p[0];}),ys=m.map(function(p){return p[1];});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
  var k=Math.min(310/Math.max(x1-x0,20),166/Math.max(y1-y0,20));
  var q=m.map(function(p){return [200+(p[0]-(x0+x1)/2)*k,116-(p[1]-(y0+y1)/2)*k];});
  if(q.length>1)s+='<path class="lahan'+(silang?' silang':'')+'" d="M'+q.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join('L')+(q.length>2?'Z':'')+'"/>';
  q.forEach(function(p,i){
    s+='<rect class="titik" x="'+(p[0]-10).toFixed(1)+'" y="'+(p[1]-10).toFixed(1)+'" width="20" height="20" rx="6"/><text x="'+p[0].toFixed(1)+'" y="'+(p[1]+4.5).toFixed(1)+'">'+(i+1)+'</text>';
  });
  if(q.length>1){
    var u=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000].filter(function(v){return v*k<=110;}).pop()||1;
    s+='<path class="skala" d="M16 236v6h'+(u*k).toFixed(1)+'v-6"/><text class="redup" x="16" y="228" style="text-anchor:start">'+(u>=1000?f(u/1000)+' km':f(u)+' m')+'</text><text class="redup" x="384" y="243" style="text-anchor:end">'+t('Utara di atas','North is up')+'</text>';
  }
  el('uGambar').innerHTML=s;
}
function baris(a){return a.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</dd></div>';}).join('');}

function tampil(){
  var m=titik.length?datar(titik):[],cukup=m.length>2,silang=cukup&&bersilang(m),h='';
  gambar(m,silang);
  if(cukup&&!silang){
    var L=luas(m),ha=L/10000;
    h=baris([[t('Luas','Area'),f(ha,2)+' '+t('hektare','hectares'),f(L)+' m²'],[t('Keliling','Perimeter'),f(keliling(m))+' m'],[t('Perkiraan jumlah pohon','Estimated palms'),f(ha*130)+' '+t('sampai','to')+' '+f(ha*143),t('130 sampai 143 pohon per hektare','130 to 143 palms per hectare')],[t('Jumlah titik','Points'),f(m.length)]]);
    if(!luasDiubah&&!contoh){el('jLuas').value=f(ha,2);pohon();}
  }
  el('uHasil').innerHTML=h;
  el('uSimpan').hidden=!cukup||silang||contoh;
  el('uBatal').hidden=el('uUlang').hidden=!titik.length;
  el('uBatal').hidden=!titik.length||contoh;
  el('uContoh').hidden=!!titik.length;
  var p=pesan?t(pesan[0],pesan[1]):
    contoh?t('Ini contoh, tekan Ambil titik di sini untuk mulai dengan kebun Anda','This is an example, press Record this point to start with your own farm'):
    silang?t('Garis batas bersilangan, periksa urutan titik atau hapus titik terakhir','The boundary crosses itself, check the order of points or remove the last one'):
    !titik.length?t('Belum ada titik, mulai dari satu sudut kebun','No points yet, start from one corner of the farm'):
    !cukup?t('Lanjut ke sudut berikutnya, perlu paling sedikit 3 titik','Go to the next corner, at least 3 points are needed'):
    t('Tambah titik bila masih ada sudut yang belum dicatat','Add points if any corner is still missing');
  if(pesan&&silang&&!sibuk)p=t('Garis batas bersilangan, periksa urutan titik atau hapus titik terakhir','The boundary crosses itself, check the order of points or remove the last one');
  el('uStatus').textContent=p;
}

function ambil(){
  if(sibuk)return;
  if(!navigator.geolocation||!window.isSecureContext){pesan=['GPS tidak tersedia di peramban ini, ketik koordinatnya di bawah','GPS is not available in this browser, type the coordinates below'];tampil();return;}
  if(contoh){contoh=false;titik=[];}
  sibuk=true;el('uAmbil').disabled=true;
  var baca=[],selesai=false,galat=null,id;
  pesan=['Membaca GPS, diam di tempat sekitar 10 detik','Reading GPS, stay still for about 10 seconds'];tampil();
  function usai(){
    if(selesai)return;selesai=true;
    navigator.geolocation.clearWatch(id);clearTimeout(w1);clearTimeout(w2);
    sibuk=false;el('uAmbil').disabled=false;
    if(!baca.length){
      pesan=galat&&galat.code===1?['Izin lokasi ditolak, aktifkan lokasi untuk situs ini di pengaturan peramban','Location permission was denied, allow it for this site in your browser settings']:['Sinyal GPS belum didapat, pindah ke tempat terbuka lalu coba lagi','No GPS signal yet, move to an open spot and try again'];
      tampil();return;
    }
    var j=0,a=0,b=0,te=Infinity;
    baca.forEach(function(c){var w=1/Math.pow(Math.max(c.accuracy,1),2);j+=w;a+=c.latitude*w;b+=c.longitude*w;te=Math.min(te,c.accuracy);});
    titik.push([+(a/j).toFixed(7),+(b/j).toFixed(7)]);simpan();
    var n=titik.length,r=Math.max(1,Math.round(te));
    pesan=te>15?['Titik '+n+' tersimpan, tetapi sinyal lemah dengan ketelitian sekitar '+r+' meter, sebaiknya hapus dan ulangi di tempat terbuka','Point '+n+' saved, but the signal is weak at about '+r+' metres, better remove it and try again in the open']:['Titik '+n+' tersimpan dengan ketelitian sekitar '+r+' meter, lanjut ke sudut berikutnya','Point '+n+' saved with a precision of about '+r+' metres, go to the next corner'];
    tampil();
  }
  var w1=setTimeout(function(){if(baca.length)usai();},10000),w2=setTimeout(usai,30000);
  var mulai=Date.now();
  id=navigator.geolocation.watchPosition(function(p){baca.push(p.coords);if(Date.now()-mulai>=10000)usai();},function(e){galat=e;if(e.code===1)usai();},{enableHighAccuracy:true,maximumAge:0,timeout:28000});
  if(selesai)navigator.geolocation.clearWatch(id);
}

function urai(s){
  var hasil=[];
  var b=s.split(/\n/).map(function(x){return x.trim();}).filter(Boolean);
  for(var i=0;i<b.length;i++){
    var a=b[i].indexOf('.')>=0?b[i].match(/-?\d+(?:\.\d+)?/g):b[i].match(/-?\d+,\d+/g);
    if(!a||a.length!==2)return {salah:i+1};
    a=a.map(function(x){return parseFloat(x.replace(',','.'));});
    if(Math.abs(a[0])>90)a.reverse();
    if(Math.abs(a[0])>90||Math.abs(a[1])>180)return {salah:i+1};
    hasil.push(a);
  }
  var n=hasil.length;
  if(n>3&&hasil[0][0]===hasil[n-1][0]&&hasil[0][1]===hasil[n-1][1])hasil.pop();
  return {titik:hasil};
}

el('uAmbil').addEventListener('click',ambil);
el('uContoh').addEventListener('click',function(){if(sibuk)return;contoh=true;pesan=null;titik=CONTOH.slice();tampil();});
el('uBatal').addEventListener('click',function(){if(sibuk)return;titik.pop();pesan=null;simpan();tampil();});
el('uUlang').addEventListener('click',function(){
  if(sibuk)return;
  if(contoh){contoh=false;titik=[];try{titik=JSON.parse(localStorage.getItem(KUNCI))||[];}catch(e){}}
  else titik=[];
  pesan=null;simpan();tampil();
});
el('uPakai').addEventListener('click',function(){
  if(sibuk)return;
  var r=urai(el('uTeks').value);
  if(r.salah)pesan=['Baris '+r.salah+' belum terbaca, tulis lintang dan bujur seperti contoh','Line '+r.salah+' could not be read, write latitude and longitude as in the example'];
  else if(r.titik.length<3)pesan=['Isi paling sedikit 3 titik','Enter at least 3 points'];
  else{contoh=false;titik=r.titik;simpan();pesan=[titik.length+' titik dipakai','Using '+titik.length+' points'];}
  tampil();
});
el('uKml').addEventListener('click',function(){
  var k=titik.concat([titik[0]]).map(function(p){return p[1].toFixed(6)+','+p[0].toFixed(6)+',0';}).join(' ');
  var x='<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Peta kebun</name><Placemark><name>Kebun sawit '+f(luas(datar(titik))/10000,2)+' ha</name><Style><LineStyle><color>ff3f8512</color><width>3</width></LineStyle><PolyStyle><color>553f8512</color></PolyStyle></Style><Polygon><outerBoundaryIs><LinearRing><coordinates>'+k+'</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark></Document></kml>';
  var u=URL.createObjectURL(new Blob([x],{type:'application/vnd.google-earth.kml+xml'})),a=document.createElement('a');
  a.href=u;a.download='peta-kebun.kml';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},2000);
  pesan=['Peta diunduh sebagai peta-kebun.kml','Map downloaded as peta-kebun.kml'];tampil();
});
el('uSalin').addEventListener('click',function(){
  var s=titik.map(function(p){return p[0].toFixed(6)+', '+p[1].toFixed(6);}).join('\n');
  function ok(){pesan=['Koordinat disalin, urutannya lintang lalu bujur','Coordinates copied, latitude first then longitude'];tampil();}
  function gagal(){el('uTeks').value=s;document.querySelector('.ukur-ketik').open=true;pesan=['Koordinat ditulis di kotak bawah, salin dari sana','Coordinates are in the box below, copy them from there'];tampil();}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(ok,gagal);else gagal();
});

var JARAK=[8.77,9,9.2,9.42],jp=el('jJarak');
function pilihan(){var v=jp.value||'9.2';jp.innerHTML=JARAK.map(function(x){return '<option value="'+x+'">'+f(x,2)+' '+t('meter','metres')+'</option>';}).join('');jp.value=v;}
function angka(s){s=s.trim();if(en())s=s.replace(/,/g,'');else s=/,/.test(s)?s.replace(/\./g,'').replace(',','.'):s;var n=parseFloat(s);return n>0&&n<=100000?n:0;}
function pohon(){
  var j=+jp.value,b=j*Math.sqrt(3)/2,h=Math.round(10000/(j*b)),l=angka(el('jLuas').value);
  el('jHasil').innerHTML=baris([[t('Jarak antar baris','Distance between rows'),f(b,2)+' m'],[t('Pohon per hektare','Palms per hectare'),f(h)],[t('Seluruh kebun','Whole farm'),l?f(h*l)+' '+t('pohon','palms'):t('Isi luas tanam','Enter the area')]]);
  var k=86,r=k*Math.sqrt(3)/2,s='',p=[];
  for(var x=0;x<5;x++)for(var y=-1;y<4;y++)p.push([52+x*r,44+y*k+(x%2?k/2:0)]);
  p.forEach(function(c){
    if(c[1]<-20||c[1]>280)return;
    for(var i=0;i<4;i++){var a=i*Math.PI/4,dx=15*Math.cos(a),dy=15*Math.sin(a);s+='<path class="jari" d="M'+(c[0]-dx).toFixed(1)+' '+(c[1]-dy).toFixed(1)+'L'+(c[0]+dx).toFixed(1)+' '+(c[1]+dy).toFixed(1)+'"/>';}
  });
  var A=[52+2*r,44+k],B=[52+2*r,44+2*k],C=[52+3*r,44+1.5*k];
  s='<path class="lahan" d="M'+A+'L'+B+'L'+C+'Z"/>'+s;
  s+='<path class="bantu" d="M'+(A[0]-22)+' '+A[1]+'V'+B[1]+'M'+(A[0]-27)+' '+A[1]+'h10M'+(A[0]-27)+' '+B[1]+'h10"/><text x="'+(A[0]-46)+'" y="'+(C[1]-22)+'">'+f(j,2)+' m</text>';
  s+='<path class="bantu" d="M'+A[0]+' 238H'+C[0]+'M'+A[0]+' 233v10M'+C[0]+' 233v10"/><text x="'+(C[0]+34)+'" y="243">'+f(b,2)+' m</text>';
  el('jGambar').innerHTML=s;
}
jp.addEventListener('change',pohon);
el('jLuas').addEventListener('input',function(){luasDiubah=true;pohon();});
function semua(){pilihan();pohon();tampil();}
semua();
document.addEventListener('DOMContentLoaded',semua);
document.addEventListener('gk:lang',function(){
  var s=el('jLuas'),v=s.value.trim(),n=parseFloat(en()?v.replace(/\./g,'').replace(',','.'):v.replace(/,/g,''));
  if(/,/.test(v)||/\./.test(v)){if(n>0)s.value=f(n,2);}
  semua();
});

var dn=el('denahBlok'),tb=[].slice.call(dn.querySelectorAll('button'));
tb.forEach(function(b){b.addEventListener('click',function(){
  var nyala=b.getAttribute('aria-pressed')!=='true';
  tb.forEach(function(x){x.setAttribute('aria-pressed',x===b&&nyala?'true':'false');});
  if(nyala)dn.setAttribute('data-sorot',b.getAttribute('data-lapis'));else dn.removeAttribute('data-sorot');
});});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('jalan-gambar');io.unobserve(x.target);}});},{threshold:.45});
  [].slice.call(document.querySelectorAll('.bingkai')).forEach(function(x){x.classList.add('siap');io.observe(x);});
}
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
