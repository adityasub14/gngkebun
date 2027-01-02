import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,pelat,tabung,kotak,kanvas,mulai} from './tiga-inti.js?v=1';

const Kerucut=(r,h,n,m,buka)=>new T.CylinderGeometry(.0001,r,h,n||16,m||1,!!buka);
function pipa(titik,r,ruas,tutup){
  const V=titik.map(p=>new T.Vector3(...p)),n=V.length,S=8,pos=[],nor=[],idx=[];
  const di=t=>{const q=tutup?t*n:t*(n-1),i=Math.min(Math.floor(q),tutup?n-1:n-2),f=q-i,g=j=>tutup?V[(j+n)%n]:V[batas(j,0,n-1)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);return new T.Vector3(...['x','y','z'].map(e=>.5*(2*b[e]+(c[e]-a[e])*f+(2*a[e]-5*b[e]+4*c[e]-d[e])*f*f+(3*b[e]-a[e]-3*c[e]+d[e])*f*f*f)));};
  let N=null;
  for(let i=0;i<=ruas;i++){const t=i/ruas,p=di(t),a=di(Math.max(0,t-.01)),b=di(Math.min(1,t+.01)),g=b.sub(a).normalize();if(!N){N=Math.abs(g.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0);}N=N.clone().sub(g.clone().multiplyScalar(N.dot(g))).normalize();const B=g.clone().cross(N);
    for(let j=0;j<=S;j++){const q=j/S*TAU,v=N.clone().multiplyScalar(Math.cos(q)).add(B.clone().multiplyScalar(Math.sin(q)));nor.push(v.x,v.y,v.z);pos.push(p.x+v.x*r,p.y+v.y*r,p.z+v.z*r);}}
  for(let i=0;i<ruas;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,a+1,b,b,a+1,b+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g;
}
const HIJAU=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')],PASIR=rona('#b98f62');
const LAPIS=[[.05,'#5d8a3f','#4f7a35'],[.2,'#6e4b2c','#7a5433'],[99,'#96693f','#a3744a']];
const KODE=["18ltr,mywx,wq59,woyl,wr4t,murl,18prz,lc,twk2,u8vf,jhud,uiby,aiqq,4hg,18mvp,mwtk,ws7b,wpdm,wtfp,mvd3,18rbd","18n7j,mvy9,wspp,wtb1,wspp,mzpd,18prz,4qo,xf24,dhwl,137fo,17300,z3mb,46y,18of8,mzae,wsza,wu0k,wsqc,muh5,18oxk","18o73,mvy9,wtb1,wtp9,wti5,mzpd,18prz,35s,xfuk,ldk5,164is,3v0w,dtzn,4ze,18nms,myhy,ws6u,wt84,wsqc,mw21,18raw","18qrj,mxq9,wo65,wtb1,wpr1,mudd,18prz,4jk,w66j,11ecl,i13d,123bq,9mar,587,18q36,mxpi,wpnf,wrb6,wrxw,mvfo,18qdq","18m7z,mzb5,woyl,wqcd,wspp,mwch,18prz,1ds,tuz6,6esr,12az9,6cem,nple,61g,18m39,mug8,wrev,wpdm,wsn9,mvd3,18pqh"];
function alas(isi,w,d,warna,rapat){
  const r=acak(3);
  return lahan(isi,{w,d,nx:Math.round(w*(rapat||9)),nz:Math.round(d*(rapat||9)),h:()=>0,dasar:-.38,lapis:LAPIS,warna:warna?(x,z)=>warna(x,z,r):()=>HIJAU[r()*3|0]});
}
const piringan=(pusat,jari)=>(x,z,r)=>{const q=Math.min(...pusat.map(p=>Math.hypot(x-p[0],z-p[1])));return rona('#000').copy(HIJAU[r()*3|0]).lerp(PASIR,halus(jari+.08,jari-.04,q)*(.86+r()*.14));};
function datar(isi,w,d,x,z,warna,y){const m=new T.Mesh(new T.BoxGeometry(w,.02,d),bahan({color:warna}));m.position.set(x,y||.008,z);m.receiveShadow=true;isi.add(m);return m;}
function bulat(isi,r,x,z,warna,op,y){const m=new T.Mesh(new T.CylinderGeometry(r,r,.006,40),new T.MeshBasicMaterial({color:warna,transparent:true,opacity:op,depthWrite:false}));m.position.set(x,y||.03,z);isi.add(m);return m;}
const bayang=g=>{g.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true;});return g;};
const lepas=(...d)=>d.forEach(g=>g.traverse(m=>{m.castShadow=false;}));
const bola=(r,warna,b)=>new T.Mesh(new T.SphereGeometry(r,20,14),bahan(Object.assign({color:warna,roughness:.6},b)));
const taruh=(g,m,x,y,z)=>{m.position.set(x,y,z);g.add(m);return m;};
function sebar(induk,geo,mat,letak){
  const m=new T.InstancedMesh(geo,mat,letak.length),o=new T.Object3D();
  letak.forEach((l,i)=>{o.position.set(l[0],l[1],l[2]);const s=l[3];Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.rotation.set(l[5]||0,l[4]||0,l[6]||0);o.updateMatrix();m.setMatrixAt(i,o.matrix);});
  m.castShadow=m.receiveShadow=true;m.frustumCulled=false;induk.add(m);return m;
}
let bentukTandan,kulitTandan;
function geoTandan(){
  const k=new Rakit(),r=acak(8),n=64,merah=rona('#a5341a'),jingga=rona('#e0702a'),hitam=rona('#3a1a16');
  for(let i=0;i<n;i++){
    const y=1-2*(i+.5)/n,a=i*2.39996,q=Math.sqrt(1-y*y),p=[Math.cos(a)*q,y*1.16,Math.sin(a)*q].map(v=>v*.82),u=.25+r()*.06,w=rona('#000').copy(merah).lerp(jingga,r()),h=rona('#000').copy(w).lerp(hitam,.55);
    const N=new T.Vector3(...p).normalize(),t=new T.Vector3(0,1,0).cross(N);if(t.lengthSq()<.01)t.set(1,0,0);t.normalize();const b=N.clone().cross(t),puncak=p.map((v,j)=>v+[N.x,N.y,N.z][j]*u*.95);
    const s=[0,1,2,3,4].map(j=>{const g=j/5*TAU;return p.map((v,m)=>v+([t.x,t.y,t.z][m]*Math.cos(g)+[b.x,b.y,b.z][m]*Math.sin(g))*u);});
    s.forEach((c,j)=>k.segi(c,s[(j+1)%5],puncak,w,w,h));
  }
  const g=k.jadi(),pos=g.attributes.position,nor=g.attributes.normal;
  for(let i=0;i<pos.count;i++){const v=new T.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i)).normalize(),q=new T.Vector3(nor.getX(i),nor.getY(i),nor.getZ(i)).lerp(v,.45).normalize();nor.setXYZ(i,q.x,q.y,q.z);}
  return g;
}
function tandan(induk,letak){kulitTandan=kulitTandan||bahan({vertexColors:true,roughness:.5,side:T.DoubleSide});return sebar(induk,bentukTandan=bentukTandan||geoTandan(),kulitTandan,letak);}
function buahPohon(x,z,tinggi,s,n,b){const o=[];for(let i=0;i<n;i++){const a=i/n*TAU+.5;o.push([x+Math.cos(a)*.125*s,(tinggi-.03)*s,z+Math.sin(a)*.125*s,(b||.066)*s,a]);}return o;}
function orang(baju,topi,o){
  const g=new T.Group(),kulit='#9a6a48',kaki=[];o=o||{};
  for(const z of [.045,-.045]){const k=new T.Group(),c=tabung(.036,.03,.24,o.celana||'#33414d',{sisi:10}),b=kotak(.1,.04,.055,'#20302a');c.position.y=-.12;b.position.set(.02,-.235,0);k.add(c,b);if(o.boot){const t=tabung(.041,.041,.12,o.boot,{sisi:10});t.position.y=-.18;k.add(t);b.material.color.set(o.boot);}k.position.set(0,.255,z);g.add(k);kaki.push(k);}
  const badan=tabung(.075,.085,.25,baju,{sisi:14});badan.position.y=.37;g.add(badan);
  const kepala=bola(.07,kulit);kepala.position.y=.57;g.add(kepala);
  const t=o.helm?new T.Mesh(new T.SphereGeometry(.082,16,8,0,TAU,0,Math.PI/2),bahan({color:topi,roughness:.35})):new T.Mesh(new T.CylinderGeometry(.012,.165,.085,20),bahan({color:topi}));t.position.y=o.helm?.58:.635;g.add(t);
  if(o.masker){const m=bola(.045,'#eef2ee');m.scale.set(.7,.75,1);taruh(g,m,.045,.55,0);const k=kotak(.02,.028,.11,'#2c5f78',{roughness:.1});taruh(g,k,.064,.59,0);}
  const lengan=[];for(const z of [.095,-.095]){const k=new T.Group(),c=tabung(.027,.022,.23,baju,{sisi:10}),j=bola(.028,o.sarung||kulit);c.position.y=-.11;j.position.y=-.235;k.add(c,j);k.position.set(0,.475,z);g.add(k);lengan.push(k);}
  bayang(g);bulat(g,.13,0,0,'#0c1c12',.2,.022);
  g.userData={kaki,lengan,jalan(f){kaki[0].rotation.z=Math.sin(f)*.5;kaki[1].rotation.z=-Math.sin(f)*.5;if(!o.pegang){lengan[0].rotation.z=-Math.sin(f)*.4;lengan[1].rotation.z=Math.sin(f)*.4;}},diam(){kaki[0].rotation.z=kaki[1].rotation.z=0;}};
  return g;
}
const inggris=()=>document.documentElement.lang==='en',papanKata=[];
function kata(id,en,besar){
  const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,depthTest:false}));m.renderOrder=9;g.add(m);
  const b=besar||.4;
  const tulis=()=>{
    const t=inggris()?en:id,f='600 60px Barlow,sans-serif',u=document.createElement('canvas').getContext('2d');u.font=f;const w=Math.ceil(u.measureText(t).width)+52;
    if(m.material.map)m.material.map.dispose();
    m.material.map=kanvas(w,92,c=>{c.fillStyle='#fff';const r=26;c.beginPath();c.moveTo(r,0);c.arcTo(w,0,w,92,r);c.arcTo(w,92,0,92,r);c.arcTo(0,92,0,0,r);c.arcTo(0,0,w,0,r);c.fill();c.fillStyle='#0e2117';c.font=f;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,49);});
    m.material.needsUpdate=true;g.userData.w=w/92;m.scale.set(w/92*b,b,1);
  };
  g.userData.ukur=s=>{m.scale.set(g.userData.w*s,s,1);};
  tulis();papanKata.push(tulis);return g;
}
const hadap=(P,tanda,x)=>{const r=-P.isi.rotation.y;tanda.forEach(g=>{g.rotation.y=r;g.children[0].rotation.x=-(x||.2);});};
const kotakQr=i=>kanvas(232,232,(c,w)=>{c.fillStyle='#fff';c.fillRect(0,0,w,w);c.fillStyle='#0c1611';KODE[i].split(',').forEach((b,y)=>{const s=parseInt(b,36);for(let x=0;x<21;x++)if(s/Math.pow(2,20-x)&1)c.fillRect(32+x*8,32+y*8,8,8);});});
function papanQr(i,s,teks){
  const g=new T.Group(),b=pelat(1,teks?1.28:1,.07,.09,.02,'#f4f6f2');g.add(b);
  const q=new T.Mesh(new T.PlaneGeometry(.94,.94),new T.MeshBasicMaterial({map:kotakQr(i)}));q.position.set(0,teks?.14:0,.037);g.add(q);
  if(teks){const t=new T.Mesh(new T.PlaneGeometry(.9,.24),new T.MeshBasicMaterial({map:kanvas(360,96,(c,w,h)=>{c.fillStyle='#f4f6f2';c.fillRect(0,0,w,h);c.fillStyle='#0c1611';c.font='700 60px Barlow,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('A01-03-0'+(10+i),w/2,h/2);})}));t.position.set(0,-.45,.037);g.add(t);}
  g.scale.setScalar(s);return bayang(g);
}
function batang(r,h,benih){
  const g=new T.Group(),c=tabung(r*.92,r,h,'#6b4f36',{sisi:24,b:{roughness:.95}});c.position.y=h/2;g.add(c);
  const a=acak(benih||4),l=[],geo=new T.BoxGeometry(1,1,1),n=Math.round(h/r*11);
  for(let i=0;i<n;i++){const y=(i+.5)/n*h,t=i*2.39996,q=r*1.02;l.push([Math.cos(t)*q,y,Math.sin(t)*q,[r*.34,r*.3,r*.62*(.9+a()*.3)],-t,0,.5+a()*.25]);}
  const m=sebar(g,geo,bahan({color:'#ffffff'}),l),w=['#8a6a4a','#7b5c3f','#97775a'].map(rona);l.forEach((_,i)=>m.setColorAt(i,w[a()*3|0]));
  return bayang(g);
}
function lengkung(titik,r,warna,o){return new T.Mesh(pipa(titik,r,o&&o.ruas||24),bahan(Object.assign({color:warna,roughness:.6},o&&o.b)));}
function pelepah(k,o){
  const r=acak(o.benih||2),a=rona(o.a||'#2f6e35'),b=rona(o.b||'#7fb450'),n=o.pasang||18,L=o.pjg||1.6,pos=t=>o.titik?o.titik(t):[L*t,o.angkat*t-o.jatuh*t*t,0];
  const c=rona('#8f9a4e');
  for(let i=0;i<14;i++){const t=i/14,u=(i+1)/14,p=pos(t),q=pos(u),w=.035*(1-t*.8),v=.035*(1-u*.8);k.empat([p[0],p[1],p[2]-w],[p[0],p[1],p[2]+w],[q[0],q[1],q[2]+v],[q[0],q[1],q[2]-v],c);}
  for(let i=0;i<n;i++){const t=.16+.84*(i+.5)/n,l=L*.3*Math.pow(Math.sin(Math.PI*(.14+.8*t)),.8),p=pos(t-.35/n),q=pos(Math.min(1,t+.35/n)),m=pos(t),w=rona('#000').copy(a).lerp(b,t*.6+r()*.3);
    for(const s of [-1,1])k.segi(p,q,[m[0]+l*.55,m[1]-l*(.18+r()*.14),m[2]+s*l*.85],w,w,b);}
}
const gaunDaun=()=>bahan({vertexColors:true,side:T.DoubleSide,roughness:.7});
function bilah(k,x,z,arah,tinggi,condong,lebar,w1,w2,ruas){
  const n=ruas||5,cx=Math.cos(arah),cz=Math.sin(arah),p=t=>[x+cx*condong*t*t,tinggi*(t-.18*t*t*condong/tinggi),z+cz*condong*t*t];
  for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,a=p(t),b=p(u),l=lebar*Math.pow(Math.sin(Math.PI*(.25+.75*t)),.7),m=i===n-1?.002:lebar*Math.pow(Math.sin(Math.PI*(.25+.75*u)),.7),c=rona('#000').copy(w1).lerp(w2,t),d=rona('#000').copy(w1).lerp(w2,u);k.empat([a[0]-cz*l,a[1],a[2]+cx*l],[a[0]+cz*l,a[1],a[2]-cx*l],[b[0]+cz*m,b[1],b[2]-cx*m],[b[0]-cz*m,b[1],b[2]+cx*m],c,d);}
}
function helai(k,p,arah,pjg,lebar,turun,w1,w2){
  const cx=Math.cos(arah),cz=Math.sin(arah),q=(t,s,a)=>[p[0]+cx*pjg*t-cz*s,p[1]-turun*t*t+a,p[2]+cz*pjg*t+cx*s],L=[0,.5,.95,1,.72,.02].map(v=>v*lebar),n=5;
  for(let i=0;i<n;i++)for(const s of [-1,1]){const t=i/n,u=(i+1)/n,a=q(t,0,0),b=q(u,0,0),c=q(u,s*L[i+1],L[i+1]*.35),d=q(t,s*L[i],L[i]*.35);s>0?k.empat(a,b,c,d,w1,w2):k.empat(b,a,d,c,w1,w2);}
}
const DEWASA=(n,o)=>geoSawit(n||24,12,5,Object.assign({tinggi:.62},o));

function pindai(){
  const X=[-4.6,-2.3,0,2.3,4.6],P=pentas(12,4,2048),isi=P.isi,z=-.55,s=2.2;
  alas(isi,12,3.8,piringan(X.map(x=>[x,z]),.82));
  const g=DEWASA(22,{tinggi:.86,daun:.86});X.forEach(x=>{tanam(isi,[[x,0,z]],true,s,g);});
  tandan(isi,X.flatMap((x,i)=>buahPohon(x,z,.86,s,3+i%3)));
  X.forEach((x,i)=>{const p=papanQr(i,.4,true);p.position.set(x,.86,z+.2);isi.add(p);for(const y of [.7,1.02]){const t=tabung(.17,.17,.025,'#d9dedb',{sisi:24,b:{metalness:.5,roughness:.3}});t.position.set(x,y,z);isi.add(t);}});
  const o=orang('#d9531f','#f4f6f2',{helm:true,pegang:true});o.scale.setScalar(1.6);isi.add(o);
  const hp=new T.Group(),b=pelat(.075,.14,.014,.014,.004,'#15211b'),l=new T.Mesh(new T.PlaneGeometry(.064,.122),new T.MeshBasicMaterial({color:'#bff07a'}));l.position.z=.009;hp.add(b,l);o.add(hp);hp.position.set(.25,.5,.0);hp.rotation.y=-Math.PI/2;lepas(o);
  const sinar=new T.Mesh(Kerucut(.24,.62,4,1,true),new T.MeshBasicMaterial({color:'#afd517',transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}));isi.add(sinar);
  const garis=new T.Mesh(new T.PlaneGeometry(.36,.02),new T.MeshBasicMaterial({color:'#5fae00'}));isi.add(garis);
  const tanda=X.map((x,i)=>{const t=kata('A01-03-0'+(10+i),'A01-03-0'+(10+i),.36);t.position.set(x,1.62,z+.6);isi.add(t);return t;});
  const urut=[0,1,2,3,4,3,2,1],J=3.4;
  return Object.assign(P,{ayun:.1,sudut:0,bidik:(k,q)=>{const sempit=q<2.4;bidik(k,q,{lebar:sempit?7.4:11.6,tinggi:3.5,y:1.2,tunduk:.15,dalam:1});if(sempit){const x=o.position.x*.72;k.position.x+=x;k.updateMatrixWorld();}},
    gerak(dt,w){
      const u=w/J,i=Math.floor(u)%8,f=u-Math.floor(u),a=X[urut[i]],b=X[urut[(i+1)%8]],jl=f>.62,t=jl?halus(0,1,(f-.62)/.38):0,x=campur(a,b,t);
      o.position.set(x-.0,0,z+1.25);
      o.rotation.y=jl?(b>a?0:Math.PI):Math.PI/2;
      if(jl){o.userData.jalan(w*9);o.userData.lengan[0].rotation.z=.5;o.userData.lengan[1].rotation.z=.5;hp.position.set(.16,.33,0);}else{o.userData.diam();o.userData.lengan[0].rotation.z=1.5;o.userData.lengan[1].rotation.z=1.5;hp.position.set(.25,.5,0);}
      const nyala=!jl&&f>.1;sinar.visible=garis.visible=nyala;sinar.position.set(a,.88,z+.52);sinar.rotation.set(Math.PI/2,Math.PI/4,0);garis.position.set(a,.92+Math.sin(w*6)*.15,z+.225);
      tanda.forEach((g,j)=>{const n=j===urut[i]?halus(.14,.3,f)*halus(1,.86,f):0;g.visible=n>.02;g.userData.ukur(.36*Math.max(.01,n));g.position.y=1.5+n*.16;});hadap(P,tanda,.1);
    }});
}
function kode(){
  const W=10.4,D=6,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);datar(isi,W,.55,0,2.55,'#cfae7c',.01);datar(isi,.55,D-.9,-4.75,-.4,'#cfae7c',.011);
  const baris=[-2.5,-1.68,-.86,-.04,.78,1.6],letak=[];let pilih;
  baris.forEach((z,j)=>{for(let i=0;i<12;i++){const x=-3.95+i*.78+(j&1)*.3;if(j===3&&i===8){pilih=[x,z];continue;}letak.push([x,0,z]);}});
  const jalur=new T.Mesh(new T.BoxGeometry(9.2,.014,.7),new T.MeshBasicMaterial({color:'#e7d23a',transparent:true,opacity:.75}));jalur.position.set(.45,.014,baris[3]);isi.add(jalur);
  tanam(isi,letak,false,.8);tanam(isi,[[pilih[0],0,pilih[1]]],true,1.15,geoSawit(20,10,5,{tinggi:.6}));
  const ring=new T.Mesh(pipa([...Array(16)].map((_,i)=>[Math.cos(i/16*TAU)*.5,0,Math.sin(i/16*TAU)*.5]),.045,64,true),new T.MeshBasicMaterial({color:'#d9531f'}));ring.position.set(pilih[0],.05,pilih[1]);isi.add(ring);
  const tiang=tabung(.04,.04,1,'#e9ece7',{sisi:10});tiang.position.set(-4.35,.5,2.05);isi.add(tiang);const pb=papanQr(2,.5);pb.position.set(-4.35,1.1,2.05);isi.add(pb);
  const t=[['Blok A01','Block A01',-3.4,1.75,2.1],['Baris 03','Row 03',-3.5,1.0,baris[3]+.1],['Pohon 009','Palm 009',pilih[0]+.1,1.75,pilih[1]]].map(([a,b,x,y,z])=>{const g=kata(a,b,.46);g.position.set(x,y,z);isi.add(g);return g;});
  return Object.assign(P,{ayun:.16,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:10.8,tinggi:6,y:.3,tunduk:.66,dalam:.6}),gerak(dt,w){hadap(P,t,.5);ring.scale.setScalar(1+Math.sin(w*3)*.09);}});
}
function labelBatang(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,4,2.8,piringan([[0,0]],1.1));
  const b=batang(.42,2.4);isi.add(b);const p=papanQr(2,.66,true);p.position.set(0,1.18,.6);isi.add(p);
  for(const y of [.9,1.5]){const t=tabung(.54,.54,.05,'#cfd6d2',{sisi:36,b:{metalness:.55,roughness:.3}});t.position.y=y;isi.add(t);}
  return Object.assign(P,{ayun:.45,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:2.6,tinggi:1.75,y:1.15,tunduk:.1,dalam:.6})});
}
function labelPatok(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,4.4,3,piringan([[-.5,-.2]],.85));
  tanam(isi,[[-.5,0,-.2]],true,1.75,geoSawit(13,11,4,{tinggi:.1,tebal:.9,daun:.75,tegak:.3}));
  const t=kotak(.09,1,.06,'#8f6a42');t.position.set(.75,.5,.55);t.castShadow=true;isi.add(t);const p=papanQr(1,.55,true);p.position.set(.75,.98,.61);isi.add(p);
  return Object.assign(P,{ayun:.35,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:3.5,tinggi:1.9,y:.72,tunduk:.2,dalam:.8})});
}
function labelBaris(){
  const P=pentas(6,4,1024),isi=P.isi;alas(isi,5,4.6);
  const l=[];for(let i=0;i<5;i++)for(const x of [-1.15,1.15])l.push([x,0,1-i*.9]);tanam(isi,l,false,1.15);
  for(const x of [-.55,1.7]){const t=tabung(.045,.045,1.05,'#e9ece7',{sisi:12});t.position.set(x,.52,1.75);t.castShadow=true;isi.add(t);const p=papanQr(x<0?0:3,.58);p.position.set(x,1.1,1.78);isi.add(p);}
  return Object.assign(P,{ayun:.25,sudut:.05,bidik:(k,q)=>bidik(k,q,{lebar:4.6,tinggi:2.5,y:.75,tunduk:.28,dalam:1.6})});
}

