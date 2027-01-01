(function(){
  'use strict';
  var JEDA=3000, LAMA=700;
  function siap(img){
    if(img.dataset.src){ img.src=img.dataset.src; img.removeAttribute('data-src'); }
    return img.complete&&img.naturalWidth>0;
  }
  function terlihat(el){
    var r=el.getBoundingClientRect();
    return r.width>0&&r.bottom>0&&r.top<window.innerHeight;
  }
  function geser(kotak){
    var f=[].slice.call(kotak.querySelectorAll('img')), i=f.findIndex(function(x){return x.classList.contains('tampil');});
    if(f.length<2||i<0) return;
    var semua=f.map(siap), n=-1;
    for(var k=1;k<f.length;k++){ if(semua[(i+k)%f.length]){ n=(i+k)%f.length; break; } }
    if(n<0||!semua[i]) return;
    var lama=f[i], baru=f[n], o={duration:LAMA,easing:'cubic-bezier(.45,0,.15,1)'};
    lama.classList.remove('tampil'); baru.classList.add('tampil');
    if(!lama.animate) return;
    lama.animate([{transform:'translateX(0)'},{transform:'translateX(-100%)'}],o);
    baru.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],o);
  }
  function muat(){
    [].forEach.call(document.querySelectorAll('.geser'),function(k){
      var r=k.getBoundingClientRect();
      if(r.width>0&&r.bottom>-300&&r.top<window.innerHeight+300) [].forEach.call(k.querySelectorAll('img[data-src]'),siap);
    });
  }
  var tunda=0;
  window.addEventListener('scroll',function(){ if(!tunda) tunda=setTimeout(function(){ tunda=0; muat(); },200); },{passive:true});
  setInterval(function(){
    if(document.hidden) return;
    muat();
    [].forEach.call(document.querySelectorAll('.geser'),function(k){ if(terlihat(k)) geser(k); });
  },JEDA);
})();
