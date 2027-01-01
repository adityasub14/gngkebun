import * as T from './three-mini.js';

const TAU=Math.PI*2,batas=(x,a,b)=>Math.min(b,Math.max(a,x)),campur=(a,b,t)=>a+(b-a)*t;
const halus=(a,b,x)=>{const t=batas((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const gundukan=(x,z,a,b)=>Math.exp(-(x*x)/(a*a)-(z*z)/(b*b));
function acak(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const rona=(h)=>new T.Color(h);
const bahan=(o)=>new T.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o));

class Rakit{
  constructor(){this.p=[];this.n=[];this.c=[];}
  segi(a,b,c,w,w2,w3){
    const v=(i)=>[b[i]-a[i],c[i]-a[i]],[x1,x2]=v(0),[y1,y2]=v(1),[z1,z2]=v(2);
    let n=[y1*z2-z1*y2,z1*x2-x1*z2,x1*y2-y1*x2];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);
    [a,b,c].forEach((q,i)=>{const k=[w,w2||w,w3||w][i];this.p.push(...q);this.n.push(...n);this.c.push(k.r,k.g,k.b);});
  }
  empat(a,b,c,d,w,w2){this.segi(a,b,c,w,w,w2||w);this.segi(a,c,d,w,w2||w,w2||w);}
  jadi(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
    return g;
  }
}

function geoSawit(pelepah,pasang,benih,o={}){
  const r=acak(benih),k=new Rakit(),coklat=rona('#8a6a4a'),tua=rona('#6b4f36'),pangkal=rona('#1f5a2b'),ujung=rona('#74ae45'),muda=rona('#a3cb58');
  const tinggi=o.tinggi||.62,sisi=7,ruasB=Math.max(2,Math.round(tinggi/.155)),tebal=o.tebal||1,besarDaun=o.daun||1,tegak=o.tegak||0;
  for(let y=0;y<ruasB;y++){
    const a=y/ruasB*tinggi,b=(y+1)/ruasB*tinggi,ra=(.07-.012*y/ruasB+(y===0?.018:0))*tebal,rb=(.07-.012*(y+1)/ruasB)*tebal;
    for(let i=0;i<sisi;i++){
      const u=i/sisi*TAU,v=(i+1)/sisi*TAU;
      k.empat([Math.cos(u)*ra,a,Math.sin(u)*ra],[Math.cos(u)*rb,b,Math.sin(u)*rb],[Math.cos(v)*rb,b,Math.sin(v)*rb],[Math.cos(v)*ra,a,Math.sin(v)*ra],y%2?coklat:tua);
    }
  }
  const mulai=k.p.length/3;
  for(let i=0;i<pelepah;i++){
    const lapis=i/pelepah,arah=i*2.39996+r()*.25,naik=campur(1.18+tegak*.2,.12+tegak,lapis),pjg=campur(.5,.7,Math.sin(lapis*2.4))*(.93+r()*.14)*besarDaun*(o.pendek?o.pendek(lapis):1),jatuh=campur(.3,.52,lapis);
    const cx=Math.cos(arah),cz=Math.sin(arah);
    const titik=t=>[cx*Math.cos(naik)*pjg*t,tinggi+.02+Math.sin(naik)*pjg*t-jatuh*t*t,cz*Math.cos(naik)*pjg*t].map((q,j)=>j===1?q:q+(j?cz:cx)*pjg*.16*t*t);
    const wl=lapis<.25?muda:ujung;
    for(let j=0;j<pasang;j++){
      const t=.14+.86*(j+.5)/pasang,l=.25*Math.pow(Math.sin(Math.PI*(.16+.78*t)),.8)*pjg/.6*(o.lebar?o.lebar(lapis,t):1),a=titik(Math.max(0,t-.52/pasang)),b=titik(Math.min(1,t+.46/pasang)),m=titik(t);
      const w=rona('#000').copy(pangkal).lerp(wl,t*.72+r()*.1),e=rona('#000').copy(pangkal).lerp(wl,.55+t*.45);
      if(o.warna)o.warna(w,e,lapis,t,r);
      const gulung=o.gulung?o.gulung(lapis):0;
      for(const s of [-1,1]){
        const u=[m[0]-cz*l*s+cx*l*.5,m[1]-l*(.34-gulung),m[2]+cx*l*s+cz*l*.5];
        s>0?k.segi(a,b,u,w,w,e):k.segi(b,a,u,w,w,e);
      }
    }
  }
  for(let i=mulai;i<k.p.length/3;i++){
    const x=k.p[i*3],y=k.p[i*3+1]-tinggi+.28,z=k.p[i*3+2],l=Math.hypot(x,y,z)||1;
    k.n[i*3]=x/l*.72;k.n[i*3+1]=y/l*.6+.5;k.n[i*3+2]=z/l*.72;
  }
  return k.jadi();
}

let kulitDaun,bentukJauh,bentukDekat;
function tanam(induk,letak,dekat,skala,bentuk){
  if(!kulitDaun){
    kulitDaun=bahan({vertexColors:true,side:T.DoubleSide,roughness:.72});
    kulitDaun.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
  }
  const g=bentuk||(dekat?(bentukDekat=bentukDekat||geoSawit(22,12,5)):(bentukJauh=bentukJauh||geoSawit(15,7,9)));
  const m=new T.InstancedMesh(g,kulitDaun,letak.length),o=new T.Object3D(),r=acak(21),w=rona('#fff');
  const data=letak.map(p=>({p,s:skala*(.88+r()*.24),a:r()*TAU}));
  m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;
  m.atur=f=>{
    data.forEach((d,i)=>{o.position.set(d.p[0],d.p[1]-.01,d.p[2]);o.rotation.set(0,d.a,0);o.scale.setScalar(Math.max(.0001,d.s*f));o.updateMatrix();m.setMatrixAt(i,o.matrix);});
    m.instanceMatrix.needsUpdate=true;
  };
  data.forEach((d,i)=>{const q=.86+r()*.26;w.setRGB(q,q*(.97+r()*.06),q*.95);m.setColorAt(i,w);});
  m.atur(1);induk.add(m);return m;
}

function lahan(induk,o){
  const {w,d,nx,nz,h,dasar}=o,g=new T.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,h(p.getX(i),p.getZ(i)));
  if(o.warna){const c=[];for(let i=0;i<p.count;i++){const q=o.warna(p.getX(i),p.getZ(i),p.getY(i));c.push(q.r,q.g,q.b);}g.setAttribute('color',new T.Float32BufferAttribute(c,3));}
  g.computeVertexNormals();
  const m=new T.Mesh(g,bahan(o.warna?{vertexColors:true}:{map:o.tekstur}));m.receiveShadow=true;m.castShadow=!!o.bayang;induk.add(m);
  const k=new Rakit(),lp=o.lapis||[[.045,'#5d8a3f','#4f7a35'],[.2,'#6e4b2c','#7a5433'],[.46,'#96693f','#a3744a'],[99,'#b98a5c','#a97b50']];
  const tepi=[];
  for(let i=0;i<=nx;i++)tepi.push([-w/2+w*i/nx,d/2]);
  for(let i=1;i<=nz;i++)tepi.push([w/2,d/2-d*i/nz]);
  for(let i=1;i<=nx;i++)tepi.push([w/2-w*i/nx,-d/2]);
  for(let i=1;i<=nz;i++)tepi.push([-w/2,-d/2+d*i/nz]);
  const air=new Rakit(),ba=rona('#4f97c4'),bb=rona('#2f6f9d');
  for(let i=0;i<tepi.length-1;i++){
    const a=tepi[i],b=tepi[i+1],ya=h(...a),yb=h(...b);let t=0;
    for(const [s,c1,c2] of lp){
      const at=Math.max(dasar,ya-t),bt=Math.max(dasar,yb-t),aw=Math.max(dasar,ya-s),bw=Math.max(dasar,yb-s);
      if(at>aw||bt>bw)k.empat([a[0],aw,a[1]],[b[0],bw,b[1]],[b[0],bt,b[1]],[a[0],at,a[1]],rona(c2),rona(c1));
      t=s;
    }
    if(o.air!==undefined&&(ya<o.air||yb<o.air))air.empat([a[0],Math.min(ya,o.air),a[1]],[b[0],Math.min(yb,o.air),b[1]],[b[0],o.air,b[1]],[a[0],o.air,a[1]],bb,ba);
  }
  const s=new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide}));induk.add(s);
  if(o.air!==undefined){
    induk.add(new T.Mesh(air.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.4})));
    const a=new T.Mesh(new T.PlaneGeometry(o.airLebar||w,d-.004),bahan({color:'#5aa6d2',roughness:.22,metalness:.05}));
    a.rotation.x=-Math.PI/2;a.position.set(o.airX||0,o.air,0);a.receiveShadow=true;induk.add(a);
  }
  return m;
}