function serangga(){
  const g=new T.Group(),h={roughness:.25,metalness:.15},c='#2a1510',d='#3c1f16';
  const perut=bola(.5,c,h);perut.scale.set(1.15,.72,.82);taruh(g,perut,-.35,.42,0);
  const sayap=[];for(const s of [1,-1]){const e=new T.Mesh(new T.SphereGeometry(.53,24,16,s>0?Math.PI:0,Math.PI,0,Math.PI/2),bahan(Object.assign({color:d},h)));const k=new T.Group();e.scale.set(1.16,.78,.84);e.rotation.y=0;k.add(e);k.position.set(-.35,.43,0);g.add(k);sayap.push(k);}
  const garis=kotak(1.1,.012,.012,'#160a07');taruh(g,garis,-.38,.84,0);garis.visible=false;
  const dada=bola(.38,c,h);dada.scale.set(.85,.8,1.02);taruh(g,dada,.38,.45,0);
  const kepala=bola(.19,'#1d0e0a',h);taruh(g,kepala,.76,.38,0);
  g.add(lengkung([[.82,.42,0],[1.02,.6,0],[1.04,.84,0],[.9,1.0,0]],.055,'#1d0e0a',{b:h}));
  for(const s of [1,-1]){taruh(g,bola(.035,'#d9a441'),.86,.42,s*.14);g.add(lengkung([[.86,.34,s*.1],[1.02,.34,s*.2],[1.06,.37,s*.3]],.016,'#5b2d1c'));}
  const kaki=[];[.5,.05,-.45].forEach((x,i)=>{for(const s of [1,-1]){const k=new T.Group();k.position.set(x,.3,s*.25);k.add(lengkung([[0,0,0],[.06,.1,s*.25],[.1*(1-i),-.1,s*.46],[.16*(1-i),-.29,s*.56]],.035,'#1d0e0a',{b:h}));g.add(k);kaki.push(k);}});
  const tipis=[];for(const s of [1,-1]){const m=new T.Mesh(new T.CylinderGeometry(.5,.5,.004,24),new T.MeshBasicMaterial({color:'#c9a36a',transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}));m.scale.set(1.15,1,.5);const k=new T.Group();m.position.set(-.45,0,s*.55);m.rotation.set(0,s*.5,0);k.add(m);k.position.set(-.05,.7,0);k.visible=false;g.add(k);tipis.push(k);}
  bayang(g);
  g.userData={jalan:w=>kaki.forEach((k,i)=>{k.rotation.y=Math.sin(w*5+(i%2)*Math.PI+(i>>1)*2)*.25;}),terbang(w){sayap.forEach((k,i)=>{k.rotation.x=(i?1:-1)*.75;});tipis.forEach((k,i)=>{k.visible=true;k.rotation.x=(i?1:-1)*Math.sin(w*34)*.6;});}};
  return g;
}
function kumbang(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,3.8,2.8,(x,z,r)=>rona('#000').copy(PASIR).lerp(rona('#8a6038'),r()*.6));
  const g=serangga();g.scale.setScalar(.95);isi.add(g);const r=acak(5),l=[];for(let i=0;i<46;i++)l.push([(r()-.5)*3.6,.03,(r()-.5)*2.6,[.05+r()*.09,.03,.03+r()*.04],r()*6]);sebar(isi,new T.BoxGeometry(1,1,1),bahan({color:'#6b4a2d'}),l);
  return Object.assign(P,{bebas:true,sudut:-.6,lambat:2,bidik:(k,q)=>bidik(k,q,{lebar:3.1,tinggi:1.75,y:.46,tunduk:.34,dalam:.9}),gerak(dt,w){g.userData.jalan(w);g.position.y=Math.sin(w*5)*.012;}});
}
function tikusnya(){
  const g=new T.Group(),c='#84694f',b=bola(.42,c,{roughness:.95});b.scale.set(1.35,.88,.85);taruh(g,b,-.1,.4,0);
  const q=new T.Group();q.position.set(.5,.46,0);g.add(q);const k=bola(.25,c,{roughness:.95});k.scale.set(1.3,.85,.85);q.add(k);const m=new T.Mesh(Kerucut(.15,.3,16),bahan({color:'#957a5f'}));m.rotation.z=-Math.PI/2;taruh(q,m,.36,-.04,0);taruh(q,bola(.04,'#d98c86'),.5,-.04,0);
  for(const s of [1,-1]){const e=bola(.13,'#c79484');e.scale.set(.3,1,1);taruh(q,e,-.07,.22,s*.17);taruh(q,bola(.034,'#120d0a',{roughness:.1}),.2,.06,s*.17);for(const y of [-.03,.03])q.add(lengkung([[.42,-.05,s*.05],[.46,-.03+y,s*.3]],.005,'#e9e2d6',{ruas:4}));}
  const ekor=lengkung([[-.6,.3,0],[-.95,.12,.06],[-1.3,.08,.3],[-1.6,.07,.1]],.032,'#b98a7c');g.add(ekor);
  for(const [x,s] of [[.28,1],[.28,-1],[-.38,1],[-.38,-1]]){const f=bola(x>0?.07:.12,'#7a6049');f.scale.set(1.4,.9,.8);taruh(g,f,x,.09,s*.2);const j=bola(.045,'#d0a08f');j.scale.set(1.7,.5,.9);taruh(g,j,x+.08,.03,s*.21);}
  bayang(g);g.userData={kepala:q,ekor};return g;
}
function tikus(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,4.2,2.8,piringan([[1.1,0]],.95));
  tanam(isi,[[1.15,0,-.15]],true,2,geoSawit(13,11,4,{tinggi:.12,tebal:1.1,daun:.68,tegak:.45}));
  const t=tikusnya();t.scale.setScalar(.85);t.position.set(.05,0,.15);isi.add(t);
  const r=acak(2),l=[];for(let i=0;i<14;i++)l.push([.62+r()*.4,.03,.05+r()*.5,[.05,.025,.03],r()*6]);sebar(isi,new T.BoxGeometry(1,1,1),bahan({color:'#d8d79a'}),l);
  return Object.assign(P,{ayun:.3,sudut:-.05,bidik:(k,q)=>bidik(k,q,{lebar:3.7,tinggi:1.95,y:.6,tunduk:.24,dalam:.8}),gerak(dt,w){t.userData.kepala.rotation.z=Math.sin(w*9)*.05*(Math.sin(w*.9)>-.3?1:0)-.05;t.userData.ekor.rotation.y=Math.sin(w*1.3)*.1;}});
}
function ulat(){
  const P=pentas(4,3,1024),isi=P.isi,daun=new T.Group();isi.add(daun);
  const y=(x)=>.62-.07*x*x,k=new Rakit(),a=rona('#3f7a35'),b=rona('#79b04a'),n=34,L=u=>.46*Math.pow(Math.max(0,Math.sin(Math.PI*(.1+.88*u))),.55);
  const r=acak(6),gigit=i=>(i>19&&i<31)?.35+r()*.3:1;let ga=1,gb=1;
  for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,x=-1.9+3.8*u,x2=-1.9+3.8*v,na=gigit(i),nb=r()<.2?.8:1;
    k.empat([x,y(x),0],[x2,y(x2),0],[x2,y(x2)+.1,L(v)*na],[x,y(x)+.1,L(u)*ga],b,a);k.empat([x2,y(x2),0],[x,y(x),0],[x,y(x)+.1,-L(u)*gb],[x2,y(x2)+.1,-L(v)*nb],b,a);ga=na;gb=nb;}
  daun.add(bayang(new T.Mesh(k.jadi(),gaunDaun())));daun.add(lengkung([-1.9,-1,0,1,1.9].map(x=>[x,y(x)-.01,0]),.03,'#b9c76a'));
  const cacing=(x0,s,w)=>{const g=new T.Group(),ruas=[];for(let i=0;i<9;i++){const q=Math.sin(Math.PI*(.16+.7*i/8)),c=bola(.15*q,i%2?'#8fc04a':'#a4cf5c');c.scale.set(.85,.95,1.1);const d=new T.Group();d.add(c);const t=bola(.05*q,'#7a3b8c');t.scale.set(1.4,.5,1);t.position.y=.13*q;d.add(t);for(const s2 of [1,-1])for(const h of [.5,1.1]){const e=new T.Mesh(Kerucut(.013,.15*q+.05,5),bahan({color:'#d6562a'}));e.position.set(0,Math.sin(h)*.18*q,s2*Math.cos(h)*.2*q);e.rotation.x=s2*(Math.PI/2-h);d.add(e);}g.add(d);ruas.push(d);}g.userData={ruas,x0,w};g.scale.setScalar(s);daun.add(g);bayang(g);return g;};
  const c=[cacing(.25,1.15,0),cacing(-1.05,.8,2)];
  isi.add(bulat(isi,1.5,0,0,'#0c1c12',.1,-.2));
  return Object.assign(P,{bebas:true,sudut:.5,lambat:1.5,bidik:(k2,q)=>bidik(k2,q,{lebar:3.6,tinggi:1.7,y:.6,tunduk:.5,dalam:.5}),
    gerak(dt,w){c.forEach(g=>{const d=g.userData,m=Math.sin(w*.35+d.w)*.16;g.userData.ruas.forEach((s,i)=>{const x=(i-4)*.155;s.position.set(x+Math.sin(w*3+i*.8)*.012,Math.max(0,Math.sin(w*3-i*.8))*.035,0);});const x=d.x0+m;g.position.set(x,y(x)+.14*g.scale.x,d.w?-.05:.05);g.rotation.z=-.14*x;});daun.rotation.z=Math.sin(w*.8)*.02;}});
}
function tirathaba(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,3.4,2.6);
  tandan(isi,[[0,.78,0,.74,.4,.1,.1]]);
  const r=acak(4),arah=(a,b)=>new T.Vector3(Math.cos(a)*Math.cos(b),Math.sin(b)*1.16,Math.sin(a)*Math.cos(b)),serbuk=[];
  for(const [a,b] of [[.9,.35],[2.3,-.1],[4.2,.3],[5.4,-.2]])for(let i=0;i<34;i++){const p=arah(a+(r()-.5)*.55,b+(r()-.5)*.5).multiplyScalar(.74+r()*.05);serbuk.push([p.x,.78+p.y,p.z,.022+r()*.022,r()*6]);}
  sebar(isi,new T.SphereGeometry(1,6,5),bahan({color:'#8e2f1b'}),serbuk);
  const jatuh=[];for(let i=0;i<40;i++)jatuh.push([(r()-.5)*1.7,.015,(r()-.5)*1.5,.02+r()*.02]);sebar(isi,new T.SphereGeometry(1,6,5),bahan({color:'#7a2a19'}),jatuh);
  const ulat=[[1.25,.62],[2.75,.28],[4.55,.66],[5.75,.2]].map(([a,b],j)=>{const g=new T.Group(),n=8,s=[];for(let i=0;i<n;i++){const c=bola(.052*(i===0?.95:1)*Math.sin(Math.PI*(.25+.6*i/n)),i===0?'#3b2016':(i%2?'#b08a63':'#9a744e'));g.add(c);s.push(c);}isi.add(g);g.userData={a,b,s,j};return g;});
  const ng=new T.Group(),bd=bola(.07,'#a89678');bd.scale.set(2.2,.8,.8);ng.add(bd);const sy=[1,-1].map(s=>{const k=new Rakit(),w=rona('#9fae8a'),v=rona('#d7cfb4');k.segi([.1,0,0],[-.3,0,s*.1],[-.12,0,s*.42],w,v,w);const k2=new T.Group();k2.add(new T.Mesh(k.jadi(),gaunDaun()));ng.add(k2);return k2;});isi.add(ng);
  return Object.assign(P,{bebas:true,sudut:0,lambat:1.6,bidik:(k,q)=>bidik(k,q,{lebar:3,tinggi:2,y:.83,tunduk:.2,dalam:.7}),
    gerak(dt,w){ulat.forEach(g=>{const d=g.userData;d.s.forEach((c,i)=>{const p=arah(d.a+i*.085+Math.sin(w*.5+d.j)*.12,d.b+Math.sin(w*2+i*.8+d.j)*.03).multiplyScalar(.83+Math.max(0,Math.sin(w*2.4-i*.8))*.025);c.position.set(p.x,.78+p.y,p.z);});});
      const a=-w*.9;ng.position.set(Math.cos(a)*1.25,1.35+Math.sin(w*1.7)*.18,Math.sin(a)*1.0);ng.rotation.y=-a+Math.PI/2+Math.PI;sy.forEach((k,i)=>{k.rotation.x=(i?1:-1)*(Math.sin(w*26)*.8+.3);});}});
}
function jebak(){
  const W=11,D=4.6,P=pentas(W,D,2048),isi=P.isi,X=[-4.4,-2.2,2.2,4.4],pt=[...X.map(x=>[x,-1.1]),...X.map(x=>[x+(x<0?.55:-.55),.95])];
  alas(isi,W,D,piringan(pt,.5));
  tanam(isi,pt.map(p=>[p[0],0,p[1]]),true,1.75,geoSawit(15,11,4,{tinggi:.13,tebal:.9,daun:.78,tegak:.28}));
  const r=acak(12),tutup=[];for(let i=0;i<620;i++){const x=(r()-.5)*(W-.2),z=(r()-.5)*(D-.2);if(pt.some(p=>Math.hypot(x-p[0],z-p[1])<.55)||Math.hypot(x,z+.1)<.42)continue;tutup.push([x,.03+r()*.04,z,[.09+r()*.07,.045,.08+r()*.05],r()*6,r()*.5]);}
  const m=sebar(isi,new T.SphereGeometry(1,5,4),bahan({color:'#ffffff'}),tutup),wn=['#4f8f3c','#5fa146','#3f7d35'].map(rona);tutup.forEach((_,i)=>m.setColorAt(i,wn[r()*3|0]));m.castShadow=false;
  const kayu=tabung(.17,.2,2,'#7a5a3e',{sisi:14});kayu.rotation.z=Math.PI/2;kayu.rotation.y=.25;kayu.position.set(-.15,.16,1.75);kayu.castShadow=true;isi.add(kayu);
  const t=new T.Group(),tg=tabung(.045,.055,2.5,'#8f6a42',{sisi:12});tg.position.y=1.25;t.add(tg);const l=kotak(.85,.06,.06,'#8f6a42');l.position.set(.34,2.4,0);t.add(l);t.position.set(-.5,0,-.1);isi.add(t);
  const e=new T.Group(),em=new T.Mesh(new T.CylinderGeometry(.27,.21,.42,28,1,true),bahan({color:'#f2c230',side:T.DoubleSide,roughness:.4})),da=tabung(.21,.21,.02,'#d4a51f',{sisi:28});em.position.y=.21;da.position.y=.01;e.add(em,da);
  for(const a of [0,Math.PI/2]){const s=kotak(.5,.42,.014,'#e9ece7');s.rotation.y=a;s.position.y=.58;e.add(s);}const ss=tabung(.03,.03,.12,'#d9531f',{sisi:10});ss.position.y=.9;e.add(ss,lengkung([[0,.95,0],[0,1.14,0]],.01,'#56645c',{ruas:3}));
  e.position.set(.2,1.24,-.1);isi.add(e);bayang(t);bayang(e);
  const K=[0,1,2,3].map(i=>{const g=serangga();g.scale.setScalar(.2);isi.add(g);lepas(g);return g;});
  return Object.assign(P,{ayun:.16,sudut:-.08,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?8:10.4,tinggi:3.5,y:1.12,tunduk:.28,dalam:1}),
    gerak(dt,w){K.forEach((g,i)=>{const u=(w*.1+i/4)%1,a=i*1.7+u*9,R=campur(3.6,.0,halus(0,.86,u)),y=u<.86?campur(1.1,2.02,halus(0,.8,u))+Math.sin(w*4+i)*.06:campur(2.02,1.45,(u-.86)/.14);const x=.2+Math.cos(a)*R,z=-.1+Math.sin(a)*R*.45;const p=g.position;g.rotation.y=Math.atan2(-(z-p.z),x-p.x||.001);p.set(x,y,z);g.scale.setScalar(.2*halus(0,.05,u)*halus(1,.95,u)+.0001);g.userData.terbang(w);});}});
}
function hantu(){
  const W=10.5,D=4.6,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);
  const pt=[[-4.3,-1.3],[-2.2,-1.5],[2.5,-1.4],[4.4,-1.1],[-3.6,1.1],[4.1,1.25]];tanam(isi,pt.map(p=>[p[0],0,p[1]]),true,1.85,DEWASA(22,{tinggi:.62}));
  const g=new T.Group(),t=tabung(.06,.075,2.6,'#8f6a42',{sisi:12});t.position.y=1.3;g.add(t);const b=kotak(.95,.62,.62,'#b98a55');b.position.y=2.75;g.add(b);
  const at=new Rakit(),c=rona('#4a6b57'),d=rona('#3c5948');for(const s of [1,-1])at.empat([-.6,3.02,s*.45],[.6,3.02,s*.45],[.6,3.36,0],[-.6,3.36,0],s>0?c:d);for(const s of [1,-1])at.segi([s*.48,3.05,.31],[s*.48,3.05,-.31],[s*.48,3.34,0],rona('#a67a48'));g.add(new T.Mesh(at.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));
  const lb=tabung(.17,.17,.02,'#1d140d',{sisi:24});lb.rotation.x=Math.PI/2;lb.position.set(.15,2.76,.312);g.add(lb);const tg=kotak(.7,.035,.25,'#a67a48');tg.position.set(.1,2.5,.42);g.add(tg);g.position.set(-.9,0,-.6);isi.add(bayang(g));
  const o=new T.Group(),bd=bola(.3,'#f3ead7',{roughness:.9});bd.scale.set(1.35,.75,.8);o.add(bd);const pg=bola(.27,'#c9974f',{roughness:.9});pg.scale.set(1.35,.6,.8);pg.position.set(-.04,.07,0);o.add(pg);
  const kp=new T.Group();kp.position.set(.42,.1,0);o.add(kp);kp.add(bola(.19,'#d8ab66',{roughness:.9}));for(const s of [1,-1]){const m=bola(.12,'#fffaf0');m.scale.set(.45,1,.9);taruh(kp,m,.13,-.01,s*.075);taruh(kp,bola(.026,'#14100c',{roughness:.1}),.185,.01,s*.075);}const pr=new T.Mesh(Kerucut(.025,.08,8),bahan({color:'#e6c9a0'}));pr.rotation.z=Math.PI;taruh(kp,pr,.2,-.06,0);
  const sy=[1,-1].map(s=>{const k=new Rakit(),w=rona('#c9974f'),v=rona('#efe0c2'),u=rona('#8d6a3d');k.empat([.22,0,s*.1],[-.25,0,s*.1],[-.32,0,s*.65],[.2,0,s*.65],w,v);k.segi([.2,0,s*.65],[-.32,0,s*.65],[-.2,0,s*1.2],w,u,v);k.segi([.2,0,s*.65],[-.2,0,s*1.2],[.02,0,s*1.18],w,u,w);const g2=new T.Group();g2.add(new T.Mesh(k.jadi(),gaunDaun()));g2.position.y=.08;o.add(g2);return g2;});
  const ek=new Rakit();ek.segi([-.3,.02,.06],[-.3,.02,-.06],[-.68,0,.16],rona('#c9974f'));ek.segi([-.3,.02,-.06],[-.68,0,-.16],[-.68,0,.16],rona('#c9974f'),rona('#efe0c2'),rona('#efe0c2'));o.add(new T.Mesh(ek.jadi(),gaunDaun()));o.scale.setScalar(.9);isi.add(o);
  const tk=tikusnya();tk.scale.setScalar(.42);isi.add(tk);lepas(tk,o);const by=bulat(isi,.45,0,0,'#0c1c12',.2,.03);
  return Object.assign(P,{ayun:.12,sudut:.04,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?8.4:10.4,tinggi:4.1,y:1.55,tunduk:.17,dalam:1}),
    gerak(dt,w){const J=9,u=(w%J)/J,a=u*TAU,x=Math.cos(a)*3.1+.5,z=Math.sin(a)*1.15+.55,dk=Math.exp(-Math.pow((u-.26)/.09,2)),y=campur(2.45,.55,dk)+Math.sin(w*2)*.05;o.position.set(x,y,z);o.rotation.set(0,Math.atan2(-Math.cos(a)*1.15,-Math.sin(a)*3.1),0);o.rotateZ((u<.26?-1:1)*Math.abs(u-.26)*dk*4);const k=Math.sin(w*(dk>.5?3:8));sy.forEach((s,i)=>{s.rotation.x=(i?1:-1)*(k*.55+.12);});by.position.set(x,.03,z);by.scale.setScalar(campur(.6,1.1,dk));
      const v=(w*.16)%1,lari=u>.1&&u<.4?4:0;tk.position.set(1.3+((w%J)/J)*2.1-1,0,1.55);tk.rotation.y=0;tk.userData.kepala.rotation.z=Math.sin(w*9)*.05;}});
}

