import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,tabung,kotak,kanvas,mulai as nyala} from './tiga-inti.js?v=1';

const HIJAU=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')];
const LAPIS=[[.05,'#5d8a3f','#4f7a35'],[.2,'#6e4b2c','#7a5433'],[99,'#96693f','#a3744a']];
function alas(isi,w,d,o){
  const r=acak(3),pal=o&&o.pal||HIJAU;
  return lahan(isi,Object.assign({w,d,nx:Math.round(w*9),nz:Math.round(d*9),h:()=>0,dasar:-.38,lapis:LAPIS,warna:()=>pal[r()*3|0]},o));
}
function datar(isi,w,d,x,z,warna,y,op){
  const m=new T.Mesh(new T.BoxGeometry(w,.02,d),op?new T.MeshBasicMaterial({color:warna,transparent:true,opacity:op,depthWrite:false}):bahan({color:warna}));
  m.position.set(x,y||.008,z);m.receiveShadow=!op;isi.add(m);return m;
}
function bulat(isi,r,x,z,warna,op,y,tipis){
  const m=new T.Mesh(new T.CylinderGeometry(r,r,tipis||.006,40),new T.MeshBasicMaterial({color:warna,transparent:true,opacity:op,depthWrite:false}));
  m.position.set(x,y||.03,z);isi.add(m);return m;
}
const bayang=g=>{g.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true;});return g;};
const lepas=(...d)=>d.forEach(g=>g.traverse(m=>{m.castShadow=false;}));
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
function tandan(induk,letak){
  kulitTandan=kulitTandan||bahan({vertexColors:true,roughness:.5,side:T.DoubleSide});
  return sebar(induk,bentukTandan=bentukTandan||geoTandan(),kulitTandan,letak);
}
function tumpukan(x,y,z,lx,lz,s,baris,benih){
  const r=acak(benih||2),o=[];
  for(let b=0;b<baris;b++){
    const nx=Math.max(1,Math.round(lx/(s*1.9))-b),nz=Math.max(1,Math.round(lz/(s*1.9))-b);
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)o.push([x+(i-(nx-1)/2)*s*1.85+(r()-.5)*s*.4,y+s*.85+b*s*1.35,z+(j-(nz-1)/2)*s*1.85+(r()-.5)*s*.4,s*(.88+r()*.2),r()*6,r()*.8,r()*.8]);
  }
  return o;
}
function truk(warna,pikap){
  const g=new T.Group(),p=pikap?1.15:1.5,l=.56,bak=pikap?.55:.95,muka=p/2;
  const rangka=kotak(p,.07,l*.72,'#2b3531');rangka.position.y=.17;g.add(rangka);
  const kab=new Rakit(),c=rona(warna),t=pikap?.34:.5,w=pikap?.5:.44,y0=.2,x1=muka,x0=muka-w,h=l/2;
  const sisi=[[x0,y0],[x1,y0],[x1,y0+t*.5],[x1-(pikap?.2:.08),y0+t*.56],[x1-(pikap?.3:.14),y0+t],[x0,y0+t]];
  for(let i=0;i<sisi.length;i++){const a=sisi[i],b=sisi[(i+1)%sisi.length];kab.empat([a[0],a[1],h],[a[0],a[1],-h],[b[0],b[1],-h],[b[0],b[1],h],c);}
  for(let i=1;i<sisi.length-1;i++)for(const z of [h,-h])kab.segi([...sisi[0],z],[...sisi[i],z],[...sisi[i+1],z],c);
  g.add(new T.Mesh(kab.jadi(),bahan({vertexColors:true,roughness:.4,side:T.DoubleSide})));
  const kaca={roughness:.15,metalness:.2},dep=kotak(.012,t*.36,l*.8,'#28485a',kaca),sm=(pikap?.25:.11);dep.position.set(x1-sm+.006,y0+t*.77,0);dep.rotation.z=pikap?.42:.27;g.add(dep);
  for(const z of [h,-h]){const s=kotak(w*.42,t*.32,.012,'#28485a',kaca);s.position.set(x0+w*(pikap?.3:.42),y0+t*.74,z);g.add(s);}
  for(const z of [.19,-.19]){const s=kotak(.014,.05,.08,'#fff3c4');s.position.set(x1+.004,y0+.09,z);g.add(s);}
  const lb=x0-.03-bak,tb=pikap?.14:.24,kayu=pikap?warna:'#3f7fa8';
  const lantai=kotak(bak,.03,l,kayu);lantai.position.set(lb+bak/2,.24,0);g.add(lantai);
  for(const [a,b,x,z] of [[bak,.03,lb+bak/2,h-.015],[bak,.03,lb+bak/2,-h+.015],[.03,l,lb+.015,0],[.03,l,lb+bak-.015,0]]){const s=kotak(a,tb,b,kayu);s.position.set(x,.24+tb/2,z);g.add(s);}
  const roda=[];
  for(const x of pikap?[muka-.24,-muka+.24]:[muka-.24,-muka+.46,-muka+.2])for(const z of [h-.05,-h+.05]){const d=tabung(.115,.115,.1,'#22292a',{sisi:18}),v=tabung(.05,.05,.104,'#c9d0cb',{sisi:10});d.add(v);d.rotation.x=Math.PI/2;d.position.set(x,.115,z);g.add(d);roda.push(d);}
  bayang(g);
  const muat=tandan(g,tumpukan(lb+bak/2,.25,0,bak*.92,l*.86,pikap?.085:.1,pikap?2:3,5));
  const s=bulat(g,.5,0,0,'#0c1c12',.2,.022);s.scale.set(p/1.05,1,l/.9);
  g.userData={muat,roda,jalan:d=>roda.forEach(q=>{q.rotation.y-=d/.115;})};
  return g;
}
function orang(baju,topi,o){
  const g=new T.Group(),kulit='#9a6a48',kaki=[];o=o||{};
  for(const z of [.045,-.045]){const k=new T.Group(),c=tabung(.036,.03,.24,'#33414d',{sisi:8}),b=kotak(.1,.04,.055,'#20302a');c.position.y=-.12;b.position.set(.02,-.235,0);k.add(c,b);k.position.set(0,.255,z);g.add(k);kaki.push(k);}
  const badan=tabung(.075,.085,.25,baju,{sisi:12});badan.position.y=.37;g.add(badan);
  const kepala=new T.Mesh(new T.SphereGeometry(.07,16,12),bahan({color:kulit}));kepala.position.y=.57;g.add(kepala);
  const t=o.helm?new T.Mesh(new T.SphereGeometry(.082,16,8,0,TAU,0,Math.PI/2),bahan({color:topi,roughness:.35})):new T.Mesh(new T.CylinderGeometry(.012,.165,.085,20),bahan({color:topi}));t.position.y=o.helm?.58:.635;g.add(t);
  const lengan=[];for(const z of [.095,-.095]){const k=new T.Group(),c=tabung(.027,.022,.23,baju,{sisi:8}),j=new T.Mesh(new T.SphereGeometry(.028,8,6),bahan({color:kulit}));c.position.y=-.11;j.position.y=-.235;k.add(c,j);k.position.set(0,.475,z);g.add(k);lengan.push(k);}
  bayang(g);bulat(g,.13,0,0,'#0c1c12',.2,.022);
  g.userData={kaki,lengan,jalan(f){kaki[0].rotation.z=Math.sin(f)*.5;kaki[1].rotation.z=-Math.sin(f)*.5;lengan[0].rotation.z=-Math.sin(f)*.4;if(!o.pegang)lengan[1].rotation.z=Math.sin(f)*.4;}};
  return g;
}
function rumah(w,h,d,dinding,atap,tinggi){
  const g=new T.Group(),b=kotak(w,h,d,dinding,{roughness:.8});b.position.y=h/2;g.add(b);
  const k=new Rakit(),c=rona(atap),c2=rona(dinding),t=tinggi||d*.28,o=.07,a=w/2,z=d/2;
  for(const s of [1,-1]){k.empat([-a-o,h-.03,s*(z+o)],[a+o,h-.03,s*(z+o)],[a+o,h+t,0],[-a-o,h+t,0],c);k.segi([s*a,h,z],[s*a,h,-z],[s*a,h+t-.02,0],c2);}
  g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.6})));return g;
}
function asap(induk,x,y,z,n,s){
  const b=[],geo=new T.SphereGeometry(1,12,9);
  for(let i=0;i<n;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,depthWrite:false}));induk.add(m);b.push(m);}
  return w=>b.forEach((m,i)=>{const t=((w*.16+i/n)%1+1)%1;m.position.set(x+t*t*1.5*s,y+t*1.5*s,z+Math.sin(i*2+t*3)*.1*s);m.scale.setScalar(s*(.09+t*.3));m.material.opacity=.5*(1-t)*halus(0,.1,t);});
}
function tangki(r,h,warna){
  const g=new T.Group(),a=tabung(r,r,h,warna,{sisi:36,b:{roughness:.35,metalness:.2}}),b=new T.Mesh(new T.CylinderGeometry(.02,r*1.03,r*.3,36),bahan({color:'#aeb8b2',roughness:.4}));
  a.position.y=h/2;b.position.y=h+r*.15;g.add(a,b);for(const y of [.33,.66]){const c=tabung(r*1.012,r*1.012,.02,'#9da8a1',{sisi:36});c.position.y=h*y;g.add(c);}return g;
}
function pabrik(isi,x,z,s){
  const g=new T.Group(),w='#e7ebe4';g.position.set(x,0,z);g.scale.setScalar(s);isi.add(g);
  const taruh=(m,a,b,c)=>{m.position.set(a,b,c);g.add(m);return m;};
  datar(g,5.6,3.7,0,.1,'#cfcabb',.006);
  taruh(rumah(2.3,1.05,1.25,w,'#2f7d55',.38),-.2,0,-.5);
  taruh(rumah(1.1,1.5,1.05,'#d5dcd3','#286b49',.3),1.35,0,-.55);
  for(let i=0;i<5;i++){const j=kotak(.24,.2,.02,'#4b6d7d',{roughness:.2});taruh(j,-1.1+i*.44,.66,.135);}
  const pintu=kotak(.42,.55,.02,'#56645c');taruh(pintu,-.2,.27,.135);
  const c=tabung(.11,.15,2.6,'#c9cfca',{sisi:20});taruh(c,2.2,1.3,-.8);
  for(const y of [2.05,2.42]){const q=tabung(.122,.126,.13,'#c4481c',{sisi:20});taruh(q,2.2,y,-.8);}
  taruh(kotak(.8,.62,.7,'#b9c2bb'),2.15,.31,-.7);
  for(let i=0;i<2;i++){const t=tabung(.19,.19,1.35,'#b6bfb9',{sisi:24,b:{metalness:.4,roughness:.35}});t.rotation.z=Math.PI/2;taruh(t,-2.05,.32,-.85+i*.46);for(const q of [-.69,.69]){const k=new T.Mesh(new T.SphereGeometry(.19,20,12),bahan({color:'#8f9a93',metalness:.4,roughness:.35}));k.scale.x=.4;taruh(k,-2.05+q,.32,-.85+i*.46);}for(const q of [-.45,.45])taruh(kotak(.08,.2,.3,'#66726b'),-2.05+q,.1,-.85+i*.46);}
  [[.95,.9],[1.72,.9],[2.4,.62]].forEach(([a,h],i)=>taruh(tangki(i===2?.25:.33,h,'#f1f3ee'),a,0,.95));
  const pipa=tabung(.03,.03,1.7,'#d08a2c',{sisi:10});pipa.rotation.z=Math.PI/2;taruh(pipa,1.45,.72,.55);for(const a of [.62,1.3,2.28]){const q=tabung(.03,.03,.72,'#d08a2c',{sisi:10});taruh(q,a,.36,.55);}
  const k=new Rakit(),ab=rona('#9aa39c'),ab2=rona('#838d86');k.empat([-1.85,.0,1.5],[-.75,.0,1.5],[-.75,.5,.62],[-1.85,.5,.62],ab);for(const q of [-1.85,-.75])k.segi([q,0,1.5],[q,0,.62],[q,.5,.62],ab2);k.empat([-1.85,0,.62],[-.75,0,.62],[-.75,.5,.62],[-1.85,.5,.62],ab2);
  g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));
  bayang(g);tandan(g,tumpukan(-1.3,.12,1.05,.95,.5,.1,2,4).map(l=>{l[1]+=(1.3-l[2])*.5;return l;}));
  return asap(g,2.2,2.65,-.8,7,1);
}
const MUDA=()=>geoSawit(16,11,5,{tinggi:.1,tebal:.8,daun:.62,tegak:.18}),DEWASA=()=>geoSawit(24,12,5,{tinggi:.62}),TUA=()=>geoSawit(22,12,7,{tinggi:1.25,tebal:.82});
function buahPohon(x,z,tinggi,s,n){const o=[];for(let i=0;i<n;i++){const a=i/n*TAU+.5;o.push([x+Math.cos(a)*.125*s,(tinggi-.03)*s,z+Math.sin(a)*.125*s,.066*s,a]);}return o;}

