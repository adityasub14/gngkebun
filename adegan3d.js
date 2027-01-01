import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,tabung,kotak,kanvas,mulai} from './tiga-inti.js?v=1';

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

function umur(){
  const P=pentas(15.4,3.6,2048),isi=P.isi,W=15.4,tanah=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')];
  alas(isi,W,3.4,{pal:tanah});
  const piring=(x,r)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,.014,40),bahan({color:'#b98f62'}));m.position.set(x,.008,0);m.receiveShadow=true;isi.add(m);};
  const bibit=(x,s)=>{const p=tabung(.24,.2,.4,'#26302c',{sisi:24});p.position.set(x,.2,0);p.castShadow=true;isi.add(p);const t=tabung(.215,.215,.02,'#6e4b2c',{sisi:24});t.position.set(x,.4,0);isi.add(t);tanam(isi,[[x,.38,0]],true,s,geoSawit(9,9,3,{tinggi:.05,tebal:.7,daun:.75,tegak:.55}));};
  bibit(-6.7,1);
  piring(-5.3,.5);tanam(isi,[[-5.3,0,0]],true,1.5,geoSawit(12,10,4,{tinggi:.07,tebal:.8,daun:.72,tegak:.35}));
  piring(-3.4,.7);tanam(isi,[[-3.4,0,0]],true,2.2,geoSawit(18,12,5,{tinggi:.17,tebal:.95,daun:.85,tegak:.24}));tandan(isi,buahPohon(-3.4,0,.17,2.2,4));
  [[-.9,.42,2.3,6],[1.85,.82,2.3,7]].forEach(([x,t,s,n],i)=>{piring(x,.8);tanam(isi,[[x,0,0]],true,s,geoSawit(26,13,6+i,{tinggi:t}));tandan(isi,buahPohon(x,0,t,s,n));});
  piring(4.5,.75);tanam(isi,[[4.5,0,0]],true,2.05,geoSawit(21,13,9,{tinggi:1.5,tebal:.85,daun:.98}));tandan(isi,buahPohon(4.5,0,1.5,2.05,3));
  const t=tabung(.13,.16,.2,'#7a5a3e',{sisi:14});t.position.set(6.45,.1,-.75);t.castShadow=true;isi.add(t);
  bibit(6.75,1);
  const a=orang('#d9531f','#e6cf94');a.scale.setScalar(.92);a.position.set(.5,0,.95);a.rotation.y=-.9;isi.add(a);
  return Object.assign(P,{ayun:.1,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:q>3?15.9:15.2,tinggi:5.2,y:1.78,tunduk:.17,dalam:1.2}),
    gerak(dt,w){a.userData.lengan[1].rotation.z=2.2+Math.sin(w*2)*.12;}});
}