const JENIS=[['Urea','Urea','#fbfbf7','#2f7d9c',.03],['ZA','ZA','#dfeaf0','#4b8f6a',.024],['TSP','TSP','#8d8f8a','#8a5a2b',.034],['KCl / MOP','KCl / MOP','#c2553a','#b23a2a',.03],['Kiserit','Kieserite','#d9d6cc','#55606b',.026],['Dolomit','Dolomite','#eee7d4','#a08b5a',.014],['Borat','Borate','#ffffff','#6a5a94',.02],['NPK','NPK','mix','#d9861f',.034]];
function karung(isi,j,n){
  const g=new T.Group(),tt=[[.0,0],[.40,0],[.47,.1],[.49,.4],[.46,.72],[.42,.84],[.47,.93],[.43,.94],[.38,.85]].map(p=>new T.Vector2(...p)),b=new T.Mesh(new T.LatheGeometry(tt,36),bahan({color:'#f0ede3',roughness:.85,side:T.DoubleSide}));b.scale.z=.78;g.add(b);
  const p=new T.Mesh(new T.CylinderGeometry(.492,.492,.24,36,1,true),bahan({color:j[3],roughness:.7}));p.scale.z=.79;p.position.y=.42;g.add(p);
  const r=acak(n+3),l=[],wr=[],camp=['#4f7fb5','#e9e6da','#b5483a','#7fa05a'],kecil=j[4];const N=kecil<.02?700:420;
  const dasar=new T.Mesh(new T.SphereGeometry(.4,28,12,0,TAU,0,Math.PI/2),bahan({color:j[2]==='mix'?'#a8a294':j[2],roughness:.9}));dasar.scale.set(1,.45,.78);dasar.position.y=.84;g.add(dasar);
  for(let i=0;i<N;i++){const a=r()*TAU,q=Math.sqrt(r())*.4,h=Math.sqrt(Math.max(0,1-(q/.4)**2))*.18;l.push([Math.cos(a)*q,.845+h,Math.sin(a)*q*.78,kecil*(.8+r()*.4),r()*6]);wr.push(j[2]==='mix'?camp[r()*4|0]:j[2]);}
  for(let i=0;i<70;i++){const a=r()*Math.PI,q=.5+r()*.28;l.push([Math.cos(a)*q,kecil*.8,Math.sin(a)*q*.85,kecil*(.8+r()*.4),r()*6]);wr.push(j[2]==='mix'?camp[r()*4|0]:j[2]);}
  const m=sebar(g,n===3||n===5||n===6?new T.SphereGeometry(1,5,4):new T.SphereGeometry(1,8,6),bahan({color:'#ffffff',roughness:.5}),l);wr.forEach((w,i)=>{const c=rona(w),s=.9+r()*.14;c.multiplyScalar(s);m.setColorAt(i,c);});
  bayang(g);isi.add(g);return g;
}
function jenis(){
  const P=pentas(10.5,5,2048),isi=P.isi;let lt=null,mode=0;
  const g=JENIS.map((j,i)=>karung(isi,j,i)),t=JENIS.map(j=>{const k=kata(j[0],j[1],.27);isi.add(k);return k;});
  const atur=q=>{const m=q<2.6?4:8;if(m===mode)return;mode=m;if(lt)isi.remove(lt);const w=m===8?9.9:5.5,d=m===8?2.1:3.9;lt=kotak(w,.16,d,'#d9d3c2',{roughness:.9});lt.position.y=-.08;lt.receiveShadow=true;isi.add(lt);
    g.forEach((k,i)=>{const x=((i%m)-(m-1)/2)*(m===8?1.2:1.3),z=m===8?0:(i<4?-.85:1.0);k.position.set(x,0,z);t[i].position.set(x,m===8?1.38:1.3,z);});P.matahari.shadow.needsUpdate=true;};atur(4);
  return Object.assign(P,{ayun:.14,sudut:0,bidik:(k,q)=>{atur(q);bidik(k,q,mode===8?{lebar:10.2,tinggi:2.5,y:.62,tunduk:.34,dalam:.9}:{lebar:5.9,tinggi:3.9,y:.45,tunduk:.52,dalam:1.4});},gerak(dt,w){hadap(P,t,mode===8?.3:.5);}});
}
function isiHara(){
  const D=[['Urea','Urea',.46,'23 kg N','#2f7d9c'],['ZA','ZA',.208,'10,4 kg N','#4b8f6a'],['SP-36','SP-36',.36,'18 kg P₂O₅','#8a5a2b'],['KCl','KCl',.6,'30 kg K₂O','#c2553a'],['Kiserit','Kieserite',.26,'13 kg MgO','#55606b'],['Dolomit','Dolomite',.18,'9 kg MgO','#a08b5a']];
  const P=pentas(9.5,4,2048),isi=P.isi,H=1.9,X=D.map((_,i)=>(i-2.5)*1.45);
  const lt=kotak(9.3,.16,2.2,'#d9d3c2',{roughness:.9});lt.position.y=-.08;lt.receiveShadow=true;isi.add(lt);
  const isian=D.map((d,i)=>{const k=kotak(.86,1,.66,d[4]);k.position.x=X[i];k.castShadow=true;isi.add(k);
    const c=new T.Mesh(new T.BoxGeometry(.96,H,.76),new T.MeshStandardMaterial({color:'#dfeee4',transparent:true,opacity:.24,roughness:.1,depthWrite:false}));c.position.set(X[i],H/2,0);isi.add(c);
    for(const a of [-.48,.48])for(const b of [-.38,.38])isi.add(taruh(new T.Group(),kotak(.022,H,.022,'#6f8378'),X[i]+a,H/2,b).parent);for(const y of [0,H]){for(const b of [-.38,.38])taruh(isi,kotak(.96,.022,.022,'#6f8378'),X[i],y,b);for(const a of [-.48,.48])taruh(isi,kotak(.022,.022,.76,'#6f8378'),X[i]+a,y,0);}return k;});
  const t=D.flatMap((d,i)=>{const a=kata(d[0],d[1],.27),b=kata(d[3],d[3].replace(',','.'),.27);a.position.set(X[i],H+.22,.1);b.position.set(X[i],.24,.72);isi.add(a,b);return [a,b];});
  return Object.assign(P,{ayun:.16,sudut:-.06,bidik:(k,q)=>{bidik(k,q,{lebar:q<2.4?8.5:9,tinggi:2.9,y:.98,tunduk:.22,dalam:1});t.forEach(g=>g.userData.ukur(q<2.4?.37:.27));},gerak(dt,w){const f=halus(.2,1.8,w%9);isian.forEach((k,i)=>{const h=Math.max(.01,H*D[i][2]*halus(0,1,f*1.6-i*.1));k.scale.y=h;k.position.y=h/2;});hadap(P,t,.15);}});
}
function tankos(){
  const W=10,D=4.8,P=pentas(W,D,2048),isi=P.isi,pt=[[-3.9,-1.3],[-1.3,-1.3],[1.3,-1.3],[3.9,-1.3],[-2.6,1.25],[2.6,1.25]];
  alas(isi,W,D,piringan(pt,.62));tanam(isi,pt.map(p=>[p[0],0,p[1]]),true,1.9,DEWASA(20,{tinggi:.74,daun:.82}));tandan(isi,pt.flatMap((p,i)=>buahPohon(p[0],p[1],.74,1.9,3+i%2)));
  const geo=new T.SphereGeometry(1,14,10),pos=geo.attributes.position,r=acak(7);for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),s=1+Math.sin(x*23+y*17)*Math.cos(z*19-y*11)*.22;pos.setXYZ(i,x*s,y*s*1.15,z*s);}geo.computeVertexNormals();
  const mt=bahan({color:'#8a6238',roughness:1,flatShading:true}),l=[];for(let i=0;i<22;i++)for(let j=0;j<4;j++){const x=-4.5+i*.42+(j&1)*.2;if(x>1.2&&j>1&&x<2.0)continue;l.push([x+(r()-.5)*.1,.13,-.33+j*.27+(r()-.5)*.08,.14*(.85+r()*.3),r()*6,r()*3]);}sebar(isi,geo,mt,l);
  const o=orang('#2f7d9c','#e6cf94',{pegang:true});o.scale.setScalar(1.5);isi.add(o);
  const g=new T.Group(),bk=new Rakit(),c=rona('#3f8f5b'),d=rona('#347a4d');const a=[[-.26,.24,-.17],[.22,.24,-.17],[.22,.24,.17],[-.26,.24,.17]],b=[[-.36,.5,-.27],[.4,.5,-.27],[.4,.5,.27],[-.36,.5,.27]];for(let i=0;i<4;i++){const j=(i+1)%4;bk.empat(a[i],a[j],b[j],b[i],i%2?c:d);}bk.empat(a[0],a[1],a[2],a[3],d);g.add(new T.Mesh(bk.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.5})));
  const rd=tabung(.15,.15,.07,'#22292a',{sisi:24});rd.rotation.x=Math.PI/2;rd.position.set(.36,.15,0);g.add(rd);for(const s of [1,-1]){g.add(lengkung([[.36,.15,s*.08],[0,.24,s*.18],[-.75,.5,s*.2]],.018,'#56645c'));g.add(lengkung([[-.2,.25,s*.17],[-.28,.02,s*.17]],.018,'#56645c',{ruas:3}));}
  const mu=sebar(g,geo,mt,[[-.1,.5,-.1,.15],[.14,.5,.08,.15,1],[-.08,.5,.14,.14,2],[.12,.52,-.13,.14,3],[.02,.66,0,.14,4]]);g.scale.setScalar(1.25);isi.add(g);lepas(g,o);
  return Object.assign(P,{ayun:.14,sudut:-.06,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?8:10,tinggi:3.9,y:.95,tunduk:.34,dalam:1.2}),
    gerak(dt,w){const J=12,u=w%J,pergi=u<5,x=pergi?campur(-4,1,u/5):u<6.5?1:campur(1,-4,Math.min(1,(u-6.5)/5)),ar=u<6.5?1:-1;g.position.set(x+ar*.0,0,.95);g.rotation.y=ar>0?0:Math.PI;o.position.set(x-ar*1.12,0,.95);o.rotation.y=g.rotation.y;mu.visible=u<5.7;const t=u>5&&u<6.3?Math.sin((u-5)/1.3*Math.PI):0;g.rotation.z=-t*.45;if(u>5&&u<6.5||u>11.5)o.userData.diam();else o.userData.jalan(w*7);o.userData.lengan.forEach(k=>{k.rotation.z=.75;});rd.rotation.y=-x/.15;}});
}