function pentas(w,d,kuat,malam){
  const a=new T.Scene(),isi=new T.Group();a.add(isi);
  a.add(malam?new T.HemisphereLight('#b4caf0','#3a4a5a',1.7):new T.HemisphereLight('#f4fbff','#8a7f62',1.55));
  const s=malam?new T.DirectionalLight('#bcd0ff',1.9):new T.DirectionalLight('#fff3da',2.7),r=Math.hypot(w,d)/2;
  s.position.set(-r*.9,r*1.35,r*.75);s.castShadow=true;s.shadow.mapSize.set(kuat,kuat);
  const c=s.shadow.camera;c.left=-r;c.right=r;c.top=r;c.bottom=-r;c.near=.1;c.far=r*4;c.updateProjectionMatrix();
  s.shadow.bias=-.0006;s.shadow.normalBias=.018;s.shadow.intensity=.62;s.shadow.autoUpdate=false;s.shadow.needsUpdate=true;
  a.add(s);
  const l=new T.DirectionalLight('#cfe6ff',.55);l.position.set(r,r*.6,-r);a.add(l);
  return {adegan:a,isi,matahari:s};
}
function bidik(k,rasio,o){
  k.aspect=rasio;k.fov=26;
  const v=Math.tan(k.fov*Math.PI/360),jauh=Math.max(o.lebar/2/(v*rasio),o.tinggi/2/v)+(o.dalam||0);
  k.position.set(0,o.y+Math.sin(o.tunduk)*jauh,Math.cos(o.tunduk)*jauh);k.near=.2;k.far=jauh*3;
  k.lookAt(0,o.y,0);k.updateProjectionMatrix();
}