function pupuk(){
  const W=7.4,D=3.2,P=pentas(W,D+2,2048),isi=P.isi,zp=D/2-.16,s=2.7;
  const rumput=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')],pasir=rona('#b98f62'),r=acak(9);
  lahan(isi,{w:W,d:D,nx:150,nz:66,h:()=>0,dasar:-1.25,lapis:[[.06,'#5d8a3f','#4f7a35'],[.34,'#5f4126','#6e4b2c'],[.8,'#855c37','#96693f'],[99,'#a87c50','#b98a5c']],warna:(x,z)=>{const q=Math.hypot(x,z-zp);return rona('#000').copy(rumput[r()*3|0]).lerp(pasir,halus(2.12,1.98,q)*(.86+r()*.14));}});
  tanam(isi,[[0,0,zp]],true,s,geoSawit(24,14,5,{tinggi:.98,daun:.86,tegak:.12,tebal:.95}));tandan(isi,buahPohon(0,zp,.98,s,7));
  const akar=new Rakit(),wa=rona('#e3c79c'),wb=rona('#cda873'),zf=D/2+.012;
  const cabang=(x,y,a,p,l,g)=>{let n=Math.max(3,Math.round(p/.16));for(let i=0;i<n;i++){const u=i/n,a2=a+(r()-.5)*.35,x2=x+Math.cos(a2)*p/n,y2=y+Math.sin(a2)*p/n,l1=l*(1-u*.7),l2=l*(1-(u+1/n)*.7),nx=-Math.sin(a2),ny=Math.cos(a2);if(y2>-.03||y2<-1.2||Math.abs(x2)>W/2-.1)break;akar.empat([x+nx*l1,y+ny*l1,zf],[x-nx*l1,y-ny*l1,zf],[x2-nx*l2,y2-ny*l2,zf],[x2+nx*l2,y2+ny*l2,zf],g?wb:wa);x=x2;y=y2;a=a2*.9+a*.1;if(!g&&i>0&&i%2)cabang(x,y,a+(r()<.5?-1:1)*(.5+r()*.5),p*.28,l*.42,1);}};
  for(let i=0;i<15;i++){const u=i/14,a=-Math.PI*(.035+.93*u);cabang((u-.5)*-.3,-.04,a,campur(2.5,1.05,Math.sin(u*Math.PI)),.03);}
  isi.add(new T.Mesh(akar.jadi(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  const butir=[];for(let i=0;i<430;i++){const a=Math.PI*(1+r()),q=campur(1.08,1.94,Math.sqrt(r()));butir.push([Math.cos(a)*q,.022,zp+Math.sin(a)*q,.022+r()*.016]);}
  const geo=new T.SphereGeometry(1,6,5);sebar(isi,geo,bahan({color:'#fbfaf4',roughness:.5}),butir).castShadow=false;
  const o=orang('#2f7d9c','#e6cf94',{pegang:true});o.scale.setScalar(1.5);isi.add(o);
  const em=tabung(.075,.055,.11,'#d9531f',{sisi:16});em.position.set(.03,.27,-.13);o.add(em);o.userData.lengan[1].rotation.z=.15;lepas(o);
  const jatuh=[...Array(26)].map(()=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#ffffff'}));m.scale.setScalar(.026);isi.add(m);return {m,a:r()*.5-.25,q:campur(1.1,1.8,r()),f:r()};});
  const lain=[];for(const x of [-3.1,3.1])lain.push([x,0,-1]);
  tanam(isi,lain,true,1.5,geoSawit(20,12,4,{tinggi:.35}));
  return Object.assign(P,{ayun:.17,sudut:-.06,bidik:(k,q)=>bidik(k,q,{lebar:q<2?6.8:8,tinggi:6.3,y:1.18,tunduk:.36,dalam:.9}),
    gerak(dt,w){
      const a=Math.PI*1.5+Math.sin(w*.24)*1.12,arah=Math.cos(w*.24)>0?1:-1,R=2.42;
      o.position.set(Math.cos(a)*R,0,zp+Math.sin(a)*R);o.rotation.y=-a+(arah>0?-Math.PI/2:Math.PI/2)+arah*-.55*-1;o.userData.jalan(w*3.2);o.userData.lengan[0].rotation.z=1+Math.sin(w*5)*.5;
      jatuh.forEach(b=>{const t=(w*1.1+b.f)%1,q=campur(R-.25,b.q,t);b.m.position.set(Math.cos(a+b.a*t)*q,Math.max(.03,.7+t*.35-t*t*1.05),zp+Math.sin(a+b.a*t)*q);});
    }});
}

function gejala(j){
  const P=pentas(3,2.2,1024),isi=P.isi,kn=rona('#f0d24a'),pc=rona('#d3dc86'),jg=rona('#e0812c'),ck=rona('#a8722f');
  const o={
    n:{warna(w,e,l,t){const f=.38+.62*halus(.3,.85,l);w.lerp(pc,f*.72).lerp(kn,halus(.55,1,l)*.72);e.lerp(pc,f*.8).lerp(kn,halus(.5,.95,l)*.85);}},
    k:{warna(w,e,l,t,r){if(l<.4)return;if(r()<.5*halus(.4,.75,l)+.12){w.lerp(jg,.75);e.lerp(r()<.5?jg:kn,.92);}else if(l>.85&&t>.72)e.lerp(ck,.7);}},
    mg:{warna(w,e,l,t){const f=halus(.42,.62,l)*halus(.3,.78,t);w.lerp(kn,f*.85);e.lerp(kn,Math.min(1,f*1.15));}},
    b:{pendek:l=>l<.5?campur(.28,.72,l/.5):1,lebar:(l,t)=>l<.5?campur(1,.3,halus(.25,.9,t)):1,gulung:l=>l<.5?1.1:0}
  }[j];
  lahan(isi,{w:3,d:2.2,nx:40,nz:30,h:()=>0,dasar:-.2,lapis:LAPIS,warna:(()=>{const r=acak(4);return(x,z)=>rona('#000').copy(HIJAU[r()*3|0]).lerp(rona('#b98f62'),halus(.78,.7,Math.hypot(x,z))*.9);})()});
  tanam(isi,[[0,0,0]],true,1.75,geoSawit(24,16,5,Object.assign({tinggi:.4,tebal:1.05},o)));
  return Object.assign(P,{bebas:true,sudut:.3,lambat:1.5,bidik:(k,q)=>bidik(k,q,{lebar:3.1,tinggi:2.3,y:.56,tunduk:.34,dalam:.9})});
}

function antar(){
  const W=17,D=4.8,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);
  datar(isi,W,.95,0,1.35,'#cfae7c',.01);datar(isi,1.1,1.5,-4.1,.25,'#cfae7c',.01);
  const letak=[];for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=-8+i*.92+(j&1)*.46,z=-2.15+j*.72;if(x>-4.9||z>.75)continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.95);
  tandan(isi,tumpukan(-4.1,0,.3,.95,.7,.13,2,3));
  const p1=orang('#d9531f','#e6cf94');p1.position.set(-3.3,0,.35);p1.rotation.y=2.4;isi.add(p1);
  const pr=new T.Group();pr.position.set(.1,0,-.85);isi.add(pr);datar(pr,3.3,2.2,0,.15,'#cfcabb',.006);
  const tiang=(x,z)=>{const t=tabung(.035,.035,1.1,'#66726b',{sisi:10});t.position.set(x,.55,z);pr.add(t);};[-1.05,1.05].forEach(x=>[-.6,.6].forEach(z=>tiang(x-.3,z)));
  const atap=new Rakit(),m1=rona('#c4562f'),m2=rona('#a94624');atap.empat([-1.5,1.05,.78],[.9,1.05,.78],[.9,1.5,0],[-1.5,1.5,0],m1);atap.empat([-1.5,1.05,-.78],[.9,1.05,-.78],[.9,1.5,0],[-1.5,1.5,0],m2);pr.add(new T.Mesh(atap.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));
  tandan(pr,tumpukan(-.3,0,-.05,1.5,.9,.13,3,6));
  const tb=kotak(.5,.06,.4,'#4b5a53'),tk=tabung(.025,.025,.62,'#4b5a53',{sisi:8}),tl=new T.Mesh(new T.CylinderGeometry(.13,.13,.05,24),bahan({color:'#f4f6f2'}));tb.position.set(1.15,.04,.55);tk.position.set(1.15,.34,.38);tl.rotation.x=Math.PI/2;tl.position.set(1.15,.68,.4);pr.add(tb,tk,tl);
  bayang(pr);tandan(pr,[[1.15,.19,.57,.13,1]]);
  const p2=orang('#2f7d9c','#f4f6f2',{helm:true});p2.position.set(1.65,0,-.35);p2.rotation.y=2.6;isi.add(p2);
  const kabut=pabrik(isi,5.75,-.95,.84);
  const t=truk('#d9531f');t.scale.setScalar(.92);isi.add(t);lepas(t);
  const A=-4.1,B=.9,C=4.6,laju=1.5,rute=[[A,A,2.4,1],[A,B,0,1],[B,B,1.6,1],[B,C,0,1],[C,C,1.5,1],[C,C,1,1,-1],[C,A,0,0],[A,A,1,0,1]].map(q=>({a:q[0],b:q[1],l:q[2]||Math.abs(q[1]-q[0])/laju,m:q[3],p:q[4]||0})),jum=rute.reduce((s,q)=>s+q.l,0);
  let lalu=null;
  return Object.assign(P,{ayun:.14,sudut:-.05,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?17.4:18.2,tinggi:5.2,y:.6,tunduk:.36,dalam:.9}),
    gerak(dt,w){
      let u=(w+1)%jum,i=0;while(u>rute[i].l){u-=rute[i].l;i++;}
      const q=rute[i],f=halus(0,1,u/q.l),x=campur(q.a,q.b,f),pulang=i===6;
      const putar=q.p===-1?f*Math.PI:q.p===1?Math.PI+f*Math.PI:pulang?Math.PI:0;
      const jl=i>=6?1.13:1.57;t.position.set(x,.02,q.p===-1?campur(1.57,1.13,f):q.p===1?campur(1.13,1.57,f):jl);t.rotation.y=putar;
      t.userData.muat.visible=i===0?f>.45:q.m===1&&!q.p;if(i===4&&f>.6)t.userData.muat.visible=false;
      if(lalu!==null)t.userData.jalan(Math.abs(x-lalu));lalu=x;
      kabut(w);p1.userData.lengan[0].rotation.z=i===0?1.4+Math.sin(w*6)*.5:.2;p2.userData.lengan[0].rotation.z=i===2?1.5+Math.sin(w*3)*.2:.2;
    }});
}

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
function jaga(){
  const W=10.4,D=8.8,P=pentas(W,D,2048,true),isi=P.isi,sx=x=>(x-260)/50,sz=z=>(z-220)/50;
  alas(isi,W,D,{dasar:-.45});
  datar(isi,W,.5,0,sz(412),'#b3946a',.01);datar(isi,.5,7.1,0,sz(232),'#b3946a',.011);datar(isi,7.9,.3,0,0,'#a78a63',.01);
  const air='#3f7ea6';for(const [a,b,x,z] of [[9,.3,0,sz(38)],[.3,7.1,sz(38),sz(214)],[.3,7.1,sz(482),sz(214)],[3.95,.3,sz(138.5),sz(388)],[3.95,.3,sz(381.5),sz(388)]]){datar(isi,a+.16,b+.16,x,z,'#6e5a3c',.012);datar(isi,a,b,x,z,air,.02);}
  const letak=[];for(const [x0,z0] of [[60,60],[60,226],[282,60],[282,226]])for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=sx(x0+16+i*34+(j&1?14:0)),z=sz(z0+14+j*31);if(x0===60&&z0===226&&i===4&&j>0&&j<4||x0===282&&z0===226&&i<2&&j>2)continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.74);
  const tph=[sx(214),sz(290)];datar(isi,.95,1.05,tph[0],tph[1],'#bfb6a0',.014);tandan(isi,tumpukan(tph[0]-.05,.02,tph[1]-.18,.7,.5,.11,2,3));
  const hitung=orang('#d9531f','#e6cf94');hitung.position.set(sx(150),0,sz(134));hitung.rotation.y=-1;isi.add(hitung);
  const gz=sz(380),t1=tabung(.05,.05,.55,'#e9ece7',{sisi:10}),t2=tabung(.05,.05,.42,'#e9ece7',{sisi:10});t1.position.set(-.5,.275,gz);t2.position.set(.5,.21,gz);isi.add(t1,t2);
  const palang=new T.Group();for(let i=0;i<6;i++){const b=kotak(.18,.07,.05,i%2?'#ffffff':'#d2402a');b.position.x=.09+i*.18;palang.add(b);}palang.position.set(-.5,.47,gz);isi.add(palang);
  const pos=rumah(.75,.6,.7,'#e7d9b8','#a94624',.22);pos.position.set(sx(318),0,sz(352));isi.add(pos);const jendela=new T.Mesh(new T.BoxGeometry(.28,.2,.02),new T.MeshBasicMaterial({color:'#ffe08a'}));jendela.position.set(0,.36,.352);pos.add(jendela);
  const jendela2=new T.Mesh(new T.BoxGeometry(.02,.2,.28),jendela.material);jendela2.position.set(-.376,.36,0);pos.add(jendela2);
  const lampu=(x,z,ax,az)=>{const g=new T.Group(),t=tabung(.035,.045,1.75,'#aab4ae',{sisi:10});t.position.y=.87;g.add(t);const s=kotak(.34,.03,.22,'#2a4a78',{roughness:.2});s.position.set(0,1.8,0);s.rotation.z=.35;g.add(s);const b=new T.Mesh(new T.BoxGeometry(.2,.05,.14),new T.MeshBasicMaterial({color:'#fff4c2'}));b.position.set(ax*.16,1.58,az*.16);g.add(b);const k=kotak(.2,.09,.09,'#f4f6f2');k.position.set(ax*.1,1.3,az*.1);g.add(k);g.position.set(x,0,z);isi.add(g);
    const r=.95,h=1.56,c=new T.Mesh(new T.CylinderGeometry(.06,r,h,28,1,true),new T.MeshBasicMaterial({color:'#ffd766',transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false}));c.position.set(x+ax*.3,h/2,z+az*.3);isi.add(c);bulat(isi,r,x+ax*.3,z+az*.3,'#ffe08a',.36,.04);return {g,k};};
  const l1=lampu(sx(292),sz(374),-.9,.2),l2=lampu(sx(196),sz(320),.5,-.8);
  const senter=()=>{const c=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(.03,.3,1.1,18,1,true),new T.MeshBasicMaterial({color:'#fff0a8',transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false}));m.rotation.z=Math.PI/2;m.position.x=.55;c.add(m);c.position.set(.1,.33,.1);c.rotation.z=-.3;return c;};
  const ronda=['#2f7d9c','#c98a1f'].map((w,i)=>{const o=orang(w,'#f4f6f2',{helm:true});o.scale.setScalar(1.2);o.add(senter());isi.add(o);return o;});
  const pk=truk('#e9ece7',true);pk.scale.setScalar(.72);isi.add(pk);lepas(pk,...ronda);
  for(const g of [pos,t1,t2,l1.g,l2.g])bayang(g);
  const tanda=[['TPH','TPH',tph[0]-.75,1.2,tph[1]-.3],['Parit','Ditch',-2.2,.55,sz(38)],['Portal','Gate',-1.15,1.05,gz+.25],['Lampu','Light',sx(292)+.55,2.25,sz(374)],['Pondok jaga','Guard hut',sx(318)+1.45,.75,sz(352)],['Ronda','Patrol',2.2,1.3,0]].map(([a,b,x,y,z])=>{const g=kata(a,b);g.position.set(x,y,z);isi.add(g);return g;});
  const z0=tph[1]+.05,z1=sz(412);let buka=0;
  const S={ayun:.28,sudut:-.16,bidik:(k,q)=>bidik(k,q,{lebar:11.4,tinggi:8.6,y:.25,tunduk:.8,dalam:.4}),
    gerak(dt,w,diam){
      const j=14,u=w%j,f=batas((u-3)/5,0,1);let x=.06,z=z0,a=-Math.PI/2,v=1;
      if(u>3){if(f<.55)z=campur(z0,z1,f/.55);else if(f<.62){const q=(f-.55)/.07;z=z1;a=-Math.PI/2*(1-q);x=.06;}else{z=z1;a=0;x=campur(.06,4.6,(f-.62)/.38);}}
      if(u>8){const q=halus(8,8.5,u);v=1-q;}if(u>12.6)v=halus(12.6,13.2,u);if(u>12.6){x=.06;z=z0;a=-Math.PI/2;}
      pk.position.set(x,.02,z);pk.rotation.y=a;pk.scale.setScalar(Math.max(.001,.72*v));pk.visible=v>.01;
      const mau=u>3.2&&u<7.2?1:0;buka=diam?0:buka+(mau-buka)*Math.min(1,dt*4);palang.rotation.z=buka*1.25;
      const s=Math.sin(w*.22),ar=Math.cos(w*.22)>0?1:-1;ronda.forEach((o,i)=>{o.position.set(s*3.5-i*.42*ar,0,-.06+i*.1);o.rotation.y=ar>0?0:Math.PI;o.userData.jalan(w*5+i);});
      l1.k.rotation.y=Math.sin(w*.7)*.7;l2.k.rotation.y=Math.sin(w*.6+2)*.7;hitung.userData.lengan[0].rotation.z=2+Math.sin(w*2.4)*.25;
      const r=-P.isi.rotation.y;tanda.forEach(g=>{g.rotation.set(0,r,0);g.children[0].rotation.x=-.72;});tanda[5].position.x=s*3.5;
    }};
  return Object.assign(P,S);
}