function songgo(){
  const W=11,P=pentas(W,4,2048),isi=P.isi,X=[-3.7,0,3.7];alas(isi,W,3.9,piringan(X.map(x=>[x,0]),1));
  [[46,{tinggi:.72,tegak:-.55,tebal:1.05}],[27,{tinggi:.72,tegak:.02,tebal:1.05}],[10,{tinggi:.72,tegak:.5,tebal:1.05,daun:.9}]].forEach(([n,o],i)=>{tanam(isi,[[X[i],0,0]],true,2.35,geoSawit(n,13,5,o));tandan(isi,buahPohon(X[i],0,.72,2.35,[5,6,2][i],[.055,.068,.046][i]));});
  const t=[['Terlalu banyak','Too many'],['Cukup','Right'],['Terlalu sedikit','Too few']].map(([a,b],i)=>{const g=kata(a,b,.4);g.position.set(X[i],.35,1.25);isi.add(g);return g;});
  return Object.assign(P,{ayun:.24,sudut:0,bidik:(k,q)=>{bidik(k,q,{lebar:11.2,tinggi:3.9,y:1.45,tunduk:.12,dalam:1.2});const s=q<2.4?.62:.4;t.forEach(g=>g.userData.ukur(s));},gerak(dt,w){hadap(P,t,.05);}});
}
function tumpuk(isi,x,z,pjg,n,benih){const r=acak(benih||5);for(let i=0;i<n;i++){const k=new Rakit();pelepah(k,{angkat:.06,jatuh:.02,pjg:1.25,benih:i+3,a:i%3?'#7a7a3c':'#4f7a35',b:i%3?'#b59a55':'#8fae4f'});const m=new T.Mesh(k.jadi(),gaunDaun());m.position.set(x+(r()-.5)*.25,.1+(i%4)*.07,z-pjg/2+pjg*i/n);m.rotation.y=Math.PI/2+(r()-.5)*.35;m.position.z+=.5;m.castShadow=m.receiveShadow=true;isi.add(m);}}
function potong(){
  const W=10,P=pentas(W,4.6,2048),isi=P.isi,s=2.25;alas(isi,W,4.6,piringan([[-1.5,-.3],[4,-.9],[-4.4,-1]],.95));
  tanam(isi,[[-1.5,0,-.3]],true,s,geoSawit(24,13,5,{tinggi:1.05,tegak:.06}));tandan(isi,buahPohon(-1.5,-.3,1.05,s,5));tanam(isi,[[4,0,-.9],[-4.4,0,-1]],true,1.9,DEWASA(22,{tinggi:.85}));
  tumpuk(isi,2.1,-.3,3.4,11,4);
  const o=orang('#d9531f','#f4f6f2',{helm:true,pegang:true});o.scale.setScalar(1.6);o.position.set(.55,0,.75);o.rotation.y=2.55;isi.add(o);o.userData.lengan.forEach((k,i)=>{k.rotation.z=i?1.9:1.35;});
  const e=new T.Group(),ga=tabung(.018,.022,2.5,'#d8dcd8',{sisi:10,b:{metalness:.5,roughness:.3}});ga.position.y=1.25;e.add(ga);const sb=lengkung([[0,2.48,0],[.06,2.66,0],[-.06,2.8,0],[-.26,2.78,0]],.02,'#8b9791',{b:{metalness:.7,roughness:.2}});e.add(sb);isi.add(e);e.position.set(.28,.35,.62);
  const k=new Rakit();pelepah(k,{angkat:.5,jatuh:.62,pjg:1.55,benih:9,pasang:20});const d=new T.Mesh(k.jadi(),gaunDaun());isi.add(d);lepas(o);
  return Object.assign(P,{ayun:.13,sudut:-.04,bidik:(k2,q)=>bidik(k2,q,{lebar:q<2.2?7.6:9.8,tinggi:4.5,y:1.7,tunduk:.17,dalam:1.1}),
    gerak(dt,w){const u=(w%6)/6,g=u<.34?Math.sin(w*9)*.05:0;e.rotation.set(-.2,0,.36+g);o.rotation.z=0;
      const x0=-1.32,y0=2.3,z0=-.12;let x=x0,y=y0,z=z0,rz=-.15,op=1;if(u>.34&&u<=.56){const t=(u-.34)/.22;y=y0-t*t*2.15;x=x0+t*.55;rz=-.15+t*.1;}else if(u>.56&&u<.84){const t=halus(0,1,(u-.56)/.28);x=x0+.55+t*2.2;y=.15+Math.sin(t*Math.PI)*.35;z=z0+t*.2;rz=-.05;}else if(u>=.84){x=x0+2.75;y=.42;z=z0+.2;rz=-.05;op=halus(1,.94,u);}
      d.position.set(x,y,z);d.rotation.set(0,u>.56?-halus(.56,.84,u)*1.2:-.25,rz);d.scale.setScalar(Math.max(.001,op*(u<.04?halus(0,.04,u):1)));}});
}
function zona(){
  const W=10,D=6.2,P=pentas(W,D,2048),isi=P.isi,pt=[];for(const x of [-3.6,-1.2,1.2,3.6])for(const z of [-2,0,2])pt.push([x,z+((Math.abs(x)>2)?0:0)]);
  const warna=piringan(pt,.62);alas(isi,W,D,(x,z,r)=>{const c=warna(x,z,r);return Math.abs(Math.abs(x)-2.4)<.24?rona('#000').copy(c).lerp(rona('#cfae7c'),.9):c;},12);
  tanam(isi,pt.map(p=>[p[0],0,p[1]]),false,1.25,geoSawit(13,9,9,{tinggi:.5,daun:.78}));tumpuk(isi,-.6,-.4,5,17,8);
  const r=acak(5),k=new Rakit(),a=rona('#3f8a3a'),b=rona('#8fc45a');for(const q of [-4.75,4.75])for(let i=0;i<34;i++){const x=q+(r()-.5)*.35,z=-2.9+i*.17;for(let j=0;j<4;j++)bilah(k,x,z,r()*6,.22+r()*.1,.14,.022,a,b,3);}const pk=new T.Mesh(k.jadi(),gaunDaun());pk.castShadow=true;isi.add(pk);
  const t=[['Piringan','Weeded circle',-3.6,1.3,2.15],['Jalan pikul','Harvest path',2.4,.45,1.2],['Gawangan mati','Frond row',0,.95,-.9],['Pakis','Fern',4.55,.85,-.6]].map(([a2,b2,x,y,z])=>{const g=kata(a2,b2,.42);g.position.set(x,y,z);isi.add(g);return g;});
  const o=orang('#2f7d9c','#e6cf94');o.scale.setScalar(1.15);isi.add(o);lepas(o);
  return Object.assign(P,{ayun:.2,sudut:-.12,bidik:(k2,q)=>bidik(k2,q,{lebar:10.6,tinggi:6.2,y:.3,tunduk:.74,dalam:.6}),gerak(dt,w){hadap(P,t,.6);const s=Math.sin(w*.35);o.position.set(2.4,0,s*2.5);o.rotation.y=Math.cos(w*.35)>0?-Math.PI/2:Math.PI/2;o.userData.jalan(w*6);}});
}
function semprot(){
  const W=8.5,P=pentas(W,4.6,2048),isi=P.isi;alas(isi,W,4.4,piringan([[0,-.5],[-3.4,-.9],[3.4,-.9]],1.25));
  tanam(isi,[[0,0,-.5]],true,2.3,DEWASA(24,{tinggi:.82,tegak:.06}));tandan(isi,buahPohon(0,-.5,.82,2.3,5));tanam(isi,[[-3.4,0,-.9],[3.4,0,-.9]],true,2,DEWASA(20,{tinggi:.72}));
  const r=acak(9),a=rona('#3f8a3a'),b=rona('#8fc45a'),c=rona('#a8843c'),d=rona('#d9c06a'),rb=[];for(let i=0;i<26;i++){const u=i/25,q=Math.PI*(.06+.88*u),R=.72+r()*.45,x=Math.cos(q)*R,z=-.5+Math.sin(q)*R,g=new T.Group(),hidup=[[a,b],[c,d]].map(([m,n])=>{const k=new Rakit(),e=acak(i+2);for(let j=0;j<7;j++)bilah(k,0,0,e()*6,.13+e()*.1,.1,.02,m,n,3);const t=new T.Mesh(k.jadi(),gaunDaun());g.add(t);return t;});g.position.set(x,0,z);isi.add(g);rb.push({q,hidup});}
  const o=orang('#f4f6f2','#f4f6f2',{helm:true,pegang:true,masker:true,sarung:'#2f9c6a',boot:'#e0a92e',celana:'#dfe5df'});o.scale.setScalar(1.6);isi.add(o);
  const tk=pelat(.17,.24,.11,.03,.01,'#2f7d9c');tk.rotation.y=Math.PI/2;taruh(o,tk,-.14,.4,0);const gs=lengkung([[.2,.3,-.1],[.42,.2,-.1],[.58,.13,-.1]],.008,'#56645c');o.add(gs);lepas(o);
  const tetes=[...Array(54)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.016,6,5),new T.MeshBasicMaterial({color:'#8fd0ee',transparent:true,opacity:.85}));isi.add(m);return {m,a:(r()-.5)*.55,f:r(),j:r()};}),v=new T.Vector3();
  return Object.assign(P,{ayun:.14,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?6.4:8.4,tinggi:3.6,y:1.1,tunduk:.32,dalam:1.1}),
    gerak(dt,w){const J=14,u=(w%J)/J,q=Math.PI*campur(.06,.94,halus(0,.86,u)*.0+Math.min(1,u/.86)),R=2.0;o.position.set(Math.cos(q)*R,0,-.5+Math.sin(q)*R);o.rotation.y=Math.PI-q+.0;const aktif=u<.86;if(aktif)o.userData.jalan(w*4);else o.userData.diam();o.userData.lengan.forEach((k,i)=>{k.rotation.z=i?.95+Math.sin(w*2)*.1:.5;});
      o.updateMatrixWorld();v.set(.58,.13,-.1).applyMatrix4(o.matrix);tetes.forEach(t=>{const f=(w*2.2+t.f)%1,b2=q+Math.PI+t.a;t.m.visible=aktif;t.m.position.set(v.x+Math.cos(b2)*.5*f*t.j,Math.max(.01,v.y*(1-f*f)),v.z+Math.sin(b2)*.5*f*t.j);});
      rb.forEach(g=>{const mati=u<.86?q>g.q+.5:u<.97;g.hidup[0].visible=!mati;g.hidup[1].visible=mati;});}});
}
function gulma(j){
  const P=pentas(4,3,1024),isi=P.isi,r=acak(11),k=new Rakit();alas(isi,3.6,2.6,(x,z,q)=>rona('#000').copy(PASIR).lerp(HIJAU[q()*3|0],q()*.7));
  const lain=[];
  if(j==='alang'){const a=rona('#5d8f3c'),b=rona('#b9c96a'),c=rona('#c98a52');for(let i=0;i<20;i++){const x=(r()-.5)*2.3,z=(r()-.5)*1.4;for(let n=0;n<5;n++)bilah(k,x+(r()-.5)*.1,z+(r()-.5)*.1,r()*6,.85+r()*.5,.3+r()*.25,.032,a,r()<.25?c:b,6);if(i%3===0){const h=1.25+r()*.3;isi.add(lengkung([[x,0,z],[x+.02,h*.6,z],[x+.06,h,z]],.011,'#a9b46a',{ruas:6}));const m=new T.Mesh(new T.SphereGeometry(.07,12,16),bahan({color:'#faf8f0',roughness:1}));m.position.set(x+.08,h+.15,z);m.scale.set(.75,2.7,.75);m.rotation.z=-.15;m.castShadow=true;isi.add(m);}}}
  if(j==='rambat'){const a=rona('#3c8a3c'),b=rona('#9ccf5f'),t=batang(.24,1.5,3);t.position.set(.25,0,-.25);isi.add(t);for(let s=0;s<4;s++){const ti=[];for(let i=0;i<=14;i++){const u=i/14,q=s*1.6+u*6.5,R=i<5?campur(1.35,.36,i/5):.34;ti.push([.25+Math.cos(q)*R,i<5?.05:.05+(i-5)/9*(1.25+s*.06),-.25+Math.sin(q)*R]);}isi.add(lengkung(ti,.013,'#6f9a45',{ruas:60}));ti.forEach((p,i)=>{for(let n=0;n<2;n++)helai(k,[p[0],p[1]+.02,p[2]],r()*6,.2+r()*.1,.085+r()*.03,.08,a,b);});}}
  if(j==='asis'){const a=rona('#3a7c38'),b=rona('#8cc25a');for(let i=0;i<17;i++){const x=(r()-.5)*2.4,z=(r()-.5)*1.5,h=.45+r()*.4,c=(r()-.5)*.25;isi.add(lengkung([[x,0,z],[x+c*.4,h*.5,z],[x+c,h,z]],.014,'#7d9a4c',{ruas:6}));for(let n=1;n<5;n++){const u=n/4,q=n*1.57+r()*.4;for(const s of [0,Math.PI])helai(k,[x+c*u*u,h*u,z],q+s,.24+r()*.07,.075,.09,a,b);}if(i%2===0)for(let n=0;n<4;n++){const f=new T.Mesh(Kerucut(.035,.09,7),bahan({color:n%2?'#ffffff':'#e3d3f0'}));f.position.set(x+c+(n-1.5)*.03,h+.07+n*.045,z);f.rotation.z=(n%2?1:-1)*1.1;isi.add(f);}}}
  if(j==='pakis'){for(let i=0;i<7;i++){const x=(r()-.5)*1.9,z=(r()-.5)*1.1;for(let n=0;n<7;n++){const q=n/7*TAU+r()*.5,L=.75+r()*.3,cx=Math.cos(q),cz=Math.sin(q),at=t=>[x+cx*L*.75*t,L*(1.15*t-.72*t*t),z+cz*L*.75*t],a=rona('#3d8a3a'),b=rona('#9fd066');for(let m=0;m<15;m++){const t=.1+.9*m/15,l=.15*Math.sin(Math.PI*(.14+.84*t)),p=at(t),p2=at(Math.min(1,t+.05));for(const s of [-1,1])k.segi(p,p2,[p[0]-cz*l*s+cx*.03,p[1]-.015,p[2]+cx*l*s+cz*.03],a,a,b);}isi.add(lengkung([at(0),at(.35),at(.7),at(1)],.008,'#7d6a3c',{ruas:10}));}}}
  const m=new T.Mesh(k.jadi(),gaunDaun());m.castShadow=m.receiveShadow=true;isi.add(m);
  return Object.assign(P,{bebas:true,sudut:.3,lambat:1.5,bidik:(k2,q)=>bidik(k2,q,{lebar:3.2,tinggi:1.95,y:j==='pakis'||j==='asis'?.45:.72,tunduk:.26,dalam:.9})});
}

