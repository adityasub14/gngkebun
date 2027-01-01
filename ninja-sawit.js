(function(){
'use strict';
var id=['rTandan','rBerat','rHarga','rKali'],el=id.map(function(x){return document.getElementById(x);});
if(!el[0]) return;
function angka(e){return +e.value.replace(/\D/g,'')||0;}
function rupiah(n){return 'Rp'+n.toLocaleString('id-ID');}
function hitung(){
  var v=el.map(angka),s=v[0]*v[1]*v[2],b=s*v[3];
  document.getElementById('rSekali').textContent=rupiah(s);
  document.getElementById('rBulan').textContent=rupiah(b);
  document.getElementById('rTahun').textContent=rupiah(b*12);
}
el.forEach(function(e){e.addEventListener('input',function(){
  var n=e.value.replace(/\D/g,''); e.value=n?(+n).toLocaleString('id-ID'):''; hitung();
});});
hitung();
})();