function mitra(){
  const W=12.5,D=7.4,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);
  datar(isi,W,1.3,0,2.1,'#cfae7c',.01);datar(isi,1.5,1.3,-1.75,1.3,'#cfae7c',.012);
  const kabut=pabrik(isi,.2,-.55,1.12),letak=[];
  for(let j=0;j<9;j++)for(let i=0;i<13;i++){const x=-5.8+i*.95+(j&1)*.47,z=-3.25+j*.81;if(x>6||z>1.45&&z<2.75||Math.abs(x-.2)<3.35&&z>-2.75&&z<2.9||z>3.4||z>2.7&&Math.abs(x)<4.4)continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.98);
  const a=truk('#d9531f'),b=truk('#e0a92e');isi.add(a,b);lepas(a,b);const o=orang('#2f7d9c','#f4f6f2',{helm:true});o.position.set(-.2,0,1.35);o.rotation.y=-2.2;isi.add(o);
  const jalan=(t,w,f)=>{const u=((w*.075+f)%1+1)%1,x=campur(-6.6,6.6,u),k=halus(0,.06,u)*halus(1,.94,u);t.position.set(x,.02,2.1+(t===a?.31:-.31));t.scale.setScalar(Math.max(.001,k*.94));t.userData.roda.forEach(q=>{q.rotation.y=-x/.115;});};
  b.userData.muat.visible=false;b.rotation.y=Math.PI;
  return Object.assign(P,{bebas:true,sudut:-.34,bidik:(k,q)=>bidik(k,q,{lebar:q<2?13.2:14,tinggi:q<2?8:7.4,y:.55,tunduk:.47,dalam:1.4}),
    gerak(dt,w){kabut(w);jalan(a,w,.3);jalan(b,w,.3);b.position.x*=-1;o.userData.lengan[0].rotation.z=1.8+Math.sin(w*3)*.35;}});
}