function bendera(isi,x,z,warna){const g=new T.Group(),t=tabung(.022,.022,1.5,'#e9ece7',{sisi:8});t.position.y=.75;g.add(t);const k=new Rakit(),w=rona(warna);k.segi([0,1.48,0],[0,1.08,0],[.42,1.28,0],w);const f=new T.Mesh(k.jadi(),gaunDaun());g.add(f);g.position.set(x,0,z);isi.add(bayang(g));return f;}
function sensus(){
  const W=9,D=5,P=pentas(W,D,2048),isi=P.isi,pt=[];for(let i=0;i<5;i++)for(const z of [-1.75,1.75])pt.push([-3.6+i*1.8,z]);
  const sakit=[3,6],kosong=4;alas(isi,W,D,piringan(pt,.55));
  tanam(isi,pt.filter((_,i)=>!sakit.includes(i)&&i!==kosong).map(p=>[p[0],0,p[1]]),true,1.5,DEWASA(20,{tinggi:.5}));
  tanam(isi,sakit.map(i=>[pt[i][0],0,pt[i][1]]),true,1.4,geoSawit(9,11,4,{tinggi:.5,tegak:-.5,daun:.7}));
  const b=[...sakit.map(i=>bendera(isi,pt[i][0]+.5,pt[i][1]+(pt[i][1]<0?.55:-.55),'#d9531f')),bendera(isi,pt[kosong][0],pt[kosong][1],'#f2c230')];
  const o=[orang('#2f7d9c','#e6cf94'),orang('#d9531f','#f4f6f2',{pegang:true})];o.forEach((g,i)=>{g.scale.setScalar(1.45);isi.add(g);if(i){const c=kotak(.02,.15,.12,'#f4f6f2');c.rotation.z=-.6;taruh(g,c,.24,.42,0);g.userData.lengan.forEach(k=>{k.rotation.z=1.1;});}});lepas(...o);
  return Object.assign(P,{ayun:.16,sudut:-.08,bidik:(k,q)=>bidik(k,q,{lebar:q<2?6.6:8.8,tinggi:3.6,y:.85,tunduk:.42,dalam:1.4}),
    gerak(dt,w){const J=18,u=(w%J)/J*2,ar=u<1?1:-1,x=ar>0?campur(-3.4,3.4,u):campur(3.4,-3.4,u-1);o.forEach((g,i)=>{g.position.set(x-ar*i*.75,0,i?.25:-.1);g.rotation.y=ar>0?0:Math.PI;g.userData.jalan(w*6+i);});b.forEach((f,i)=>{f.rotation.y=Math.sin(w*2+i)*.35;});}});
}
function ganoderma(){
  const P=pentas(4.4,3.2,1024),isi=P.isi;alas(isi,4.4,3,piringan([[0,-.2]],1.15));
  const t=batang(.44,2.7,6);t.position.set(0,0,-.2);isi.add(t);
  const r=acak(9),J=[];for(let i=0;i<9;i++){const q=.25+i*.33+(r()-.5)*.1,y=.16+(i%3)*.24+r()*.08,s=.2+r()*.14,g=new T.Group(),ats=new T.Mesh(new T.CylinderGeometry(s*.86,s,.07,26),bahan({color:'#7c2f16',roughness:.3})),tp=new T.Mesh(new T.CylinderGeometry(s*1.02,s*.93,.045,26),bahan({color:'#f4ead2',roughness:.7})),tg=new T.Mesh(new T.CylinderGeometry(s*.45,s*.62,.05,22),bahan({color:'#a8481f',roughness:.3}));ats.position.y=.04;tg.position.y=.085;g.add(ats,tp,tg);g.scale.z=.82;g.position.set(Math.cos(q)*.5,y,-.2+Math.sin(q)*.5);g.rotation.y=-q;isi.add(g);J.push({g,i});}
  for(let i=0;i<9;i++){const k=new Rakit(),q=i/9*TAU+.3;pelepah(k,{angkat:.25,jatuh:1.5,pjg:1.35,benih:i+2,a:i%3?'#8a7a3a':'#5f7d38',b:i%3?'#c2a25a':'#9fb055'});const m=new T.Mesh(k.jadi(),gaunDaun());m.position.set(0,2.55,-.2);m.rotation.y=q;m.castShadow=true;isi.add(m);}
  const sp=[...Array(34)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.014,6,5),new T.MeshBasicMaterial({color:'#a8632f',transparent:true,opacity:.8}));isi.add(m);return {m,q:.2+r()*2.8,f:r(),y:.2+r()*.5,v:.5+r()};});
  return Object.assign(P,{ayun:.4,sudut:.15,bidik:(k,q)=>bidik(k,q,{lebar:3.4,tinggi:2.1,y:.86,tunduk:.16,dalam:.9}),
    gerak(dt,w){J.forEach(({g,i})=>{const s=1+Math.sin(w*.9+i)*.035;g.scale.set(s,1,.82*s);});sp.forEach(t=>{const f=(w*.12*t.v+t.f)%1,R=.75+f*.9;t.m.position.set(Math.cos(t.q+f*.5)*R,t.y+f*.7+Math.sin(w+t.f*9)*.04,-.2+Math.sin(t.q+f*.5)*R);t.m.material.opacity=.8*(1-f)*halus(0,.1,f);});}});
}
function penyerbuk(){
  const P=pentas(4,3,1024),isi=P.isi;alas(isi,3.4,2.6);
  const r=acak(4),jari=[],bunga=[];
  for(let i=0;i<15;i++){const q=i*2.4,R=i?.16+.3*Math.sqrt(i/15):0,x=Math.cos(q)*R,z=Math.sin(q)*R,h=1.15-R*.5+r()*.1,mx=x*2.1,mz=z*2.1;jari.push([x,z,mx,mz,h]);isi.add(lengkung([[x*.5,.05,z*.5],[x,.45,z],[mx,h,mz]],.05,'#b98a3a',{ruas:10}));
    for(let n=0;n<62;n++){const u=.25+.75*n/62,a=n*2.4,px=u<.5?campur(x*.5,x,u*2):campur(x,mx,u*2-1),pz=u<.5?campur(z*.5,z,u*2):campur(z,mz,u*2-1),py=u<.5?campur(.05,.45,u*2):campur(.45,h,u*2-1);bunga.push([px+Math.cos(a)*.065,py,pz+Math.sin(a)*.065,.026+r()*.012]);}}
  const mb=sebar(isi,new T.SphereGeometry(1,7,5),bahan({color:'#ffffff'}),bunga),wn=['#f0d36a','#e6be4c','#f7e59a'].map(rona);bunga.forEach((_,i)=>mb.setColorAt(i,wn[r()*3|0]));
  const kecil=(s)=>{const g=new T.Group(),a=bola(.5,'#4a2c1a',{roughness:.35}),b=bola(.3,'#5d3820',{roughness:.35}),c=bola(.17,'#3a2114',{roughness:.35});a.scale.set(1.25,.75,.8);taruh(g,a,-.3,.35,0);taruh(g,b,.38,.36,0);taruh(g,c,.68,.34,0);g.add(lengkung([[.78,.34,0],[1,.27,0],[1.12,.12,0]],.045,'#3a2114',{ruas:8}));for(const s2 of [1,-1])for(const x of [.35,.02,-.35])g.add(lengkung([[x,.3,s2*.25],[x,.34,s2*.46],[x,.02,s2*.6]],.03,'#3a2114',{ruas:6}));
    const sy=[1,-1].map(s2=>{const k=new Rakit(),w=rona('#e8dcc0');k.empat([.1,0,0],[-.7,0,s2*.1],[-.85,0,s2*.6],[-.1,0,s2*.7],w,w);const m=new T.Group();m.add(new T.Mesh(k.jadi(),gaunDaun()));m.position.y=.62;g.add(m);return m;});g.scale.setScalar(s);g.userData.sy=sy;isi.add(g);return g;};
  const jl=[0,1,2,3,4].map(i=>({g:kecil(.13),j:jari[i*3]})),tb=[0,1,2].map(()=>kecil(.13));lepas(...tb);
  const sb=[...Array(30)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.012,6,5),new T.MeshBasicMaterial({color:'#f2cf57'}));isi.add(m);return {m,q:r()*TAU,R:.5+r()*.8,f:r()};});
  return Object.assign(P,{bebas:true,sudut:0,lambat:1.5,bidik:(k,q)=>bidik(k,q,{lebar:2.7,tinggi:1.75,y:.78,tunduk:.22,dalam:.7}),
    gerak(dt,w){jl.forEach(({g,j},i)=>{const u=.55+.4*(Math.sin(w*.35+i*1.7)*.5+.5),t=u*2-1,x=campur(j[0],j[2],t),z=campur(j[1],j[3],t),y=campur(.45,j[4],t),a=Math.atan2(z,x||.01);g.position.set(x+Math.cos(a)*.09,y,z+Math.sin(a)*.09);g.rotation.set(0,-a,Math.cos(w*.35+i*1.7)>0?1.35:-1.35);g.userData.sy.forEach(m=>{m.visible=false;});});
      tb.forEach((g,i)=>{const a=w*.7+i*2.1,R=1.05+Math.sin(w*.8+i)*.15;g.position.set(Math.cos(a)*R,1+Math.sin(w*1.3+i*2)*.28,Math.sin(a)*R*.8);g.rotation.set(0,-a-Math.PI/2,.15);g.userData.sy.forEach((m,n)=>{m.rotation.x=(n?1:-1)*(Math.sin(w*30+i)*.7+.2);});});
      sb.forEach(s=>{const f=(w*.1+s.f)%1;s.m.position.set(Math.cos(s.q+f)*s.R,1.1*(1-f)+.03,Math.sin(s.q+f)*s.R);});}});
}
function pelepah17(){
  const P=pentas(5,3,1024),isi=P.isi;bulat(isi,1.75,0,0,'#0c1c12',.09,-.5).scale.z=.42;
  const g=new T.Group();isi.add(g);const L=4.2,pos=t=>[-L/2+L*t,.35+.75*t-1.05*t*t,0],k=new Rakit(),a=rona('#2f6e35'),b=rona('#7fb450'),n=30,c=rona('#a3ad5a'),r=acak(3);
  for(let i=0;i<20;i++){const p=pos(i/20),q=pos((i+1)/20),w=.07*(1-i/20*.8),v=.07*(1-(i+1)/20*.8);k.empat([p[0],p[1],p[2]-w],[p[0],p[1],p[2]+w],[q[0],q[1],q[2]+v],[q[0],q[1],q[2]-v],c);}
  const daun=(k2,t,s,w1,w2)=>{const p=pos(t),l=.95*Math.pow(Math.sin(Math.PI*(.13+.8*t)),.75);helai(k2,[p[0],p[1]+.01,p[2]],s*(Math.PI/2-.42),l,.055,.2,w1,w2);};
  const tengah=[14,15,16],amb=[];
  for(let i=0;i<n;i++){const t=.14+.85*(i+.5)/n;for(const s of [-1,1]){if(tengah.includes(i)){const k2=new Rakit();daun(k2,t,s,rona('#e0902a'),rona('#f2c552'));const m=new T.Mesh(k2.jadi(),gaunDaun());m.castShadow=true;const w=new T.Group();w.add(m);g.add(w);amb.push({w,s,i});}else daun(k,t,s,a,rona('#000').copy(b).lerp(a,r()*.5));}}
  const m=new T.Mesh(k.jadi(),gaunDaun());m.castShadow=m.receiveShadow=true;g.add(m);
  return Object.assign(P,{ayun:.3,sudut:-.15,bidik:(k2,q)=>bidik(k2,q,{lebar:4,tinggi:2.1,y:.2,tunduk:.62,dalam:.8}),
    gerak(dt,w){g.rotation.z=Math.sin(w*.9)*.025;const u=w%7,h=halus(1,2.4,u)*halus(6.4,5.2,u);amb.forEach(({w:o,s,i})=>{o.position.set(0,h*.38,s*h*.22+0);o.rotation.x=Math.sin(w*1.6+i)*.02;});}});
}
function akar(){
  const P=pentas(6,3.4,2048),isi=P.isi,W=5.6,D=2.2;
  const r=acak(8),rmp=kotak(W,.06,D,'#8fbd6c');rmp.position.y=.0;rmp.receiveShadow=true;isi.add(rmp);
  const pir=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.02,48,1,false,0,TAU),bahan({color:'#b98f62'}));pir.scale.z=.7;pir.position.set(0,.03,0);pir.receiveShadow=true;isi.add(pir);
  [['#6e4b2c',-.03,.6],['#8a6038',-.63,.4],['#a87a4e',-1.03,.55]].forEach(([w,y,h])=>{const b=kotak(W,h,D*.62,w,{roughness:1});b.position.set(0,y-h/2,-D*.19);b.receiveShadow=true;isi.add(b);});
  tanam(isi,[[0,.03,-.15]],true,1.9,DEWASA(22,{tinggi:.42}));
  const z0=D*.12+.01,ak=(p,t)=>isi.add(lengkung(p,t,t>.018?'#e0b98a':'#edd2ac',{ruas:14}));
  for(let i=0;i<26;i++){const s=i%2?1:-1,d=i<19?.08+r()*.48:.65+r()*.5,L=i<19?1+r()*1.55:.3+r()*.5,x0=s*r()*.22,z=z0+.01+r()*.05;ak([[x0,-.02,z],[x0+s*L*.35,-d*.75,z],[x0+s*L*.7,-d,z+.02],[x0+s*L,-d-.04+r()*.1,z]],.02+r()*.01);
    if(i<19)for(let n=0;n<4;n++){const u=.4+n*.16,x=x0+s*L*u,y=-d*(.8+.2*u);ak([[x,y,z],[x+s*.08,y+(n%2?.1:-.1),z+.02],[x+s*.2,y+(n%2?.16:-.15),z+.02]],.008);}}
  const t=[['30 cm',-.36],['50 cm',-.63]].map(([a,y])=>{const g=kata(a,a,.36);g.position.set(y>-.5?-2.25:2.25,y,z0+.2);isi.add(g);const l=kotak(W,.012,.012,'#fff6e2');l.position.set(0,y,z0+.005);isi.add(l);return g;});
  const bt=[...Array(90)].map(()=>{const q=r()*TAU,R=.5+Math.sqrt(r())*.95,m=new T.Mesh(new T.SphereGeometry(.028,7,5),bahan({color:r()<.5?'#f6f4ea':'#c2553a'}));m.castShadow=true;isi.add(m);return {m,x:Math.cos(q)*R,z:Math.sin(q)*R*.68,f:r()};});
  const tt=[...Array(26)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.022,7,5),new T.MeshBasicMaterial({color:'#8fd0ee',transparent:true,opacity:.9}));isi.add(m);return {m,x:(r()-.5)*2.9,f:r()};});
  return Object.assign(P,{ayun:.14,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:5.4,tinggi:2.9,y:.12,tunduk:.16,dalam:1.1}),
    gerak(dt,w){const u=w%9;bt.forEach(b=>{const f=batas((u-b.f*1.8)/.7,0,1),s=halus(7.6,5.4,u);b.m.visible=f>0&&s>.02;b.m.position.set(b.x,.06+(1-f*f)*.9,b.z);b.m.scale.setScalar(s);});tt.forEach(t2=>{const f=(w*.16+t2.f)%1;t2.m.position.set(t2.x,-.04-f*.5,z0+.1);t2.m.material.opacity=.9*(1-f);});hadap(P,t,.1);}});
}
function kacangan(){
  const W=7.5,D=4.4,P=pentas(W,D,2048),isi=P.isi,pt=[[-2.5,-1.1],[0,-1.1],[2.5,-1.1],[-1.25,1],[1.25,1]];
  alas(isi,W,D,piringan(pt,.62));tanam(isi,pt.map(p=>[p[0],0,p[1]]),true,2.3,geoSawit(13,11,4,{tinggi:.12,tebal:.8,daun:.66,tegak:.55}));
  const r=acak(13),a=rona('#4f9a3f'),b=rona('#a3d468'),K=[0,1,2].map(()=>new Rakit());let n=0;
  for(let i=0;i<1500&&n<560;i++){const x=(r()-.5)*(W-.3),z=(r()-.5)*(D-.3);if(pt.some(p=>Math.hypot(x-p[0],z-p[1])<.74))continue;n++;const k=K[n%3],y=.07+r()*.13,q=r()*TAU,w=rona('#000').copy(a).lerp(b,r()*.6);for(const s of [0,2.1,4.2])helai(k,[x,y,z],q+s,.15+r()*.05,.07,.03,w,b);}
  const tm=K.map(k=>{const m=new T.Mesh(k.jadi(),gaunDaun());m.castShadow=m.receiveShadow=true;isi.add(m);return m;});
  const bg=[];for(let i=0;i<26;i++){const x=(r()-.5)*(W-.8),z=(r()-.5)*(D-.8);if(pt.some(p=>Math.hypot(x-p[0],z-p[1])<.85))continue;bg.push([x,.27,z,[.035,.06,.035]]);}sebar(isi,new T.SphereGeometry(1,8,6),bahan({color:'#8f62b8'}),bg);
  for(let i=0;i<14;i++){const x=(r()-.5)*(W-1.6),z=.02+(r()-.5)*.5,q=(r()-.5)*.8;isi.add(lengkung([[x,.05,z],[x+.35,.16,z+q*.3],[x+.75,.08,z+q*.6]],.014,'#8fa85a',{ruas:10}));}
  return Object.assign(P,{ayun:.22,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:q<2?5.4:6.8,tinggi:3.1,y:.55,tunduk:.34,dalam:1.1}),
    gerak(dt,w){const s=halus(0,3.2,w%11)*halus(11,10.4,w%11);tm.forEach((m,i)=>{const u=batas(s*1.5-i*.25,.001,1);m.scale.set(1,u,1);m.position.y=-.02+Math.sin(w*1.4+i*2)*.008;m.visible=u>.02;});}});
}
function sapiNya(w1){
  const g=new T.Group(),b={roughness:.85},bd=bola(.5,w1,b);bd.scale.set(1.3,.78,.66);taruh(g,bd,0,.95,0);const dd=bola(.36,w1,b);dd.scale.set(1,1.05,.95);taruh(g,dd,.45,1.02,0);const pu=bola(.16,w1,b);pu.scale.set(1.3,.8,.8);taruh(g,pu,.36,1.36,0);const pg=bola(.37,w1,b);pg.scale.set(.95,1,.92);taruh(g,pg,-.45,.98,0);
  const lh=new T.Group();lh.position.set(.62,1.16,0);g.add(lh);lh.add(lengkung([[0,0,0],[.25,.02,0],[.5,.06,0]],.17,w1,{ruas:8,b}));const kp=new T.Group();kp.position.set(.56,.06,0);lh.add(kp);const kk=bola(.17,w1,b);kk.scale.set(1.25,1,.9);kp.add(kk);const mc=bola(.115,'#e9d6bd',b);mc.scale.set(1,.85,1);taruh(kp,mc,.21,-.07,0);for(const s of [1,-1]){taruh(kp,bola(.025,'#120d0a',{roughness:.1}),.1,.05,s*.14);taruh(kp,bola(.02,'#3a2114'),.31,-.05,s*.045);const t=bola(.1,w1,b);t.scale.set(.45,.5,1.3);taruh(kp,t,-.08,.06,s*.22);kp.add(lengkung([[-.03,.13,s*.08],[-.02,.22,s*.17],[.04,.3,s*.16]],.022,'#e6dcc6',{ruas:6}));}
  const kaki=[];for(const [x,s] of [[.45,1],[.45,-1],[-.5,1],[-.5,-1]]){const k=new T.Group(),c=tabung(.095,.06,.72,w1,{sisi:12}),h=tabung(.066,.07,.09,'#2a1f18',{sisi:12}),p=tabung(.062,.062,.2,'#efe4d0',{sisi:12});c.position.y=-.36;p.position.y=-.55;h.position.y=-.7;k.add(c,p,h);k.position.set(x,.75,s*.2);g.add(k);kaki.push(k);}
  const ek=new T.Group();ek.position.set(-.8,1.2,0);ek.add(lengkung([[0,0,0],[-.12,-.2,0],[-.1,-.62,0]],.022,w1,{ruas:8}));taruh(ek,bola(.05,'#2a1f18'),-.1,-.68,0);g.add(ek);
  bayang(g);g.userData={kaki,lh,ek};return g;
}
function sapi(){
  const W=9,D=4.8,P=pentas(W,D,2048),isi=P.isi,pt=[[-3.3,-1.3],[0,-1.5],[3.3,-1.3],[-3.9,1.4],[3.9,1.4]];
  alas(isi,W,D,piringan(pt,.7));tanam(isi,pt.map(p=>[p[0],0,p[1]]),true,2.1,DEWASA(20,{tinggi:1.15,daun:.85}));tandan(isi,pt.slice(0,3).flatMap(p=>buahPohon(p[0],p[1],1.15,2.1,4)));
  const r=acak(6),k=new Rakit(),a=rona('#3f8a3a'),b=rona('#8fc45a');for(let i=0;i<230;i++){const x=(r()-.5)*(W-.4),z=(r()-.5)*(D-.5);if(pt.some(p=>Math.hypot(x-p[0],z-p[1])<.75))continue;for(let j=0;j<4;j++)bilah(k,x,z,r()*6,.13+r()*.13,.09,.018,a,b,3);}const m=new T.Mesh(k.jadi(),gaunDaun());m.castShadow=m.receiveShadow=true;isi.add(m);
  const S=[['#b0693a',.95,-1.3,.5,0],['#8f4f2a',.85,1.5,.15,Math.PI+.35],['#c98d5a',.58,.2,1.25,.5]].map(([w,s,x,z,q],i)=>{const g=sapiNya(w);g.scale.setScalar(s);g.position.set(x,0,z);g.rotation.y=q;isi.add(g);return {g,x,z,q,i};});lepas(S[0].g);
  return Object.assign(P,{ayun:.18,sudut:-.05,bidik:(k2,q)=>bidik(k2,q,{lebar:q<2?5.6:8.4,tinggi:3.2,y:1.05,tunduk:.2,dalam:1.2}),
    gerak(dt,w){S.forEach(({g,x,i})=>{const d=g.userData,jl=i===0&&Math.sin(w*.3)>0;if(i===0){const u=(Math.cos(w*.3)+1)/2;g.position.x=campur(-.2,-1.9,u);g.rotation.y=0;}const mk=jl?-.35:-1.02+Math.sin(w*2.6+i)*.05;d.lh.rotation.z+=(mk-d.lh.rotation.z)*Math.min(1,dt*2||.03);d.kaki.forEach((c,n)=>{c.rotation.z=i===0?Math.sin(w*3+(n===0||n===3?0:Math.PI))*.22*Math.abs(Math.sin(w*.3)):0;});d.ek.rotation.x=Math.sin(w*1.8+i*2)*.45;});}});
}

