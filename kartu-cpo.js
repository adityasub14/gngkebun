(function(){
  const jepit=(v,a,b)=>Math.max(a,Math.min(b,v));
  const en=()=>!!(window.GK_LANG&&window.GK_LANG.get()==="en");
  const BLN={id:["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]};
  const tgl=s=>{const p=String(s).split("-");return +p[2]+" "+BLN[en()?"en":"id"][p[1]-1];};
  const angka=v=>Math.round(v).toLocaleString("id-ID");
  let el=null,data=[],kunci="",lebar=0,tinggi=0;
  function langkah(min,max){
    const kasar=((max-min)||max*.02||1)/3,m=Math.pow(10,Math.floor(Math.log10(kasar)));
    return [1,2,2.5,5,10].map(x=>x*m).find(x=>x>=kasar);
  }
  function lengkung(p){
    const n=p.length,m=[],d=[];
    for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));
    for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
    let s="M"+p[0].map(v=>v.toFixed(1)).join(",");
    for(let i=0;i<n-1;i++){
      const h=(p[i+1][0]-p[i][0])/3;
      s+=" C"+[p[i][0]+h,p[i][1]+m[i]*h,p[i+1][0]-h,p[i+1][1]-m[i+1]*h,p[i+1][0],p[i+1][1]].map(v=>v.toFixed(1)).join(",");
    }
    return s;
  }
  function gambar(){
    const W=el.clientWidth,H=el.clientHeight;
    if(!W||!H||data.length<2)return;
    lebar=W;tinggi=H;
    const L=8,R=56,T=44,B=30,n=data.length-1,ys=data.map(d=>d.y),st=langkah(Math.min(...ys),Math.max(...ys));
    const y0=Math.floor(Math.min(...ys)/st)*st,y1=Math.max(Math.ceil(Math.max(...ys)/st)*st,y0+st),t=[];
    for(let v=y0;v<=y1+st/2;v+=st)t.push(v);
    const X=i=>L+(W-L-R)*i/n,Y=v=>T+(H-T-B)*(1-(v-y0)/(y1-y0)),p=data.map((d,i)=>[X(i),Y(d.y)]),g=lengkung(p);
    const nl=Math.min(n,W<420?2:4),ix=[...new Set(Array.from({length:nl+1},(_,i)=>Math.round(i*n/nl)))];
    el.setAttribute("role","img");
    el.setAttribute("aria-label",(en()?"CPO price ":"Harga CPO ")+tgl(data[0].x)+" Rp "+angka(ys[0])+", "+tgl(data[n].x)+" Rp "+angka(ys[n]));
    el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><defs><linearGradient id="cgGaris" gradientUnits="userSpaceOnUse" x1="'+L+'" y1="0" x2="'+(W-R)+'" y2="0"><stop offset="0" style="stop-color:var(--c-garis-1)"/><stop offset=".7" style="stop-color:var(--c-garis-2)"/></linearGradient><linearGradient id="cgIsi" gradientUnits="userSpaceOnUse" x1="0" y1="'+T+'" x2="0" y2="'+(H-B)+'"><stop offset="0" style="stop-color:var(--c-isi);stop-opacity:.42"/><stop offset="1" style="stop-color:var(--c-isi);stop-opacity:.04"/></linearGradient></defs>'+
      t.map(v=>'<line class="cg-kisi" x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+W+'" y="'+(Y(v)+4.5)+'" text-anchor="end">'+angka(v)+'</text>').join("")+
      ix.map(i=>'<text x="'+X(i)+'" y="'+(H-5)+'" text-anchor="'+(i===0?"start":i===n?"end":"middle")+'">'+tgl(data[i].x)+'</text>').join("")+
      '<path class="cg-isi" fill="url(#cgIsi)" d="'+g+" L"+X(n)+","+(H-B)+" L"+L+","+(H-B)+' Z"/><path class="cg-garis" pathLength="1" stroke="url(#cgGaris)" d="'+g+'"/>'+
      '<g class="cg-tunjuk"><line class="cg-tegak" y2="'+(H-B)+'"/><circle class="cg-titik" r="7"/><text class="cg-nilai" y="16"><tspan class="cg-tgl"></tspan><tspan class="cg-rp" dx="7"></tspan></text></g></svg>';
    const q=s=>el.querySelector(s),garis=q(".cg-tegak"),titik=q(".cg-titik"),teks=q(".cg-nilai");
    function tunjuk(i){
      const x=p[i][0],y=p[i][1];
      garis.setAttribute("x1",x);garis.setAttribute("x2",x);garis.setAttribute("y1",24);
      titik.setAttribute("cx",x);titik.setAttribute("cy",y);
      q(".cg-tgl").textContent=tgl(data[i].x);q(".cg-rp").textContent="Rp "+angka(data[i].y);
      const s=teks.getComputedTextLength()/2;
      teks.setAttribute("text-anchor","middle");teks.setAttribute("x",jepit(x,s,W-s));
    }
    tunjuk(n);
    el.onpointermove=el.onpointerdown=e=>tunjuk(jepit(Math.round((e.clientX-el.getBoundingClientRect().left-L)/((W-L-R)/n)),0,n));
    el.onpointerleave=el.onpointercancel=()=>tunjuk(n);
  }
  window.gkKartuCpo=function(wadah,isi){
    const k=JSON.stringify(isi);
    if(k===kunci)return;
    kunci=k;data=isi;
    const awal=!el;el=wadah;
    gambar();
    if(!awal)return;
    if(window.ResizeObserver)new ResizeObserver(()=>{if(el.clientWidth!==lebar||el.clientHeight!==tinggi){el.classList.remove("masuk");gambar();}}).observe(el);
    document.addEventListener("gk:lang",()=>{el.classList.remove("masuk");gambar();});
    document.addEventListener("DOMContentLoaded",()=>{if(en())gambar();});
    if(window.IntersectionObserver&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
      el.classList.add("tunggu");
      const io=new IntersectionObserver(r=>{if(r[r.length-1].isIntersecting){io.disconnect();el.classList.remove("tunggu");el.classList.add("masuk");}},{threshold:.35});
      io.observe(el);
    }
  };
})();
