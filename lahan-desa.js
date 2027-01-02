(function(){
'use strict';
var a=document.getElementById('jTon'),b=document.getElementById('jOngkos');
function angka(e){return +e.value.replace(/\D/g,'').slice(0,10)||0;}
function rupiah(n){return 'Rp'+n.toLocaleString('id-ID');}
function hitung(){
  var s=angka(a)*angka(b);
  document.getElementById('jBulan').textContent=rupiah(s);
  document.getElementById('jTahun').textContent=rupiah(s*12);
}
if(a&&b){
  [a,b].forEach(function(e){e.addEventListener('input',function(){var n=angka(e);e.value=n?n.toLocaleString('id-ID'):'';hitung();});});
  hitung();
}
var t=document.getElementById('salinSurat'),isi=document.getElementById('isiSurat');
if(!t||!isi) return;
var ikon=t.innerHTML,waktu;
function nama(sudah){
  var en=window.GK_LANG&&GK_LANG.get()==='en',s=sudah?(en?'Copied':'Tersalin'):(en?'Copy letter':'Salin surat');
  t.title=s;t.setAttribute('aria-label',s);
}
function selesai(){
  t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';t.classList.add('sudah');nama(true);
  clearTimeout(waktu);waktu=setTimeout(function(){t.innerHTML=ikon;t.classList.remove('sudah');nama(false);},1800);
}
function cara2(s){
  var x=document.createElement('textarea');x.value=s;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();
  try{if(document.execCommand('copy')) selesai();}catch(e){}
  x.remove();
}
t.addEventListener('click',function(){
  var s=isi.innerText.trim();
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(selesai,function(){cara2(s);});
  else cara2(s);
});
document.addEventListener('gk:lang',function(){nama(false);});
nama(false);
})();