function monyetNya(w,panjang,muka){
  const g=new T.Group(),b={roughness:.95},bd=bola(.3,w,b);bd.scale.set(.85,1.25,.85);taruh(g,bd,0,.4,0);const pr=bola(.24,muka,b);pr.scale.set(.6,1.15,.8);taruh(g,pr,.13,.38,0);
  const kp=new T.Group();kp.position.set(.08,.86,0);g.add(kp);kp.add(bola(.2,w,b));const mk=bola(.14,'#c99b7d',b);mk.scale.set(.7,.95,1.05);taruh(kp,mk,.11,-.01,0);const mc=bola(.085,'#d8b096',b);mc.scale.set(1.2,.75,1);taruh(kp,mc,.2,-.07,0);
  for(const s of [1,-1]){taruh(kp,bola(.022,'#120d0a',{roughness:.1}),.2,.03,s*.055);const t=bola(.06,'#c99b7d',b);t.scale.set(.4,1,1);taruh(kp,t,0,.02,s*.2);}
  if(!panjang){const a=bola(.17,'#3a2618',b);a.scale.set(.95,.45,.9);taruh(kp,a,-.02,.15,0);}
  for(const s of [1,-1]){g.add(lengkung([[-.05,.2,s*.18],[.26,.34,s*.24],[.24,.04,s*.22],[.36,.03,s*.22]],.065,w,{ruas:12,b}));}
  const lengan=[1,-1].map(s=>{const k=new T.Group();k.position.set(.02,.62,s*.22);k.add(lengkung([[0,0,0],[.12,-.16,s*.05],[.34,-.1,-s*.06]],.05,w,{ruas:10,b}));taruh(k,bola(.055,'#a77a60',b),.37,-.09,-s*.07);g.add(k);return k;});
  const ek=new T.Group();ek.position.set(-.22,.14,0);ek.add(panjang?lengkung([[0,0,0],[-.3,-.04,.05],[-.6,.14,.12],[-.72,.5,.1],[-.6,.78,.02]],.035,w,{ruas:20,b}):lengkung([[0,0,0],[-.12,.1,0],[-.1,.24,0]],.03,w,{ruas:8,b}));g.add(ek);
  bayang(g);g.userData={kp,lengan,ek};return g;
}
function buahSatu(induk,x,y,z,s){const m=bola(s||.06,'#c8471f',{roughness:.4});m.scale.set(.85,1.2,.85);return taruh(induk,m,x,y,z);}
function monyet(){
  const W=7,D=4,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D,piringan([[-1.5,-.5],[1.75,.1]],1));
  tanam(isi,[[-1.5,0,-.5]],true,2.1,DEWASA(21,{tinggi:.95,daun:.85}));tandan(isi,buahPohon(-1.5,-.5,.95,2.1,5));tanam(isi,[[-3.1,0,-1.5],[3,0,-1.5]],true,1.7,DEWASA(18,{tinggi:.8}));
  tanam(isi,[[1.75,0,.1]],true,1.9,geoSawit(11,11,4,{tinggi:.1,tebal:.9,daun:.66,tegak:.42}));
  const a=monyetNya('#8d8678',1,'#cfc6b2');a.scale.setScalar(.95);a.position.set(-.55,0,.75);a.rotation.y=-.75;isi.add(a);buahSatu(a.userData.lengan[0],.43,-.03,-.06,.075);
  const c=monyetNya('#7a5230',0,'#b99468');c.scale.setScalar(1.12);c.position.set(.72,0,.62);c.rotation.y=.4;isi.add(c);c.userData.lengan.forEach(k=>{k.rotation.z=.75;});
  const k=new Rakit(),w1=rona('#8fae4f'),w2=rona('#e6e3a6');for(let i=0;i<5;i++)bilah(k,0,0,i*1.25,.85+i*.05,.1,.045,w2,w1,5);const tb=new T.Group();tb.add(new T.Mesh(k.jadi(),gaunDaun()));isi.add(bayang(tb));
  const d=monyetNya('#8d8678',1,'#cfc6b2');d.scale.setScalar(.72);isi.add(d);lepas(d);
  const r=acak(7);for(let i=0;i<16;i++)buahSatu(isi,-1.1+r()*1.5,.05,.55+r()*1,.045+r()*.02).rotation.z=r()*3;
  return Object.assign(P,{ayun:.16,sudut:0,bidik:(k2,q)=>bidik(k2,q,{lebar:q<2?5:6.6,tinggi:3.1,y:1.1,tunduk:.17,dalam:1.1}),
    gerak(dt,w){const u=Math.max(0,Math.sin(w*1.2));a.userData.lengan[0].rotation.z=.15+u*.75;a.userData.kp.rotation.z=-.12*u;a.userData.ek.rotation.y=Math.sin(w*.9)*.2;
      const t=halus(.5,3.4,w%5)*halus(5,4.7,w%5);c.userData.lengan.forEach((l,i)=>{l.rotation.z=.55+t*.55+Math.sin(w*9+i)*.03;});c.rotation.z=.12*t;c.userData.kp.rotation.y=Math.sin(w*.8)*.25;tb.position.set(1.34-t*.16,.38+t*.36,.42);tb.rotation.z=t*.3+Math.sin(w*9)*.015;
      const f=(Math.sin(w*.45)+1)/2;d.position.set(-1.5+.28,campur(.15,1.05,f),-.18);d.rotation.set(0,Math.PI*.68,.25);d.userData.lengan.forEach((l,i)=>{l.rotation.z=.7+Math.sin(w*5+i*Math.PI)*.4*Math.abs(Math.cos(w*.45));});d.userData.ek.rotation.y=Math.sin(w*1.4)*.25;}});
}
function babiNya(w){
  const g=new T.Group(),b={roughness:1},bd=bola(.5,w,b);bd.scale.set(1.35,.82,.68);taruh(g,bd,0,.74,0);const ph=bola(.42,w,b);ph.scale.set(1,1.02,.85);taruh(g,ph,.36,.82,0);
  const k=new Rakit(),a=rona('#241b15'),c=rona('#4a3a2c'),r=acak(3);for(let i=0;i<60;i++){const x=-.55+i*.019,y=.74+.43*Math.sqrt(Math.max(.05,1-Math.pow(x/.75,2)))+(x>.1?.04:0);k.segi([x,y-.06,-.025],[x+.05,y-.06,.025],[x-.05,y+.1+r()*.06,(r()-.5)*.06],a,a,c);}g.add(new T.Mesh(k.jadi(),gaunDaun()));
  const kp=new T.Group();kp.position.set(.66,.8,0);g.add(kp);const kk=new T.Mesh(new T.CylinderGeometry(.085,.27,.62,18),bahan(Object.assign({color:w},b)));kk.rotation.z=-Math.PI/2-.25;taruh(kp,kk,.22,-.06,0);const hd=tabung(.088,.088,.05,'#b98577',{sisi:16});hd.rotation.z=-Math.PI/2-.25;taruh(kp,hd,.53,-.14,0);
  for(const s of [1,-1]){taruh(kp,bola(.024,'#0d0907',{roughness:.1}),.2,.07,s*.17);const t=new T.Mesh(Kerucut(.085,.22,8),bahan(Object.assign({color:w},b)));t.rotation.set(s*.35,0,.35);taruh(kp,t,-.03,.25,s*.15);kp.add(lengkung([[.38,-.14,s*.09],[.42,-.1,s*.16],[.4,0,s*.17]],.018,'#f2ead6',{ruas:6}));}
  const kaki=[];for(const [x,s] of [[.42,1],[.42,-1],[-.42,1],[-.42,-1]]){const q=new T.Group(),t=tabung(.1,.05,.48,w,{sisi:10}),h=tabung(.052,.056,.08,'#15100c',{sisi:10});t.position.y=-.22;h.position.y=-.47;q.add(t,h);q.position.set(x,.51,s*.2);g.add(q);kaki.push(q);}
  const ek=lengkung([[-.66,.82,0],[-.78,.7,.02],[-.76,.5,0]],.018,w,{ruas:8});g.add(ek);bayang(g);g.userData={kp,kaki};return g;
}
function babi(){
  const W=7,D=4,P=pentas(W,D,2048),isi=P.isi,pt=[[-1.95,-.1],[1.65,-.3]];alas(isi,W,D,piringan(pt,.95));
  tanam(isi,[[1.65,0,-.3]],true,1.7,geoSawit(11,11,4,{tinggi:.1,tebal:.9,daun:.66,tegak:.42}));tanam(isi,[[-3,0,-1.5],[0,0,-1.6],[3,0,-1.5]],true,1.3,geoSawit(13,11,4,{tinggi:.12,daun:.7,tegak:.35}));
  const rb=new T.Group();isi.add(rb);tanam(rb,[[0,0,0]],true,1.6,geoSawit(10,11,4,{tinggi:.14,tebal:.9,daun:.66,tegak:.5}));for(let i=0;i<7;i++){const q=i/7*TAU;rb.add(lengkung([[Math.cos(q)*.05,.02,Math.sin(q)*.05],[Math.cos(q)*.16,-.1,Math.sin(q)*.16],[Math.cos(q)*.2,-.3,Math.sin(q)*.2]],.018,'#d8b384',{ruas:6}));}rb.position.set(-1.95,.16,-.1);
  const r=acak(6),tn=[];for(let i=0;i<46;i++){const q=r()*TAU,R=.15+r()*.5;tn.push([-1.85+Math.cos(q)*R,.03+r()*.07,.05+Math.sin(q)*R*.8,.05+r()*.09,r()*6]);}sebar(isi,new T.SphereGeometry(1,5,4),bahan({color:'#6b4428',flatShading:true,roughness:1}),tn);
  for(let i=0;i<4;i++){const q=i/4*TAU+.4;for(const o of [0,1]){const p=i=>{const a=i/4*TAU+.4;return [1.65+Math.cos(a)*.62,-.3+Math.sin(a)*.62];},A=p(i),B=p(i+1);isi.add(bayang(lengkung([[A[0],o?.08:.72,A[1]],[(A[0]+B[0])/2,.4,(A[1]+B[1])/2+(o?.03:0)],[B[0],o?.72:.08,B[1]]],.04,o?'#8f6a42':'#7a5a3a',{ruas:4})));}const t=tabung(.045,.05,.86,'#8f6a42',{sisi:10});t.position.set(1.65+Math.cos(q)*.62,.43,-.3+Math.sin(q)*.62);t.castShadow=true;isi.add(t);}
  const a=babiNya('#4b3c30'),c=babiNya('#5d4a39');a.position.set(-.72,0,.35);a.rotation.y=Math.PI-.3;isi.add(a);c.scale.setScalar(.72);isi.add(c);lepas(c);
  const bt=[...Array(14)].map(()=>{const m=bola(.03+r()*.03,'#6b4428',{roughness:1});isi.add(m);return {m,f:r(),x:(r()-.7)*.7,z:(r()-.5)*.6,y:.3+r()*.35};});
  return Object.assign(P,{ayun:.16,sudut:.04,bidik:(k,q)=>bidik(k,q,{lebar:q<2?5.2:6.6,tinggi:2.5,y:.62,tunduk:.26,dalam:1.1}),
    gerak(dt,w){const s=Math.sin(w*4.5);a.userData.kp.rotation.z=-.62+s*.14;a.position.y=Math.max(0,s)*.015;rb.rotation.set(.12,0,1.02+Math.sin(w*4.5-.5)*.05);
      bt.forEach(t=>{const f=(w*.75+t.f)%1;t.m.position.set(-1.6+t.x*f,.06+t.y*4*f*(1-f),.2+t.z*f);});
      const u=Math.cos(w*.3),jl=Math.abs(Math.sin(w*.3));c.position.set(1.3+u*1.5,0,1.25);c.rotation.y=Math.sin(w*.3)>0?Math.PI:0;c.userData.kp.rotation.z=-.3-(1-jl)*.35;c.userData.kaki.forEach((q,n)=>{q.rotation.z=Math.sin(w*7+(n===0||n===3?0:Math.PI))*.4*jl;});}});
}

const BUAT={pindai,kode,'label-batang':labelBatang,'label-patok':labelPatok,'label-baris':labelBaris,jebak,kumbang,tikus,ulat,tirathaba,hantu,jenis,'isi-hara':isiHara,tankos,songgo,potong,zona,semprot,sensus,ganoderma,penyerbuk,'pelepah-17':pelepah17,akar,kacangan,sapi,monyet,babi};
for(const j of ['alang','rambat','asis','pakis'])BUAT['gulma-'+j]=()=>gulma(j);
const {segar}=mulai(BUAT,'[data-adegan]');
new MutationObserver(()=>{papanKata.forEach(f=>f());segar();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
