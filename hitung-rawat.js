(function(){
'use strict';
function $(x){return document.getElementById(x);}
function angka(x){var n=parseFloat($(x).value.replace(/\./g,'').replace(',','.'));return isFinite(n)&&n>0?n:0;}
function desimal(x){var n=parseFloat($(x).value.replace(',','.'));return isFinite(n)&&n>0?n:0;}
function id(n,d){return n.toLocaleString('id-ID',{maximumFractionDigits:d||0});}
function tulis(x,t){$(x).textContent=t;}
function pasang(isian,f){isian.forEach(function(x){$(x).addEventListener('input',f);});f();}
function ribuan(x){$(x).addEventListener('input',function(){var n=this.value.replace(/\D/g,'');this.value=n?(+n).toLocaleString('id-ID'):'';});}
if($('setara')) pasang(['nN','nP','nK','nM'],function(){
  [['nN','sN',46],['nP','sP',36],['nK','sK',60],['nM','sM',26]].forEach(function(a){tulis(a[1],id(Math.min(100,desimal(a[0]))*50/a[2],1)+' kg');});
});
if($('perhara')){ribuan('hHarga');pasang(['hHarga','hBerat','hKadar'],function(){
  var k=desimal('hBerat')*Math.min(100,desimal('hKadar'))/100;
  tulis('hIsi',id(k,1)+' kg');tulis('hHasil',k?'Rp'+id(angka('hHarga')/k):'-');
});}
if($('hitung-semprot')){ribuan('gPohon');pasang(['gPohon','gJari','gCurah','gJalan','gLebar','gTangki','gDosis'],function(){
  var r=desimal('gJari'),luas=angka('gPohon')*Math.PI*r*r,d=desimal('gJalan')*desimal('gLebar'),air=d?10000*desimal('gCurah')/d:0,t=desimal('gTangki');
  tulis('oLuas',id(luas)+' m²');
  tulis('oAir',air?id(air)+' liter':'-');
  tulis('oTangki',air&&t?id(air*luas/10000/t,1):'-');
  tulis('oRacun',air&&t?id(desimal('gDosis')*t/air*1000)+' ml':'-');
});}
})();
