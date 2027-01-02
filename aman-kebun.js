(function(){
'use strict';
function el(i){return document.getElementById(i);}
function angka(e){return +e.value.replace(/\D/g,'')||0;}
function pecah(e){return parseFloat(e.value.replace(',','.'))||0;}
function rp(n){return 'Rp'+Math.round(n).toLocaleString('id-ID');}
function tulis(i,v){el(i).textContent=v;}
function satu(n){return n.toLocaleString('id-ID',{maximumFractionDigits:1});}
function pasang(ids,hitung){
  ids.forEach(function(i){var e=el(i); e.addEventListener('input',function(){
    if(i==='pPotong') e.value=e.value.replace('.',',').replace(/[^\d,]/g,'').replace(/(,.*),/g,'$1');
    else{var n=e.value.replace(/\D/g,''); e.value=n?(+n).toLocaleString('id-ID'):'';}
    hitung();
  });});
  hitung();
}
if(el('upah')) pasang(['uBerat','uPanen','uAngkut','uHarga'],function(){
  var b=angka(el('uBerat')),p=b*angka(el('uPanen')),a=b*angka(el('uAngkut')),j=b*angka(el('uHarga'));
  tulis('uhPanen',rp(p)); tulis('uhAngkut',rp(a));
  tulis('uhSisa',j?(j-p-a<0?'-':'')+rp(Math.abs(j-p-a)):'-');
  tulis('uhBagian',j?satu((p+a)/j*100)+'%':'-');
});
if(el('potong')) pasang(['pBerat','pPotong','pHarga','pLain'],function(){
  var b=angka(el('pBerat')),q=Math.min(pecah(el('pPotong')),100),h=angka(el('pHarga')),l=angka(el('pLain')),d=b*(1-q/100),s=l?(1-h*(1-q/100)/l)*100:-1;
  tulis('phBayar',satu(d)+' kg'); tulis('phHilang',rp(b*h*q/100)); tulis('phUang',rp(d*h));
  tulis('phImpas',s>=0&&h?satu(s)+'%':'-');
});
if(el('modal')) pasang(['bHarga','bHilang','bKurang','bRutin'],function(){
  var h=angka(el('bHarga')),c=angka(el('bHilang'))*Math.min(angka(el('bKurang')),100)/100,n=c-angka(el('bRutin')),d=n*24-h;
  tulis('bhCegah',rp(c)); tulis('bhBersih',(n<0?'-':'')+rp(Math.abs(n)));
  tulis('bhBulan',n>0?Math.ceil(h/n).toLocaleString('id-ID'):'-'); tulis('bhDua',(d<0?'-':'')+rp(Math.abs(d)));
});
if(el('hasil')) pasang(['hBerat','hUpah','hHari','hBiaya'],function(){
  var u=angka(el('hUpah')),k=angka(el('hBerat'))*u,c=angka(el('hBiaya')),n=k-c,t=n*Math.min(angka(el('hHari')),31);
  tulis('hhKotor',rp(k)); tulis('hhBersih',(n<0?'-':'')+rp(Math.abs(n))); tulis('hhBulan',(t<0?'-':'')+rp(Math.abs(t)));
  tulis('hhImpas',u?Math.ceil(c/u).toLocaleString('id-ID')+' kg':'-');
});
})();
