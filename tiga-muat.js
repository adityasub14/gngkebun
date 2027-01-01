(function(){
var e=document.querySelectorAll('[data-adegan]');
if(!e.length) return;
var mulai=false;
function gagal(){ e.forEach(function(x){ x.classList.add('gagal'); }); }
function muat(){ if(mulai) return; mulai=true; import('./adegan3d.js?v=1').catch(gagal); }
if(!('IntersectionObserver' in window)){ muat(); return; }
var o=new IntersectionObserver(function(d){ if(d.some(function(x){ return x.isIntersecting; })){ o.disconnect(); muat(); } },{rootMargin:'900px 0px'});
e.forEach(function(x){ o.observe(x); });
})();
