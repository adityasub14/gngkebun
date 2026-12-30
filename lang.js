(function(){
  'use strict';
  var KEY='gk_lang', root=document.documentElement;
  var EN=window.GK_EN||{}, HTML=window.GK_EN_HTML||{}, RULES=window.GK_EN_RULES||[];
  var ATTRS=['placeholder','title','aria-label','alt'];
  var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,SVG:1,TEXTAREA:1,CODE:1};
  var INLINE={B:1,STRONG:1,EM:1,I:1,A:1,SPAN:1,BR:1,SMALL:1,SUP:1,SUB:1,U:1,MARK:1,ABBR:1};
  var lang='id', busy=false, obs=null;
  try{ var q=(location.search.match(/[?&]lang=(id|en)\b/)||[])[1]; lang=q||localStorage.getItem(KEY)||'id'; if(q) localStorage.setItem(KEY,q); }catch(e){}

  function norm(s){ return String(s).replace(/\s+/g,' ').trim(); }

  function addNews(){
    try{
      if(typeof BERITA!=='undefined' && BERITA && BERITA.forEach){
        BERITA.forEach(function(b){
          if(b.judul_en) EN[norm(b.judul)]=b.judul_en;
          if(b.ringkasan_en){ EN[norm(b.ringkasan)]=b.ringkasan_en; EN[norm(String(b.ringkasan).split('\n')[0])]=String(b.ringkasan_en).split('\n')[0]; }
        });
      }
    }catch(e){}
  }

  function tr(s){
    var k=norm(s); if(!k) return null;
    if(Object.prototype.hasOwnProperty.call(EN,k)) return EN[k];
    var out=k;
    for(var i=0;i<RULES.length;i++){ out=out.replace(RULES[i][0],RULES[i][1]); }
    if(out!==k){ var k2=norm(out); if(Object.prototype.hasOwnProperty.call(EN,k2)) return EN[k2]; return out; }
    return null;
  }

  function doText(n){
    var cur=n.data;
    if(n.__gkSet!==undefined && cur===n.__gkSet){ if(lang==='id'){ n.data=n.__gkOrig; n.__gkSet=undefined; } return; }
    if(lang==='id') return;
    var t=tr(cur); n.__gkOrig=cur; n.__gkSet=undefined;
    if(t!=null){
      var lead=cur.match(/^\s*/)[0], tail=cur.match(/\s*$/)[0];
      var v=lead+t+tail; if(v!==cur){ n.data=v; n.__gkSet=v; }
    }
  }

  function doAttrs(el){
    for(var i=0;i<ATTRS.length;i++){
      var a=ATTRS[i]; if(!el.hasAttribute(a)) continue;
      var cur=el.getAttribute(a); el.__gkA=el.__gkA||{};
      var st=el.__gkA[a];
      if(st && st.set===cur){ if(lang==='id'){ el.setAttribute(a,st.orig); delete el.__gkA[a]; } continue; }
      if(lang==='id') continue;
      var t=tr(cur);
      if(t!=null && t!==cur){ el.__gkA[a]={orig:cur,set:t}; el.setAttribute(a,t); }
    }
  }

  function mixed(el){
    var hasText=false, hasTag=false;
    for(var c=el.firstChild;c;c=c.nextSibling){
      if(c.nodeType===3){ if(/[A-Za-z]{2}/.test(c.data)) hasText=true; }
      else if(c.nodeType===1){ if(!INLINE[c.tagName]||c.querySelector('*:not(b):not(strong):not(em):not(i):not(a):not(span):not(br):not(small):not(sup):not(sub):not(u):not(mark):not(abbr)')) return false; hasTag=true; }
    }
    return hasText&&hasTag;
  }

  function baris(el){
    var ada=false;
    for(var c=el.firstChild;c;c=c.nextSibling){
      if(c.nodeType===3){ if(c.data.trim()) ada=true; }
      else if(c.nodeType!==1||c.tagName!=='SPAN'||c.className!=='k') return null;
    }
    if(!ada) return null;
    var k=norm(el.textContent), v=Object.prototype.hasOwnProperty.call(EN,k)?EN[k]:null;
    if(v==null||(v.indexOf('\n')<0&&!el.querySelector('.k'))) return null;
    return v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<span class="k"></span> ');
  }

  function inH(n){ for(var a=n;a;a=a.parentNode){ if(a.__gkH) return true; } return false; }

  function walk(el){
    if(el.nodeType===3){ doText(el); return; }
    if(el.nodeType!==1 || SKIP[el.tagName.toUpperCase()] || el.hasAttribute('data-no-tr')) return;
    doAttrs(el);
    if(el.__gkH){
      if(norm(el.textContent)===el.__gkH.set){ if(lang==='id'){ el.innerHTML=el.__gkH.orig; el.__gkH=null; } return; }
      el.__gkH=null;
    }
    if(lang==='en' && mixed(el)){
      var k=norm(el.textContent);
      if(Object.prototype.hasOwnProperty.call(HTML,k)){
        var o=el.innerHTML; el.innerHTML=HTML[k]; el.__gkH={orig:o,set:norm(el.textContent)}; return;
      }
    }
    var v=lang==='en'?baris(el):null;
    if(v!=null){ var o2=el.innerHTML; el.innerHTML=v; el.__gkH={orig:o2,set:norm(el.textContent)}; return; }
    for(var c=el.firstChild;c;c=c.nextSibling) walk(c);
  }

  function run(target){
    busy=true;
    try{ walk(target||document.body); }catch(e){ if(window.console) console.warn('lang:',e); }
    busy=false;
  }

  function apply(){
    root.lang=lang;
    if(document.title){
      if(lang==='en'){ var t=tr(document.__gkTitle||document.title); if(!document.__gkTitle) document.__gkTitle=document.title; if(t) document.title=t; }
      else if(document.__gkTitle){ document.title=document.__gkTitle; }
    }
    run(document.body);
    var bs=document.querySelectorAll('.lang-switch button');
    for(var i=0;i<bs.length;i++){ var on=bs[i].getAttribute('data-lang')===lang; bs[i].classList.toggle('on',on); bs[i].setAttribute('aria-pressed',on?'true':'false'); }
  }

  function setLang(l){
    if(l===lang) return; lang=l;
    try{ localStorage.setItem(KEY,l); }catch(e){}
    apply();
    try{ document.dispatchEvent(new CustomEvent('gk:lang',{detail:l})); }catch(e){}
  }
  window.GK_LANG={get:function(){return lang;},set:setLang,t:function(s){return lang==='en'?(tr(s)||s):s;}};

  function addSwitch(){
    if(document.querySelector('.lang-switch')) return;
    var css=document.createElement('style');
    css.textContent='.lang-switch{display:inline-flex;align-items:center;gap:0;margin-right:10px;font-family:var(--font-mono,monospace);font-size:10.5px;letter-spacing:.04em;line-height:1;color:var(--forest,#0E2117)}'+
      '.lang-switch button{all:unset;cursor:pointer;padding:8px 3px;font:inherit;font-weight:600;color:inherit;opacity:.45!important;transition:opacity .2s}'+
      '.lang-switch button:hover{opacity:.8!important}'+
      '.lang-switch button.on{opacity:1!important;font-weight:800;color:var(--green-deep,var(--forest,#0E2117))}'+
      'html[data-theme="dark"] .lang-switch button.on{color:var(--lime,#C6F432)}'+
      '.lang-switch button:focus-visible{outline:2px solid var(--lime-deep,#A9D900);outline-offset:1px;border-radius:3px}'+
      '.lang-switch span{opacity:.3;padding:0}'+
      '@media(max-width:560px){.lang-switch{margin-right:4px;font-size:10px}.lang-switch button{padding:8px 2px}}';
    document.head.appendChild(css);
    var w=document.createElement('div');
    w.className='lang-switch'; w.setAttribute('role','group'); w.setAttribute('aria-label','Bahasa / Language'); w.setAttribute('data-no-tr','');
    w.innerHTML='<button type="button" data-lang="id" title="Bahasa Indonesia">ID</button><span aria-hidden="true">/</span><button type="button" data-lang="en" title="English">EN</button>';
    w.addEventListener('click',function(e){ var b=e.target.closest('button'); if(b) setLang(b.getAttribute('data-lang')); });
    var btn=document.getElementById('menuBtn')||document.getElementById('navMenuBtn');
    if(btn && btn.parentNode){ btn.parentNode.insertBefore(w,btn); }
    else { var nav=document.querySelector('nav'); if(nav) nav.appendChild(w); }
  }

  function observe(){
    obs=new MutationObserver(function(recs){
      if(busy||lang==='id') return;
      busy=true;
      try{
        for(var i=0;i<recs.length;i++){
          var r=recs[i];
          if(r.type==='characterData'){ if(!inH(r.target)) doText(r.target); }
          else if(r.type==='attributes'){ if(r.target.nodeType===1) doAttrs(r.target); }
          else { if(inH(r.target)) continue;
                 for(var j=0;j<r.addedNodes.length;j++){ var n=r.addedNodes[j]; if(n.isConnected) walk(n); }
                 if(r.target.nodeType===1 && r.target.__gkH===undefined && mixed(r.target)) walk(r.target); }
        }
      }catch(e){}
      busy=false;
    });
    obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  }

  function init(){
    var th=document.querySelector('.copyright span'),kini=new Date().getFullYear();
    if(th&&kini>2026) th.textContent=th.textContent.replace(/© \d{4}/,'© '+kini);
    addNews(); addSwitch(); apply(); observe();
    root.classList.remove('gk-lang-wait');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  setTimeout(function(){ root.classList.remove('gk-lang-wait'); },1500);
})();