const angka=id=>{const e=document.getElementById(id),v=e?parseFloat(e.value.replace(/\./g,'').replace(',','.')):0;return isFinite(v)&&v>0?v:0;};
function hektare(){
  const P=pentas(10,10,2048),isi=P.isi,pohon=[MUDA(),geoSawit(16,8,5,{tinggi:.32}),geoSawit(16,8,5,{tinggi:.72}),TUA()];
  let g=null,ukur=3,kunci='';
  const susun=()=>{
    const luas=batas(angka('kLuas')||1,.1,1e6),u=+document.getElementById('kUmur').value||10,ke=u<6?0:u<11?1:u<21?2:3,petak=Math.min(Math.ceil(luas),24),k=petak+'|'+ke+'|'+(luas<petak?luas%1:0);
    if(k===kunci)return;kunci=k;
    if(g){isi.remove(g);g.traverse(m=>{if(m.isInstancedMesh)m.dispose();});}
    g=new T.Group();isi.add(g);
    const kol=Math.min(petak,Math.ceil(Math.sqrt(petak*1.9))),bar=Math.ceil(petak/kol),L=1.9,jl=.34,w=(petak===1?L*(luas%1||1):kol*L)+(kol+1)*jl,d=bar*L+(bar+1)*jl;
    datar(g,w+.3,d+.3,0,0,'#96693f',-.13).scale.y=10;datar(g,w+.3,d+.3,0,0,'#d3b483',.0);
    const n=petak<=8?6:4,letak=[],buah=[],s=(petak<=8?.5:.7)*(ke===0?1.15:1);
    for(let i=0;i<petak;i++){
      const isiPetak=i===petak-1&&luas<24&&luas%1?luas%1:1,cx=-w/2+jl+L/2+(i%kol)*(L+jl),cz=-d/2+jl+L/2+Math.floor(i/kol)*(L+jl),lw=L*isiPetak;
      datar(g,lw,L,cx-(L-lw)/2,cz,i%2?'#9abf7b':'#a5c986',.02);
      for(let a=0;a<n;a++)for(let b=0;b<n;b++){const x=-L/2+(a+.3+(b&1?.4:0))*L/n;if(x>-L/2+lw-.08)continue;letak.push([cx+x,.03,cz-L/2+(b+.5)*L/n]);}
    }
    const t=tanam(g,letak,false,s,pohon[ke]);t.receiveShadow=petak<9;
    ukur=Math.hypot(w,d);lebarK=w;dalamK=d;
    const m=P.matahari,c=m.shadow.camera,r=ukur/2+.6;m.position.set(-r*.9,r*1.35,r*.75);c.left=c.bottom=-r;c.right=c.top=r;c.far=r*4;c.updateProjectionMatrix();m.shadow.needsUpdate=true;
  };
  let lebarK=3,dalamK=3;susun();
  return Object.assign(P,{ayun:.3,sudut:-.42,susun,bidik:(k,q)=>bidik(k,q,{lebar:ukur*1.0+.3,tinggi:dalamK*.5+lebarK*.12+1.15,y:.18,tunduk:.5,dalam:dalamK*.2})});
}
function timbang(){
  const W=8.4,D=3.6,P=pentas(W,D,1024),isi=P.isi;
  alas(isi,W,D);datar(isi,W,1.3,0,.45,'#cfae7c',.01);
  const d=kotak(2.5,.1,.95,'#7e8a84');d.position.set(0,.05,.45);d.castShadow=d.receiveShadow=true;isi.add(d);for(const z of [-.44,.44]){const s=kotak(2.5,.03,.05,'#e9b92f');s.position.set(0,.11,.45+z);isi.add(s);}
  const pos=bayang(rumah(1,.85,.75,'#e7ebe4','#2f7d55',.25));pos.position.set(1.05,0,-.95);isi.add(pos);const j=kotak(.5,.3,.02,'#4b6d7d',{roughness:.2});j.position.set(0,.5,.38);pos.add(j);
  let g;const tek=kanvas(512,176,c=>{g=c;}),papan=kotak(1.5,.6,.08,'#15211b'),muka=new T.Mesh(new T.PlaneGeometry(1.4,.48),new T.MeshBasicMaterial({map:tek}));
  papan.position.set(-.75,1.28,-.95);muka.position.set(-.75,1.28,-.905);isi.add(papan,muka);for(const x of [-1.3,-.2]){const t=tabung(.03,.03,1,'#66726b',{sisi:8});t.position.set(x,.5,-.97);isi.add(t);}
  const tulis=v=>{g.fillStyle='#0b140f';g.fillRect(0,0,512,176);g.fillStyle='#ff8a4c';g.font='700 118px "JetBrains Mono",monospace';g.textAlign='center';g.textBaseline='middle';const t=Math.round(v).toLocaleString('id-ID')+' kg',l=g.measureText(t).width;if(l>480)g.font='700 '+Math.floor(118*480/l)+'px "JetBrains Mono",monospace';g.fillText(t,256,94);tek.needsUpdate=true;};
  const t=truk('#d9531f');t.scale.setScalar(1.25);t.position.set(0,.1,.45);isi.add(t);
  const o=orang('#2f7d9c','#f4f6f2',{helm:true});o.scale.setScalar(1.2);o.position.set(1.75,0,-.35);o.rotation.y=2.7;isi.add(o);
  tanam(isi,[[-3.5,0,-1.1],[-2.5,0,-1.3],[3.5,0,-1.1],[2.6,0,-1.35]],true,1.1);
  const tuju=()=>angka('tBerat')*(+document.getElementById('tSatuan').value||1);
  let kini=tuju(),lama=-1;
  return Object.assign(P,{ayun:.26,sudut:-.3,bidik:(k,q)=>bidik(k,q,{lebar:8.7,tinggi:3,y:.74,tunduk:.28,dalam:.9}),
    gerak(dt,w,diam){const a=tuju();kini=diam||Math.abs(a-kini)<1?a:kini+(a-kini)*Math.min(1,dt*6);const r=Math.round(kini);if(r!==lama){lama=r;tulis(r);}t.userData.muat.visible=true;o.userData.lengan[0].rotation.z=.4+Math.sin(w*1.4)*.2;return Math.abs(a-kini)>=1;}});
}