const inggris=()=>document.documentElement.lang==='en';
const papanKata=[];
function kata(id,en){
  const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,depthTest:false}));m.renderOrder=9;g.add(m);
  const tulis=()=>{
    const t=inggris()?en:id,f='600 60px Barlow,sans-serif',u=document.createElement('canvas').getContext('2d');u.font=f;const w=Math.ceil(u.measureText(t).width)+56;
    if(m.material.map)m.material.map.dispose();
    m.material.map=kanvas(w,92,c=>{c.fillStyle='#fff';const r=26;c.beginPath();c.moveTo(r,0);c.arcTo(w,0,w,92,r);c.arcTo(w,92,0,92,r);c.arcTo(0,92,0,0,r);c.arcTo(0,0,w,0,r);c.fill();c.fillStyle='#0e2117';c.font=f;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,49);});
    m.material.needsUpdate=true;m.scale.set(w/92*.6,.6,1);
  };
  tulis();papanKata.push(tulis);return g;
}

function mulai(buat,cari){
  const m=nyala(buat,cari||'[data-adegan]');
  new MutationObserver(()=>{papanKata.forEach(f=>f());m.daftar.forEach(s=>m.segar(s));}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  return m;
}
export * from './tiga-inti.js?v=1';
export {HIJAU,LAPIS,alas,datar,bulat,bayang,lepas,sebar,tandan,tumpukan,truk,orang,rumah,asap,tangki,pabrik,MUDA,DEWASA,TUA,buahPohon,inggris,kata,papanKata,mulai};