function pelat(w,h,d,r,b,warna){
  const k=new Rakit(),c=rona(warna),baris=(i,z)=>{const o=[];for(let q=0;q<4;q++)for(let j=0;j<=6;j++){const a=(q+j/6)*Math.PI/2,x=[1,-1,-1,1][q],y=[1,1,-1,-1][q];o.push([x*(w/2-r)+Math.cos(a)*(r-i),y*(h/2-r)+Math.sin(a)*(r-i),z]);}return o;};
  const R=[baris(b,-d/2),baris(0,-d/2+b),baris(0,d/2-b),baris(b,d/2)],n=R[0].length;
  for(let q=0;q<3;q++)for(let i=0;i<n;i++){const j=(i+1)%n;k.empat(R[q][i],R[q][j],R[q+1][j],R[q+1][i],c);}
  for(let i=0;i<n;i++){const j=(i+1)%n;k.segi([0,0,d/2],R[3][i],R[3][j],c);k.segi([0,0,-d/2],R[0][j],R[0][i],c);}
  return new T.Mesh(k.jadi(),bahan({vertexColors:true,roughness:.42,metalness:.15}));
}
function tabung(r1,r2,t,warna,o){return new T.Mesh(new T.CylinderGeometry(r1,r2,t,o&&o.sisi||20),bahan(Object.assign({color:warna,roughness:.5},o&&o.b)));}
function kotak(x,y,z,warna,b){return new T.Mesh(new T.BoxGeometry(x,y,z),bahan(Object.assign({color:warna,roughness:.5},b)));}
function kanvas(w,h,f){const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
function layar(w,h,teks){
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:kanvas(256,Math.round(256*h/w),(g,W,H)=>{
    g.fillStyle='#dcebcf';g.fillRect(0,0,W,H);
    g.strokeStyle='#c8a877';g.lineWidth=16;g.beginPath();g.moveTo(-10,H*.34);g.lineTo(W+10,H*.2);g.stroke();
    g.strokeStyle='#6fb1d8';g.lineWidth=20;g.beginPath();g.moveTo(W*.1,H+10);g.quadraticCurveTo(W*.34,H*.7,W*-.1,H*.5);g.stroke();
    g.beginPath();[[.3,.36],[.78,.3],[.88,.58],[.62,.76],[.32,.66]].forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]*W,p[1]*H));g.closePath();
    g.fillStyle='rgba(18,133,63,.34)';g.fill();g.strokeStyle='#12853f';g.lineWidth=9;g.lineJoin='round';g.stroke();
    g.fillStyle='#c4481c';g.beginPath();g.arc(W*.58,H*.5,17,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();
    if(teks){g.fillStyle='#15211b';g.fillRect(0,H*.84,W,H*.16);g.fillStyle='#dff3e3';g.font='600 '+Math.round(H*.085)+'px sans-serif';g.textAlign='center';g.fillText(teks,W/2,H*.95);}
  })}));
}
function pesawat(){
  const g=new T.Group(),badan=pelat(.5,.3,.2,.1,.04,'#f1f3f1');badan.rotation.x=Math.PI/2;g.add(badan);
  const atap=pelat(.3,.17,.06,.06,.02,'#2b3531');atap.rotation.x=Math.PI/2;atap.position.y=.11;g.add(atap);
  const baling=[];
  for(const [x,z] of [[1,1],[1,-1],[-1,1],[-1,-1]]){
    const l=kotak(.46,.045,.07,'#dfe3df');l.position.set(x*.33,.03,z*.24);l.rotation.y=-Math.atan2(z*.3,x*.38);g.add(l);
    const m=tabung(.055,.06,.11,'#2b3531');m.position.set(x*.5,.07,z*.38);g.add(m);
    const b=new T.Group(),c=kotak(.5,.012,.045,'#3a4641');b.add(c);b.position.set(x*.5,.135,z*.38);g.add(b);baling.push(b);
    const p=new T.Mesh(new T.CylinderGeometry(.26,.26,.004,28),new T.MeshBasicMaterial({color:'#7d8c84',transparent:true,opacity:.2,depthWrite:false}));p.position.copy(b.position);g.add(p);
    const k=tabung(.014,.014,.2,'#2b3531',{sisi:8});k.position.set(x*.2,-.16,z*.17);g.add(k);
  }
  const mata=new T.Mesh(new T.SphereGeometry(.075,18,14),bahan({color:'#1b2420',roughness:.2,metalness:.3}));mata.position.set(0,-.14,.06);g.add(mata);
  const kaca=tabung(.035,.035,.03,'#4f97c4',{b:{roughness:.1}});kaca.position.set(0,-.21,.06);g.add(kaca);
  g.userData.putar=w=>baling.forEach((b,i)=>{b.rotation.y=w*(i%2?24:-24)+i;});
  return g;
}

