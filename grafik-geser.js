(function(){
  const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const EN=()=>!!(window.GK_LANG&&window.GK_LANG.get()==="en");
  const jepit=(v,a,b)=>Math.max(a,Math.min(b,v));
  function skala(min,max,n){
    const span=max-min||max||1,raw=span/n,mag=Math.pow(10,Math.floor(Math.log10(raw)));
    const step=[1,2,2.5,5,10].map(m=>m*mag).find(s=>s>=raw)||mag*10;
    const lo=Math.floor(min/step)*step,hi=Math.ceil(max/step)*step,t=[];
    for(let v=lo;v<=hi+step/2;v+=step)t.push(v);
    return t;
  }
  window.gkGaris=function(el,data,o){
    if(data.length<2){el.innerHTML='<div class="empty">Data belum cukup untuk grafik</div>';return;}
    const W=el.clientWidth||600,H=el.clientHeight||230,L=2,R=54,T=12,B=28;
    const ys=data.map(d=>d.y),ticks=skala(Math.min(...ys),Math.max(...ys),4),y0=ticks[0],y1=ticks[ticks.length-1];
    const n=data.length-1,X=i=>L+(W-L-R)*i/n,Y=v=>T+(H-T-B)*(1-(v-y0)/((y1-y0)||1));
    const nl=Math.min(data.length,W<480?3:W<760?4:6);
    const jarak=Math.max(1,Math.ceil(n/(nl-1))),idx=[];
    for(let i=n;i>=0;i-=jarak)idx.push(i);
    const garis="M"+data.map((d,i)=>X(i).toFixed(1)+","+Y(d.y).toFixed(1)).join(" L");
    el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Grafik"><g class="gg">'+
      ticks.map((t,i)=>'<line class="'+(i?"gg-kisi":"gg-dasar")+'" x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(t)+'" y2="'+Y(t)+'"/><text x="'+(W-R+10)+'" y="'+(Y(t)+4.5)+'">'+Math.round(t).toLocaleString("id-ID")+'</text>').join('')+
      idx.map(i=>'<text x="'+X(i)+'" y="'+(H-6)+'" text-anchor="'+(i===0?"start":i===n?"end":"middle")+'">'+esc(o.sumbu(data[i].x))+'</text>').join('')+
      '<path class="gg-isi" d="'+garis+' L'+X(n)+','+(H-B)+' L'+L+','+(H-B)+' Z"/><path class="gg-garis" d="'+garis+'"/>'+
      '<g class="gg-tunjuk" style="display:none"><line y1="'+T+'" y2="'+(H-B)+'"/><circle r="5"/></g>'+
      '<rect x="'+L+'" y="0" width="'+(W-L-R)+'" height="'+H+'" fill="transparent"/></g></svg><div class="tip"></div>';
    const svg=el.querySelector('svg'),tj=el.querySelector('.gg-tunjuk'),ln=tj.querySelector('line'),tk=tj.querySelector('circle'),tip=el.querySelector('.tip'),hit=el.querySelector('rect');
    function tunjuk(cx){
      const r=svg.getBoundingClientRect(),i=jepit(Math.round(((cx-r.left)*W/r.width-L)/((W-L-R)/n)),0,n),d=data[i],px=X(i),py=Y(d.y);
      ln.setAttribute('x1',px);ln.setAttribute('x2',px);tk.setAttribute('cx',px);tk.setAttribute('cy',py);tj.style.display='';
      tip.innerHTML=esc(d.label||o.sumbu(d.x))+'<b>'+esc(o.nilai(d.y))+'</b>';
      tip.style.left=jepit(px*r.width/W,84,r.width-84)+'px';tip.style.top=(py*r.height/H)+'px';tip.style.opacity=1;
    }
    const lepas=()=>{tj.style.display='none';tip.style.opacity=0;};
    hit.addEventListener('mousemove',e=>tunjuk(e.clientX));
    hit.addEventListener('mouseleave',lepas);
    hit.addEventListener('touchstart',e=>tunjuk(e.touches[0].clientX),{passive:true});
    hit.addEventListener('touchmove',e=>tunjuk(e.touches[0].clientX),{passive:true});
    hit.addEventListener('touchend',lepas);
  };
  window.gkJendela=function(el,o){
    const n=o.nilai.length-1,min=Math.min(o.min||3,n);
    if(n<2){el.hidden=true;return null;}
    el.hidden=false;
    const ada=o.nilai.filter(v=>v!=null),lo=Math.min(...ada),hi=Math.max(...ada);
    const titik=o.nilai.map((v,i)=>v==null?null:(i/n*1000).toFixed(1)+","+(46-(v-lo)/((hi-lo)||1)*38).toFixed(1)).filter(Boolean).join(" L");
    const gambar=k=>'<svg class="'+k+'" viewBox="0 0 1000 52" preserveAspectRatio="none" aria-hidden="true"><path class="gj-isi" d="M'+titik+' L1000,52 L0,52 Z"/><path class="gj-garis" d="M'+titik+'"/></svg>';
    el.className="gj";el.setAttribute('role','group');
    el.innerHTML=gambar("gj-redup")+gambar("gj-terang")+'<div class="gj-pilih"></div><button type="button" class="gj-pegang kiri" role="slider"></button><button type="button" class="gj-pegang kanan" role="slider"></button>';
    const terang=el.querySelector('.gj-terang'),pilih=el.querySelector('.gj-pilih'),pk=el.querySelector('.kiri'),pn=el.querySelector('.kanan');
    let a=o.a,b=o.b,ka=-1,kb=-1,gerak=0;
    function label(){
      el.setAttribute('aria-label',EN()?"Chart range":"Rentang grafik");
      [[pk,"Awal rentang","Range start",ka],[pn,"Akhir rentang","Range end",kb]].forEach(p=>{
        p[0].setAttribute('aria-label',EN()?p[2]:p[1]);p[0].setAttribute('aria-valuemin',0);p[0].setAttribute('aria-valuemax',n);
        p[0].setAttribute('aria-valuenow',p[3]);p[0].setAttribute('aria-valuetext',o.teks(p[3]));
      });
    }
    function lukis(){
      const l=a/n*100,r=b/n*100;
      terang.style.clipPath='inset(0 '+(100-r)+'% 0 '+l+'%)';
      pilih.style.left=pk.style.left=l+'%';pilih.style.width=(r-l)+'%';pn.style.left=r+'%';
      const x=Math.round(a),y=Math.round(b);
      if(x!==ka||y!==kb){ka=x;kb=y;label();o.ganti(ka,kb);}
    }
    function ke(x,y,halus){
      cancelAnimationFrame(gerak);
      if(!halus||matchMedia('(prefers-reduced-motion: reduce)').matches){a=x;b=y;lukis();return;}
      const a0=a,b0=b;let t0=0;
      (function maju(t){if(!t0)t0=t;const p=Math.min(1,(t-t0)/320),q=1-Math.pow(1-p,3);a=a0+(x-a0)*q;b=b0+(y-b0)*q;lukis();if(p<1)gerak=requestAnimationFrame(maju);})(performance.now());
    }
    function mulaiGeser(e){
      if(e.button)return;
      const r=el.getBoundingClientRect(),pos=c=>(c-r.left)/r.width*n;
      let jenis=e.target===pk?"a":e.target===pn?"b":"g",x0=pos(e.clientX);
      cancelAnimationFrame(gerak);
      if(jenis==="g"&&(x0<a||x0>b)){const w=b-a;a=jepit(x0-w/2,0,n-w);b=a+w;lukis();}
      const a0=a,b0=b;
      el.setPointerCapture(e.pointerId);el.classList.add('geser');
      if(jenis==="g")e.preventDefault();
      const jalan=v=>{
        const d=pos(v.clientX)-x0;
        if(jenis==="a")a=jepit(a0+d,0,b-min);
        else if(jenis==="b")b=jepit(b0+d,a+min,n);
        else{const w=b0-a0;a=jepit(a0+d,0,n-w);b=a+w;}
        lukis();
      };
      const usai=()=>{el.removeEventListener('pointermove',jalan);el.removeEventListener('pointerup',usai);el.removeEventListener('pointercancel',usai);el.classList.remove('geser');ke(ka,kb,true);};
      el.addEventListener('pointermove',jalan);el.addEventListener('pointerup',usai);el.addEventListener('pointercancel',usai);
    }
    el.onpointerdown=mulaiGeser;
    el.onkeydown=e=>{
      const l={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-min,PageUp:min}[e.key];
      const ujung=e.key==="Home"?-n:e.key==="End"?n:l;
      if(ujung===undefined||(e.target!==pk&&e.target!==pn))return;
      e.preventDefault();
      if(e.target===pk)ke(jepit(ka+ujung,0,kb-min),kb);else ke(ka,jepit(kb+ujung,ka+min,n));
    };
    lukis();
    return {ke:ke,label:label};
  };
})();
