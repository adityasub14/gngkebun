/* =========================================================
   GunungKebun - tombol mode gelap / terang
   Kalimat pendek di <head> sudah memasang data-theme sebelum
   halaman tampil (anti kedip). Berkas ini menambah tombolnya.
   ========================================================= */
(function(){
  'use strict';
  var KEY='gk_theme', root=document.documentElement;
  var mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function cur(){ return root.getAttribute('data-theme')==='dark'?'dark':'light'; }
  function label(btn){
    var d=cur()==='dark', t=d?'Ganti ke mode terang':'Ganti ke mode gelap';
    btn.setAttribute('title',t); btn.setAttribute('aria-label',t); btn.setAttribute('aria-pressed',d?'true':'false');
  }
  function set(t,keep){
    root.setAttribute('data-theme',t);
    if(keep){ try{ localStorage.setItem(KEY,t); }catch(e){} }
    var b=document.querySelector('.theme-switch'); if(b) label(b);
    var m=document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute('content',t==='dark'?'#0A1810':'#F7F6EE');
    try{ document.dispatchEvent(new CustomEvent('gk:theme',{detail:t})); }catch(e){}
  }
  if(!root.hasAttribute('data-theme')) set(saved()||(mq&&mq.matches?'dark':'light'));
  if(mq){ var f=function(e){ if(!saved()) set(e.matches?'dark':'light'); };
    if(mq.addEventListener) mq.addEventListener('change',f); else if(mq.addListener) mq.addListener(f); }

  function add(){
    if(document.querySelector('.theme-switch')) return;
    var b=document.createElement('button'); b.type='button'; b.className='theme-switch';
    b.innerHTML='<svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'+
      '<svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/></svg>';
    label(b);
    b.addEventListener('click',function(){ set(cur()==='dark'?'light':'dark',true); });
    var menu=document.getElementById('menuBtn')||document.getElementById('navMenuBtn');
    if(menu && menu.parentNode){ menu.parentNode.insertBefore(b,menu); }
    else { var nav=document.querySelector('nav'); if(nav) nav.appendChild(b); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',add); else add();
})();
