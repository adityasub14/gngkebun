(function(){
var e=[].slice.call(document.querySelectorAll('[data-adegan]'));
if(!e.length) return;
var grup={};
e.forEach(function(x){ var m=x.getAttribute('data-modul')||'adegan3d.js?v=1'; (grup[m]=grup[m]||[]).push(x); });
Object.keys(grup).forEach(function(m){
  var isi=grup[m],mulai=false;
  function gagal(){ isi.forEach(function(x){ x.classList.add('gagal'); }); }
  function muat(){ if(mulai) return; mulai=true; import('./'+m).catch(gagal); }
  if(!('IntersectionObserver' in window)){ muat(); return; }
  var o=new IntersectionObserver(function(d){ if(d.some(function(x){ return x.isIntersecting; })){ o.disconnect(); muat(); } },{rootMargin:'900px 0px'});
  isi.forEach(function(x){ o.observe(x); });
});
})();
