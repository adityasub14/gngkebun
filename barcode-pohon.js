(function(){
'use strict';
var E={};['lKebun','lBlok','lBaris','lAwal','lJumlah','lCetak','lembarLabel'].forEach(function(x){E[x]=document.getElementById(x);});
if(!E.lembarLabel||!window.qrcode) return;
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
function bulat(e,a,b){var n=parseInt(e.value.replace(/\D/g,''),10);return Math.min(b,Math.max(a,isNaN(n)?a:n));}
function nol(n,p){n=String(n);while(n.length<p) n='0'+n;return n;}
function aman(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function gambar(t){
  var q=qrcode(0,'Q');q.addData(t);q.make();
  var n=q.getModuleCount(),d='',r,c,p;
  for(r=0;r<n;r++) for(c=0;c<n;c++) if(q.isDark(r,c)){p=c;while(c+1<n&&q.isDark(r,c+1)) c++;d+='M'+(p+4)+' '+(r+4)+'h'+(c-p+1)+'v1h-'+(c-p+1)+'z';}
  return '<svg viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges" role="img" aria-label="'+aman(t)+'"><path d="'+d+'"/></svg>';
}
function susun(){
  var blok=E.lBlok.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'')||'A01',baris=nol(bulat(E.lBaris,1,999),2),awal=bulat(E.lAwal,1,9999),jumlah=bulat(E.lJumlah,1,60),kebun=E.lKebun.value.trim(),h='';
  for(var i=0;i<jumlah;i++){var k=blok+'-'+baris+'-'+nol(awal+i,3);h+='<div class="label-satu">'+gambar((kebun?kebun+' ':'')+k)+'<b>'+k+'</b>'+(kebun?'<span>'+aman(kebun)+'</span>':'')+'</div>';}
  E.lembarLabel.innerHTML=h;
}
var tunda;
['lKebun','lBlok','lBaris','lAwal','lJumlah'].forEach(function(x){E[x].addEventListener('input',function(){clearTimeout(tunda);tunda=setTimeout(susun,150);});});
var cetak=document.createElement('div');cetak.className='label-cetak';cetak.setAttribute('data-no-tr','');cetak.setAttribute('aria-hidden','true');document.body.appendChild(cetak);
E.lCetak.addEventListener('click',function(){
  clearTimeout(tunda);susun();cetak.innerHTML=E.lembarLabel.innerHTML;document.body.classList.add('cetak-label');
  window.print();
});
window.addEventListener('afterprint',function(){document.body.classList.remove('cetak-label');cetak.innerHTML='';});
susun();
})();