let wadah=[],daftar=[],BUAT={};
let mesin,kamera,rasio=Math.min(devicePixelRatio||1,2),jalan=false,akhir=0,giliran=false,lewati=0,berat=0,hitung=0,mati=false,hilang=false,ulang=0;

function nyalakan(){
  const k=document.createElement('canvas');
  mesin=new T.WebGLRenderer({canvas:k,antialias:true,alpha:true,powerPreference:'low-power'});
  mesin.setPixelRatio(1);mesin.setSize(64,64,false);mesin.setClearColor(0,0);mesin.autoClear=true;
  mesin.outputColorSpace=T.SRGBColorSpace;mesin.toneMapping=T.NeutralToneMapping;mesin.toneMappingExposure=1;
  mesin.shadowMap.enabled=true;mesin.setScissorTest(true);
  k.addEventListener('webglcontextlost',()=>{hilang=true;wadah.forEach(w=>w.classList.remove('hidup'));setTimeout(bangun,500);});
  kamera=new T.PerspectiveCamera(26,1,.2,80);
}
function pulihkan(){
  if(++ulang>6){mati=true;wadah.forEach(w=>w.classList.add('gagal'));return;}
  try{mesin.dispose();nyalakan();}catch(e){mati=true;return;}
  hilang=false;daftar.forEach(s=>{s.kotor=true;if(s.a)s.a.adegan.traverse(o=>{if(o.isLight&&o.shadow)o.shadow.needsUpdate=true;});});
}
const jenisnya=w=>w.dataset.adegan||w.dataset.tiga;
const siapkan=()=>{daftar=wadah.map((el,i)=>{
  const k=document.createElement('canvas'),s={el,k,c:null,a:null,w:i*3,kotor:true,pacu:0,tekan:false,tampak:false,lalu:0,gagal:false};
  k.className='tiga-kanvas';k.setAttribute('aria-hidden','true');el.append(k);return s;
});};
function rakit(s){
  s.a=BUAT[jenisnya(s.el)]();s.c=s.k.getContext('2d');s.sudut=s.a.sudut;
  if(s.ragam&&s.a.ragam)s.a.ragam(s.ragam);
  if(!s.a.bebas)return;
  let x=null,t=0;const e=s.k;e.classList.add('bisa-putar');
  e.addEventListener('pointerdown',v=>{x=v.clientX;t=v.timeStamp;s.pacu=0;s.tekan=true;e.setPointerCapture(v.pointerId);});
  e.addEventListener('pointermove',v=>{if(x===null)return;const d=(v.clientX-x)*.0085,l=Math.max(8,v.timeStamp-t);x=v.clientX;t=v.timeStamp;s.sudut+=d;s.pacu=batas(d/l*1000,-5,5);s.kotor=true;bangun();});
  for(const n of ['pointerup','pointercancel'])e.addEventListener(n,()=>{x=null;s.tekan=false;bangun();});
}
function lukis(s,dt){
  const w=Math.round(s.k.clientWidth*rasio),h=Math.round(s.k.clientHeight*rasio);if(!w||!h)return;
  if(s.k.width!==w||s.k.height!==h){s.k.width=w;s.k.height=h;}
  const e=mesin.domElement;if(e.width<w||e.height<h)mesin.setSize(Math.max(w,e.width),Math.max(h,e.height),false);
  const a=s.a;
  s.w+=dt;
  if(!s.tekan){
    s.sudut+=s.pacu*dt;s.pacu*=Math.pow(.05,dt);if(Math.abs(s.pacu)<.01)s.pacu=0;
    if(a.bebas)s.sudut+=dt*(a.lambat||1)*.11;
  }
  a.isi.rotation.y=a.bebas?s.sudut:a.sudut+Math.sin(s.w*.42)*a.ayun;
  const lagi=a.gerak&&a.gerak(dt,s.w);
  a.bidik(kamera,w/h);
  mesin.setViewport(0,0,w,h);mesin.setScissor(0,0,w,h);mesin.render(a.adegan,kamera);
  s.c.clearRect(0,0,w,h);s.c.drawImage(e,0,e.height-h,w,h,0,0,w,h);
  s.el.classList.add('hidup');s.kotor=!!lagi||s.pacu!==0;
}
function putaran(t){
  if(mati||hilang||document.hidden){jalan=false;return;}
  if(akhir&&t-akhir<26){requestAnimationFrame(putaran);return;}
  const ms=akhir?t-akhir:33;akhir=t;
  const aktif=daftar.filter(s=>s.tampak&&!s.gagal);
  if(!aktif.length){jalan=false;akhir=0;return;}
  let baru=false;
  const pilih=giliran?[aktif.reduce((a,b)=>b.lalu<a.lalu?b:a)]:aktif;
  for(const s of pilih){
    if(!s.a){if(baru)continue;baru=true;try{rakit(s);}catch(e){s.gagal=true;s.el.classList.add('gagal');console.warn(e);continue;}}
    const dt=s.lalu?Math.min(.12,(t-s.lalu)/1000):.033;s.lalu=t;
    lukis(s,dt);
  }
  if(baru)lewati=4;
  if(lewati>0)lewati--;
  else if(ms<1500){berat+=ms;if(++hitung>=20){const r=berat/hitung;berat=hitung=0;if(r>52){if(rasio>1)rasio=Math.max(1,rasio*.75);else giliran=true;}}}
  requestAnimationFrame(putaran);
}
function bangun(){if(hilang&&!mati&&!document.hidden)pulihkan();if(!jalan&&!mati&&!hilang&&daftar.some(s=>s.tampak)){jalan=true;akhir=0;requestAnimationFrame(putaran);}}

function mulai(buat,cari){
  BUAT=buat;wadah=[...document.querySelectorAll(cari||'[data-tiga]')].filter(w=>buat[jenisnya(w)]);siapkan();
  try{nyalakan();}catch(e){mati=true;}
  if(!mati){
    const o=new IntersectionObserver(d=>{d.forEach(x=>{const s=daftar.find(q=>q.el===x.target);s.tampak=x.isIntersecting;if(s.tampak)s.kotor=true;});bangun();},{rootMargin:'120px 0px'});
    wadah.forEach(w=>o.observe(w));
    addEventListener('resize',()=>{daftar.forEach(s=>{s.kotor=true;});bangun();});
    document.addEventListener('visibilitychange',bangun);addEventListener('pageshow',bangun);
  }else wadah.forEach((w,i)=>{daftar[i].k.remove();w.classList.add('gagal');});
  return {daftar,mati:()=>mati,segar(s){if(s)s.kotor=true;bangun();}};
}

export {T,TAU,batas,campur,halus,gundukan,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,pelat,tabung,kotak,kanvas,layar,pesawat,mulai};
