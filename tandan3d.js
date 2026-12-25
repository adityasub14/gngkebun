const tenang=matchMedia('(prefers-reduced-motion: reduce)');
const lahir=performance.now();
const tidur=ms=>new Promise(r=>setTimeout(r,ms));
const senggang=()=>new Promise(r=>'requestIdleCallback' in window?requestIdleCallback(r,{timeout:900}):setTimeout(r,60));

async function buka(){
  if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true}));
  await senggang();
  const pentas=document.getElementById('pentas'),slot=[...document.querySelectorAll('.sawit3d')];
  if(!pentas&&!slot.length)return;
  const S=await import('./sawit3d.js');
  const {T,TAU,batas,campur,halus,acak}=S;

  class Panggung{
    constructor(kanvas,jenis,opsi){
      this.k=kanvas;this.o=opsi;
      Object.assign(this,S.siapkan(kanvas));
      this.rasio=Math.min(devicePixelRatio||1,opsi.rasio);
      this.pusat=new T.Group();this.poros=new T.Group();this.pusat.add(this.poros);this.adegan.add(this.pusat);
      this.model={};this.apung={};
      this.jenis=jenis;this.sapu=1;this.lama=null;this.putar=.4;this.dorong=0;this.pacu=0;
      this.arahX=0;this.arahY=0;this.tujuX=0;this.tujuY=0;this.muncul=0;this.waktu=0;this.berat=0;this.hitung=0;this.gulir=0;
      this.siap(jenis);
    }
    siap(jenis){
      if(this.model[jenis])return;
      const m=jenis==='tandan'?S.buatTandan(this.kulit):S.buatBunga();
      m.grup.visible=jenis===this.jenis;this.poros.add(m.grup);this.model[jenis]=m;
      this.apung[jenis]=this.buatApung(jenis);
    }
    buatApung(jenis){
      const r=acak(jenis==='tandan'?11:29),n=this.o.apung[jenis],hasil=[];
      const contoh=jenis==='tandan'?[S.buatButir(this.kulit,false,3),S.buatButir(this.kulit,true,8),S.buatButir(this.kulit,false,14)]:[S.buatJari(3)];
      for(let i=0;i<n;i++){
        const b=contoh[i%contoh.length].clone(),a=(i+.5)/n*TAU+(r()-.5)*.5,j=campur(.62,.98,r());
        b.userData={x:Math.cos(a)*j*this.o.lebar,y:batas(Math.sin(a)*j*.62,Math.cos(a)<0?-.26:-.4,this.o.atas),z:campur(-1.1,.9,r()),s:campur(.62,1.12,r())*(jenis==='tandan'?.33:.42),f:r()*TAU,v:campur(.25,.6,r())*(r()<.5?-1:1),t:r()*.35,ada:jenis===this.jenis?1:0};
        b.rotation.set(r()*TAU,r()*TAU,r()*TAU);b.visible=false;this.adegan.add(b);hasil.push(b);
      }
      return hasil;
    }
    ganti(jenis){
      if(jenis===this.jenis)return;
      this.siap(jenis);
      if(this.lama&&this.lama!==jenis)this.model[this.lama].grup.visible=false;
      this.lama=this.jenis;this.jenis=jenis;this.sapu=0;this.dorong+=TAU;
      this.model[jenis].grup.visible=true;
    }
    ukur(l,t){
      const w=Math.max(1,Math.round(l)),h=Math.max(1,Math.round(t));
      if(w===this.w&&h===this.h&&this.rasio===this.pakai)return;
      this.w=w;this.h=h;this.pakai=this.rasio;
      this.render.setPixelRatio(this.rasio);this.render.setSize(w,h,false);
      const k=this.kamera,H=h/100,jauh=Math.max(H*1.6,9);
      k.aspect=w/h;k.fov=2*Math.atan(H/2/jauh)*180/Math.PI;k.position.set(0,0,jauh);k.near=.5;k.far=jauh+30;k.updateProjectionMatrix();
    }
    gambar(dt,letak){
      const pelan=tenang.matches;
      this.waktu+=dt;this.muncul=Math.min(1,this.muncul+dt/1.3);
      const lahirnya=1-Math.pow(1-this.muncul,3);
      this.arahX+=(this.tujuX-this.arahX)*Math.min(1,dt*4);this.arahY+=(this.tujuY-this.arahY)*Math.min(1,dt*4);
      const langkah=this.dorong*Math.min(1,dt*(pelan?6:3.1));this.dorong-=langkah;
      this.putar+=langkah+this.pacu*dt+dt*(pelan?.1:.32);this.pacu*=Math.pow(.04,dt);
      const satuan=letak.t/100,skala=satuan/3.1,x=(letak.x-this.w/2)/100,y=(this.h/2-letak.y)/100;
      this.pusat.position.set(x,y+(pelan?0:Math.sin(this.waktu*.9)*.018*satuan)+(1-lahirnya)*satuan*.35,0);
      this.pusat.scale.setScalar(skala*campur(.6,1,lahirnya));
      this.pusat.rotation.set(.1+this.arahY*.22,this.arahX*.35,(letak.miring||0)-this.arahX*.05);
      this.poros.rotation.y=this.putar+(1-lahirnya)*-3+(letak.gulir||0);
      if(this.sapu<1){
        this.sapu=Math.min(1,this.sapu+dt/(pelan?.5:1.15));
        const b=campur(1.95,-2.1,halus(0,1,this.sapu)),baru=this.model[this.jenis].potong,tua=this.model[this.lama].potong;
        baru.arah.value=-1;baru.batas.value=b;tua.arah.value=1;tua.batas.value=b;
        if(this.sapu===1){this.model[this.lama].grup.visible=false;this.lama=null;baru.batas.value=-9;}
      }
      for(const jenis in this.apung)for(const b of this.apung[jenis]){
        const d=b.userData,ada=jenis===this.jenis;
        d.ada=ada?Math.min(1,d.ada+dt*(.85-d.t)):Math.max(0,d.ada-dt*(1.5+d.t));
        b.visible=d.ada>0&&this.muncul>.02;
        if(!b.visible)continue;
        const e=Math.min(1-Math.pow(1-d.ada,3),lahirnya),jatuh=(ada?1:-1)*(1-e)*1.7,g=pelan?0:Math.sin(this.waktu*d.v*2+d.f)*.035,dalam=1+d.z*.45;
        b.position.set(x+(d.x+this.arahX*.09*dalam)*satuan,y+(d.y+jatuh+g-this.arahY*.07*dalam+(letak.arus||0)*dalam)*satuan,d.z*satuan*.5);
        b.scale.setScalar(d.s*skala*(jenis==='tandan'?1:1.9)*campur(.4,1,e));
        if(!pelan){b.rotation.x+=dt*d.v*.7;b.rotation.y+=dt*d.v;}
      }
      this.render.render(this.adegan,this.kamera);
    }
    hemat(ms){
      if(ms>400)return;
      this.berat+=ms;
      if(++this.hitung<24)return;
      const rata=this.berat/this.hitung;this.berat=this.hitung=0;
      if(rata>45&&this.rasio>.8)this.rasio=Math.max(.8,this.rasio*.78);
    }
  }

  function jalankan(p,tampak,letak,sebelum){
    let akhir=0,hidup=false;
    const putaran=now=>{
      if(!tampak()||document.hidden){hidup=false;akhir=0;p.k.style.visibility='hidden';return;}
      const ms=akhir?now-akhir:16;akhir=now;p.hemat(ms);
      if(sebelum)sebelum();
      p.gambar(Math.min(.05,ms/1000),letak());
      p.k.style.visibility='visible';
      requestAnimationFrame(putaran);
    };
    const bangun=()=>{if(!hidup&&tampak()&&!document.hidden){hidup=true;requestAnimationFrame(putaran);}};
    addEventListener('scroll',bangun,{passive:true});addEventListener('resize',bangun);document.addEventListener('visibilitychange',bangun);
    bangun();
    return bangun;
  }

  function seret(el,p){
    let x=null,waktu=0;
    el.addEventListener('pointerdown',e=>{x=e.clientX;waktu=e.timeStamp;p.pacu=0;el.setPointerCapture(e.pointerId);});
    el.addEventListener('pointermove',e=>{
      if(x===null)return;
      const d=e.clientX-x,dt=Math.max(8,e.timeStamp-waktu);x=e.clientX;waktu=e.timeStamp;
      p.putar+=d*.011;p.pacu=batas(d*.011/dt*1000,-9,9);
    });
    for(const n of ['pointerup','pointercancel'])el.addEventListener(n,()=>{x=null;});
  }

  function lirik(p,el){
    if(!matchMedia('(hover: hover)').matches)return;
    addEventListener('pointermove',e=>{
      const r=el?el.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
      p.tujuX=batas((e.clientX-r.left-r.width/2)/(innerWidth/2),-1,1);p.tujuY=batas((e.clientY-r.top-r.height/2)/(innerHeight/2),-1,1);
    },{passive:true});
  }

  if(pentas){
    if(document.documentElement.classList.contains('masuk'))await tidur(Math.max(0,2300-(performance.now()-lahir)));
    const kanvas=document.createElement('canvas');kanvas.className='kanvas3d';kanvas.setAttribute('aria-hidden','true');
    document.body.append(kanvas);
    const layar=document.querySelector('.layar'),hero=document.getElementById('hero'),ruang=pentas.querySelector('.pt-ruang'),babak=[...hero.querySelectorAll('.babak .hero-in')],tombol=[...pentas.querySelectorAll('.pt-pilih button')];
    const kecil=()=>kanvas.clientWidth<=760;
    let p;
    try{p=new Panggung(kanvas,'tandan',{rasio:kecil()?1.75:2,lebar:kecil()?.56:.68,atas:kecil()?.34:.6,apung:kecil()?{tandan:7,bunga:5}:{tandan:11,bunga:7}});}
    catch(e){kanvas.remove();return;}
    kanvas.addEventListener('webglcontextlost',()=>{pentas.classList.remove('hidup');kanvas.remove();});
    let pilihan=pentas.dataset.jenis;
    const letak=()=>{
      const W=kanvas.clientWidth,H=kanvas.clientHeight,vh=innerHeight,h=hero.getBoundingClientRect(),l=layar.getBoundingClientRect(),s=pentas.getBoundingClientRect(),r=ruang.getBoundingClientRect();
      p.ukur(W,H);
      const maju=batas(-h.top/Math.max(1,h.height-l.height),0,1),e=halus(.05,.7,maju),isi=Math.min(W,1200);
      let a;
      if(W<=760){
        const luas=campur(Math.max(0,vh-babak[0].offsetHeight-72),Math.max(0,vh-babak[1].offsetHeight-72),e);
        a={x:W*campur(.5,.76,e),y:l.top+72+luas/2,t:Math.min(vh*.36,W*.92,luas*.95)};
      }
      else if(W<=1100)a={x:W*.76,y:l.top+vh*campur(.33,.27,e),t:Math.min(vh*campur(.44,.34,e),W*.4)};
      else a={x:W/2+isi*campur(.315,.33,e),y:l.top+vh*campur(.4,.33,e),t:Math.min(vh*campur(.58,.46,e),W*.4)};
      const naik=(vh-s.top)/vh,t=document.documentElement.classList.contains('gerak')?halus(.08,.86,naik):1,akhir=W<=900?Math.min(r.height*.86,r.width):Math.min(r.height*.97,r.width*1.12);
      p.ganti(naik>.42?pilihan:'tandan');
      const bawah=batas(H-s.bottom,0,H);
      p.render.setScissorTest(bawah>0);if(bawah>0)p.render.setScissor(0,bawah,W,H-bawah);
      return {x:campur(a.x,r.left+r.width/2,t),y:campur(a.y,r.top+r.height/2,t),t:campur(a.t,akhir,t),miring:campur(-.1,-.17,t),gulir:maju*2.4+t*2.2,arus:-maju*.12*(1-t)};
    };
    const tampak=()=>{
      if(!kanvas.isConnected||pentas.getBoundingClientRect().bottom<=0)return false;
      return document.documentElement.classList.contains('gerak')||pentas.getBoundingClientRect().top<innerHeight;
    };
    const pilih=j=>{
      pilihan=j;pentas.dataset.jenis=j;
      for(const b of tombol)b.setAttribute('aria-pressed',b.dataset.jenis===j);
      for(const b of pentas.querySelectorAll('.pt-teks'))b.setAttribute('aria-hidden',b.dataset.jenis!==j);
    };
    for(const b of tombol)b.addEventListener('click',()=>pilih(b.dataset.jenis));
    seret(ruang,p);lirik(p);
    await senggang();p.siap('bunga');
    try{await p.render.compileAsync(p.adegan,p.kamera);}catch(e){}
    pentas.classList.add('hidup');
    jalankan(p,tampak,letak);
  }

  for(const el of slot){
    const kanvas=document.createElement('canvas');kanvas.setAttribute('aria-hidden','true');
    let p;
    try{p=new Panggung(kanvas,el.dataset.jenis,{rasio:2,lebar:.6,atas:.5,apung:{tandan:5,bunga:4}});}
    catch(e){continue;}
    kanvas.addEventListener('webglcontextlost',()=>{el.classList.remove('hidup');kanvas.remove();});
    el.append(kanvas);el.classList.add('hidup');
    const tampak=()=>{const r=el.getBoundingClientRect();return kanvas.isConnected&&r.width>0&&r.bottom>0&&r.top<innerHeight;};
    const letak=()=>{
      const w=kanvas.clientWidth,h=kanvas.clientHeight;p.ukur(w,h);
      const naik=batas(-el.getBoundingClientRect().top/innerHeight,-1,1);
      return {x:w/2,y:h/2,t:Math.min(h*.7,w*.8),miring:-.15,gulir:naik*4,arus:naik*-.2};
    };
    seret(el,p);lirik(p,el);
    el.addEventListener('click',()=>{if(Math.abs(p.pacu)<.4)p.dorong+=TAU;});
    jalankan(p,tampak,letak);
  }
}

buka();
