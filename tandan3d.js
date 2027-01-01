const senggang=()=>new Promise(r=>'requestIdleCallback' in window?requestIdleCallback(r,{timeout:900}):setTimeout(r,60));

async function buka(){
  if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true}));
  await senggang();
  const pentas=document.getElementById('pentas');
  if(!pentas)return;
  const S=await import('./sawit3d.js?v=3');
  const {T,TAU,batas,campur,acak}=S;

  class Panggung{
    constructor(kanvas,opsi){
      this.k=kanvas;this.o=opsi;
      Object.assign(this,S.siapkan(kanvas));
      this.rasio=Math.min(devicePixelRatio||1,2);
      this.pusat=new T.Group();this.poros=S.buatTandan(this.kulit);this.pusat.add(this.poros);this.adegan.add(this.pusat);
      this.putar=.4;this.dorong=0;this.pacu=0;
      this.arahX=0;this.arahY=0;this.tujuX=0;this.tujuY=0;this.waktu=0;this.berat=0;this.hitung=0;
      this.buatApung();
    }
    buatApung(){
      const r=acak(11),n=this.o.apung;
      const contoh=[S.buatButir(this.kulit,false,3),S.buatButir(this.kulit,true,8),S.buatButir(this.kulit,false,14)];
      this.apung=[];
      for(let i=0;i<n;i++){
        const b=contoh[i%contoh.length].clone(),a=(i+.5)/n*TAU+(r()-.5)*.5,j=campur(.62,.98,r());
        b.userData={x:Math.cos(a)*j*this.o.lebar,y:batas(Math.sin(a)*j*.62,Math.cos(a)<0?-.26:-.4,this.o.atas),z:campur(-1.1,.9,r()),s:campur(.62,1.12,r())*.33,f:r()*TAU,v:campur(.25,.6,r())*(r()<.5?-1:1)};
        b.rotation.set(r()*TAU,r()*TAU,r()*TAU);this.adegan.add(b);this.apung.push(b);
      }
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
      this.waktu+=dt;
      this.arahX+=(this.tujuX-this.arahX)*Math.min(1,dt*4);this.arahY+=(this.tujuY-this.arahY)*Math.min(1,dt*4);
      const langkah=this.dorong*Math.min(1,dt*3.1);this.dorong-=langkah;
      this.putar+=langkah+this.pacu*dt+dt*.42;this.pacu*=Math.pow(.04,dt);
      const satuan=letak.t/100,skala=satuan/3.1,x=(letak.x-this.w/2)/100,y=(this.h/2-letak.y)/100;
      this.pusat.position.set(x,y,0);
      this.pusat.scale.setScalar(skala);
      this.pusat.rotation.set(.1+this.arahY*.12,0,-.13);
      this.poros.rotation.y=this.putar+this.arahX*.35;
      for(const b of this.apung){
        const d=b.userData,g=Math.sin(this.waktu*d.v*2+d.f)*.035;
        b.position.set(x+d.x*satuan,y+(d.y+g)*satuan,d.z*satuan*.5);
        b.scale.setScalar(d.s*skala);
        b.rotation.x+=dt*d.v*.7;b.rotation.y+=dt*d.v;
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

  function seret(el,ambil){
    let x=null,waktu=0;
    el.addEventListener('pointerdown',e=>{const p=ambil();if(!p)return;x=e.clientX;waktu=e.timeStamp;p.pacu=0;el.setPointerCapture(e.pointerId);});
    el.addEventListener('pointermove',e=>{
      const p=ambil();if(x===null||!p)return;
      const d=e.clientX-x,dt=Math.max(8,e.timeStamp-waktu);x=e.clientX;waktu=e.timeStamp;
      p.putar+=d*.011;p.pacu=batas(d*.011/dt*1000,-9,9);
    });
    for(const n of ['pointerup','pointercancel'])el.addEventListener(n,()=>{x=null;});
    el.addEventListener('click',()=>{const p=ambil();if(p&&Math.abs(p.pacu)<.4)p.dorong+=TAU;});
  }

  function lirik(ambil,el){
    if(!matchMedia('(hover: hover)').matches)return;
    addEventListener('pointermove',e=>{
      const p=ambil();if(!p)return;
      const r=el.getBoundingClientRect();
      p.tujuX=batas((e.clientX-r.left-r.width/2)/(innerWidth/2),-1,1);p.tujuY=batas((e.clientY-r.top-r.height/2)/(innerHeight/2),-1,1);
    },{passive:true});
  }

  function pasang(wadah,ruang,opsi,letak){
    let p=null,kanvas,ulang=0;
    const buat=()=>{
      if(++ulang>6)return;
      const k=document.createElement('canvas');k.className='kanvas3d';k.setAttribute('aria-hidden','true');
      try{p=new Panggung(k,opsi);}catch(e){p=null;return;}
      k.addEventListener('webglcontextlost',()=>{wadah.classList.remove('hidup');k.remove();p.render.dispose();p=null;setTimeout(bangun,500);},{once:true});
      kanvas=k;wadah.append(k);
    };
    const ambil=()=>p;
    seret(ruang,ambil);lirik(ambil,ruang);
    const tampak=()=>{const r=ruang.getBoundingClientRect();return !document.hidden&&r.width>0&&r.bottom>0&&r.top<innerHeight;};
    let akhir=0,hidup=false;
    const putaran=now=>{
      if(!p||!tampak()){hidup=false;akhir=0;return;}
      const ms=akhir?now-akhir:16;akhir=now;p.hemat(ms);
      p.ukur(kanvas.clientWidth,kanvas.clientHeight);
      p.gambar(Math.min(.05,ms/1000),letak(kanvas));
      wadah.classList.add('hidup');
      requestAnimationFrame(putaran);
    };
    const bangun=()=>{if(hidup||!tampak())return;if(!p)buat();if(p){hidup=true;requestAnimationFrame(putaran);}};
    addEventListener('scroll',bangun,{passive:true});addEventListener('resize',bangun);document.addEventListener('visibilitychange',bangun);addEventListener('pageshow',bangun);
    buat();bangun();
  }

  const ruang=pentas.querySelector('.pt-ruang'),kecil=innerWidth<=760;
  pasang(pentas,ruang,{lebar:kecil?.56:.66,atas:kecil?.4:.5,apung:kecil?7:9},()=>{
    const a=pentas.getBoundingClientRect(),r=ruang.getBoundingClientRect();
    return {x:r.left-a.left+r.width/2,y:r.top-a.top+r.height/2,t:Math.min(r.height*.84,r.width)};
  });
}

buka();