function rendemen(){
  const W=10.5,D=3,P=pentas(W,D,1024),isi=P.isi;
  const lt=kotak(W,.3,D,'#d8d5c8');lt.position.y=-.15;lt.receiveShadow=true;isi.add(lt);
  tandan(isi,tumpukan(-3.75,0,0,2,1.7,.25,3,4));
  const ban=kotak(2.1,.07,.62,'#333d39');ban.position.set(-1.55,.72,0);ban.rotation.z=.42;isi.add(ban);for(const [x,h] of [[-2.2,.42],[-.95,.95]])for(const z of [-.26,.26]){const t=tabung(.03,.03,h,'#66726b',{sisi:8});t.position.set(x,h/2,z);isi.add(t);}
  const m=new T.Group();m.position.set(.35,0,0);isi.add(m);
  const b=kotak(1.55,1,1.15,'#2f7d55',{roughness:.45});b.position.y=.62;m.add(b);const co=new T.Mesh(new T.CylinderGeometry(.62,.34,.5,4),bahan({color:'#c9d0cb',roughness:.35,metalness:.3}));co.rotation.y=Math.PI/4;co.position.set(-.3,1.36,0);m.add(co);
  for(const x of [-.55,.55])for(const z of [-.4,.4]){const k=kotak(.14,.14,.14,'#33413a');k.position.set(x,.07,z);m.add(k);}
  const gigi=(r,x,y,n)=>{const g=new T.Group(),c=tabung(r*.82,r*.82,.08,'#e9b92f',{sisi:28});c.rotation.x=Math.PI/2;g.add(c);for(let i=0;i<n;i++){const a=i/n*TAU,k=kotak(r*.3,r*.24,.08,'#e9b92f');k.position.set(Math.cos(a)*r*.9,Math.sin(a)*r*.9,0);k.rotation.z=a;g.add(k);}const p=tabung(r*.25,r*.25,.1,'#6d5310',{sisi:14});p.rotation.x=Math.PI/2;g.add(p);g.position.set(x,y,.62);m.add(g);return g;};
  const g1=gigi(.3,-.25,.68,12),g2=gigi(.2,.24,.68,8);
  const pipa=tabung(.07,.07,1.35,'#aab4ae',{sisi:14,b:{metalness:.4,roughness:.3}});pipa.rotation.z=Math.PI/2;pipa.position.set(1.65,1.42,-.3);isi.add(pipa);const pn=tabung(.07,.07,.5,'#aab4ae',{sisi:14,b:{metalness:.4,roughness:.3}});pn.position.set(1.02,1.2,-.3);isi.add(pn);
  const dr=new T.Group();dr.position.set(2.35,0,-.3);isi.add(dr);const ca=new T.Mesh(new T.CylinderGeometry(.56,.56,1,40),bahan({color:'#e5811c',roughness:.2}));ca.position.y=.53;dr.add(ca);const kc=new T.Mesh(new T.CylinderGeometry(.62,.62,1.34,40,1,true),bahan({color:'#dcebf2',transparent:true,opacity:.26,roughness:.1,side:T.DoubleSide,depthWrite:false}));kc.position.y=.68;dr.add(kc);const al=tabung(.66,.66,.05,'#66726b',{sisi:40});al.position.y=.025;dr.add(al);const bb=new T.Mesh(new T.CylinderGeometry(.655,.655,.05,40),bahan({color:'#8b9791',metalness:.3}));bb.position.y=1.35;bb.scale.set(1,.5,1);
  const ar=new T.Mesh(new T.CylinderGeometry(.045,.045,1,12),bahan({color:'#e5811c',roughness:.2}));ar.position.set(0,1.0,0);dr.add(ar);
  const r=acak(6),inti=[];for(let i=0;i<150;i++){const a=r()*TAU,q=Math.pow(r(),.6)*.62,h=Math.max(0,(.62-q))*.62;inti.push([4.05+Math.cos(a)*q,.07+h*r()**.3,.25+Math.sin(a)*q,[.085,.075,.1],r()*6,r()*3]);}
  sebar(isi,new T.SphereGeometry(1,9,7),bahan({color:'#4a2c1c',roughness:.55}),inti);
  const lr=kotak(1.9,.05,.4,'#8b9791',{metalness:.3});lr.position.set(2.35,.72,.72);lr.rotation.z=-.3;isi.add(lr);
  for(const q of [ban,lr,m,ca,al,pipa])bayang(q);
  const naik=tandan(isi,[[0,0,0,.2,1],[0,0,0,.2,2],[0,0,0,.2,4]]),o=new T.Object3D();naik.castShadow=false;
  const gel=[...Array(7)].map((_,i)=>{const k=new T.Mesh(new T.SphereGeometry(.08,9,7),bahan({color:'#4a2c1c'}));isi.add(k);return k;});
  return Object.assign(P,{ayun:.2,sudut:-.12,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?10.9:11.4,tinggi:3.3,y:.78,tunduk:.32,dalam:1}),
    gerak(dt,w){g1.rotation.z=w*.9;g2.rotation.z=-w*1.35;ar.scale.set(1+Math.sin(w*9)*.08,1,1+Math.sin(w*9)*.08);
      for(let i=0;i<3;i++){const t=(w*.16+i/3)%1,a=t<.86?t/.86:1,j=t<.86?0:(t-.86)/.14;o.position.set(campur(-2.45,-.62,a)+j*.67,campur(.55,1.34,a)+.18+Math.sin(j*Math.PI)*.25-j*.25,0);o.rotation.set(0,i*2,-t*5);o.scale.setScalar(.2*halus(0,.06,t)*halus(1,.95,t)+.0001);o.updateMatrix();naik.setMatrixAt(i,o.matrix);}naik.instanceMatrix.needsUpdate=true;
      gel.forEach((k,i)=>{const t=(w*.35+i/7)%1;k.position.set(campur(1.45,3.25,t),campur(1.08,.53,t),.72-halus(.8,1,t)*.2);if(t>.9)k.position.x+=(t-.9)*4;});}});
}

const BUAT={umur,pupuk,'gejala-n':()=>gejala('n'),'gejala-k':()=>gejala('k'),'gejala-mg':()=>gejala('mg'),'gejala-b':()=>gejala('b'),antar,jaga,mitra,hektare,timbang,rendemen};
const {daftar,segar}=mulai(BUAT,'[data-adegan]');
for(const s of daftar){
  const n=s.el.dataset.adegan;
  if(n==='hektare')for(const id of ['kLuas','kUmur'])for(const e of ['input','change'])document.getElementById(id).addEventListener(e,()=>{if(s.a)s.a.susun();segar(s);});
  if(n==='timbang')document.getElementById('modeTimbang').addEventListener('input',()=>segar(s));
}
new MutationObserver(()=>{papanKata.forEach(f=>f());segar();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
