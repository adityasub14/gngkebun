import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,tanam,pentas,bidik,pelat,tabung,kotak,kanvas,geoSawit,alas,datar,bulat,bayang,lepas,sebar,tandan,tumpukan,truk,orang,rumah,DEWASA,TUA,buahPohon,kata,mulai} from './tiga-alat.js?v=1';

const sinar=(w,o)=>new T.MeshBasicMaterial({color:w,transparent:true,opacity:o,side:T.DoubleSide,depthWrite:false});
const terang=w=>new T.MeshBasicMaterial({color:w});
const hp=innerWidth<640;
function tanda(isi,daftar,s,tunduk,k){
  if(hp)s*=k||1;
  const g=daftar.map(([a,b,x,y,z])=>{const q=kata(a,b);q.position.set(x,y,z);q.scale.setScalar(s);isi.add(q);return q;});
  return Object.assign(()=>{const r=-isi.rotation.y;g.forEach(q=>{q.rotation.y=r;q.children[0].rotation.x=-tunduk;});},{g});
}
function segel(x,y,z,warna){const m=new T.Mesh(new T.SphereGeometry(.05,14,10),bahan({color:warna,roughness:.3,metalness:.4}));m.position.set(x,y,z);return m;}

function lampuSurya(){
  const g=new T.Group(),t=tabung(.035,.045,1.9,'#aab4ae',{sisi:12});t.position.y=.95;g.add(t);
  const p=kotak(.5,.03,.34,'#24457a',{roughness:.2});p.position.set(0,1.98,0);p.rotation.z=.4;g.add(p);
  const b=kotak(.52,.018,.36,'#e4e8e3');b.position.set(.006,1.962,0);b.rotation.z=.4;g.add(b);
  const l=kotak(.5,.035,.035,'#aab4ae');l.position.set(.25,1.72,0);g.add(l);
  const k=kotak(.3,.05,.16,'#39453f');k.position.set(.48,1.71,0);g.add(k);
  const n=new T.Mesh(new T.BoxGeometry(.24,.02,.12),terang('#8a846a'));n.position.set(.48,1.68,0);g.add(n);
  const c=new T.Mesh(new T.CylinderGeometry(.08,.78,1.66,30,1,true),sinar('#ffd766',.2));c.position.set(.48,.84,0);g.add(c);
  const s=bulat(g,.78,.48,0,'#ffe08a',.36,.035);
  const pir=new T.Mesh(new T.SphereGeometry(.05,14,10),bahan({color:'#f7f8f4',roughness:.3}));pir.position.set(.07,1.5,0);g.add(pir);
  bayang(g);c.castShadow=s.castShadow=n.castShadow=false;
  g.userData.nyala=v=>{c.material.opacity=.03+.24*v;s.material.opacity=.04+.4*v;n.material.color.setRGB(campur(.5,1,v),campur(.46,.95,v),campur(.36,.75,v));};
  return g;
}
function kameraKebun(tinggi){
  const h=tinggi||1.5,g=new T.Group(),t=tabung(.03,.04,h,'#aab4ae',{sisi:12});t.position.y=h/2;g.add(t);
  const p=kotak(.34,.025,.24,'#24457a',{roughness:.2});p.position.set(-.02,h+.1,0);p.rotation.z=.45;g.add(p);
  const k=new T.Group();k.position.set(.04,h-.14,0);g.add(k);
  const b=pelat(.16,.16,.34,.07,.02,'#f4f6f2');b.rotation.y=Math.PI/2;b.position.x=.14;k.add(b);
  const m=tabung(.055,.055,.03,'#1b2420',{sisi:20,b:{roughness:.15}});m.rotation.z=Math.PI/2;m.position.set(.32,0,0);k.add(m);
  const q=new T.Mesh(new T.SphereGeometry(.014,8,6),terang('#ff4a36'));q.position.set(.322,.055,.03);k.add(q);
  const c=new T.Mesh(new T.CylinderGeometry(.03,.42,1.2,24,1,true),sinar('#9ad2ff',.16));c.rotation.z=Math.PI/2;c.rotation.y=0;c.position.set(.92,0,0);k.add(c);
  k.rotation.order='YXZ';k.rotation.z=-.5;bayang(g);c.castShadow=false;
  g.userData={k,c,q};return g;
}
function sirene(s){
  const g=new T.Group(),a=tabung(.1,.12,.07,'#39453f',{sisi:22}),b=new T.Mesh(new T.SphereGeometry(.1,20,12,0,TAU,0,Math.PI/2),new T.MeshBasicMaterial({color:'#d2402a',transparent:true,opacity:.95}));
  a.position.y=.035;b.position.y=.07;b.scale.y=1.25;g.add(a,b);
  const h=new T.Mesh(new T.CylinderGeometry(.05,.13,.2,20,1,true),bahan({color:'#e9ece7',side:T.DoubleSide}));h.rotation.z=Math.PI/2;h.position.set(-.16,-.08,0);h.scale.setScalar(1);g.add(h);
  const c=new T.Mesh(new T.SphereGeometry(.3,18,12),sinar('#ff5a3c',.2));c.position.y=.12;g.add(c);
  g.scale.setScalar(s||1);g.userData.nyala=(v,w)=>{const k=v*(.5+.5*Math.sin(w*11));c.material.opacity=.34*k;c.scale.setScalar(.7+.7*k);b.material.color.setRGB(campur(.5,1,k),campur(.12,.3,k),campur(.1,.2,k));};
  return g;
}
function palang(n,s){
  const g=new T.Group();for(let i=0;i<n;i++){const b=kotak(s,.08,.05,i%2?'#ffffff':'#d2402a');b.position.x=s/2+i*s;g.add(b);}
  const a=kotak(.2,.14,.1,'#39453f');a.position.x=-.12;g.add(a);return g;
}
function papan(w,h,f,tiang){
  const g=new T.Group(),t=tiang===undefined?.6:tiang,a=kotak(w+.06,h+.06,.04,'#39453f'),b=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:kanvas(512,Math.round(512*h/w),f)}));
  a.position.y=t+h/2;b.position.set(0,t+h/2,.022);g.add(a,b);
  for(const x of [-w*.38,w*.38]){const q=tabung(.025,.025,t+.1,'#7a5a3e',{sisi:8});q.position.set(x,t/2,-.01);g.add(q);}
  return bayang(g);
}
const gambarMata=(g,W,H)=>{
  g.fillStyle='#f4c531';g.fillRect(0,0,W,H);g.strokeStyle='#15211b';g.lineWidth=14;g.strokeRect(14,14,W-28,H-28);
  g.fillStyle='#15211b';g.beginPath();g.ellipse(W/2,H/2,W*.27,H*.25,0,0,TAU);g.fill();g.fillStyle='#f4c531';g.beginPath();g.arc(W/2,H/2,H*.15,0,TAU);g.fill();g.fillStyle='#15211b';g.beginPath();g.arc(W/2,H/2,H*.075,0,TAU);g.fill();
};
function gudukan(isi){alas(isi,3,2.2,{dasar:-.2});}
const kecil=(P,b,o)=>Object.assign(P,{bebas:true,sudut:.35,lambat:1.4,bidik:(k,q)=>bidik(k,q,Object.assign({lebar:q<1.1?2.5:3.1,tinggi:2.3,y:.72,tunduk:.28,dalam:.9},b))},o);

function gerbang(){
  const W=10.4,D=5.4,P=pentas(W,D,2048,true),isi=P.isi;
  alas(isi,W,D);datar(isi,W,.9,0,2.1,'#b3946a',.01);datar(isi,1.15,4.2,0,-.5,'#b3946a',.011);
  for(const s of [-1,1]){datar(isi,4.3,.34,s*2.95,1.32,'#6e5a3c',.012);datar(isi,4.3,.2,s*2.95,1.32,'#3f7ea6',.02);}
  const letak=[];for(let j=0;j<4;j++)for(let i=0;i<11;i++){const x=-4.75+i*.95+(j&1)*.4,z=-2.3+j*.82;if(Math.abs(x)<1.05||x>5||Math.abs(x+2.1)<.75&&z>-.3||Math.abs(x-2.5)<.95&&z>-.3)continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.95);
  const gz=1.15;for(const [x,h] of [[-.72,.62],[.72,.5]]){const t=tabung(.055,.055,h,'#e9ece7',{sisi:12});t.position.set(x,h/2,gz);isi.add(t);bayang(t);}
  const pl=palang(7,.2);pl.position.set(-.68,.54,gz);isi.add(pl);
  const l=lampuSurya();l.position.set(1.05,0,.75);l.rotation.y=-Math.PI/2-.55;isi.add(l);
  const c=kameraKebun(1.45);c.position.set(-1.2,0,.55);isi.add(c);
  const s=sirene(1.25);s.position.set(-.72,.62,gz);isi.add(s);
  const p=papan(.78,.5,gambarMata,.42);p.position.set(-2.1,0,.95);isi.add(p);
  tandan(isi,tumpukan(2.45,0,.25,1.15,.75,.12,2,3));
  const o=orang('#39424c','#20282d');o.scale.setScalar(1.2);isi.add(o);lepas(o);
  const tn=tanda(isi,[['Lampu sensor','Sensor light',1.9,2.25,.75],['Kamera','Camera',-1.35,2.05,.5],['Sirene','Siren',-.72,1.25,gz],['Portal','Gate',.5,.95,gz+.2],['Papan','Sign',-2.9,1.3,.95],['TPH','TPH',2.6,.95,.3]],.62,.5);
  let nyala=0,bk=0;
  return Object.assign(P,{ayun:.2,sudut:-.06,bidik:(k,q)=>bidik(k,q,{lebar:q<2?8.6:11,tinggi:4.9,y:.75,tunduk:.5,dalam:.6}),
    gerak(dt,w){
      const j=12,u=(w+1)%j;let x,a,lari=0;
      if(u<4.2){x=campur(-5.6,.15,u/4.2);a=0;lari=u*6.5;}else if(u<5.6){x=.15;a=u<4.6?(u-4.2)/.4*Math.PI/2:Math.PI/2;}else if(u<8.2){const q=(u-5.6)/2.6;x=campur(.15,-5.6,q);a=Math.PI;lari=u*12;}else{x=-5.6;a=0;}
      const v=halus(-5.6,-5,x);o.position.set(x,0,1.95);o.rotation.y=a;o.scale.setScalar(Math.max(.001,1.2*v));o.userData.jalan(lari);
      const mau=u>3.5&&u<7.4?1:0;nyala+=(mau-nyala)*Math.min(1,dt*9);bk+=((mau&&u>4.1?1:0)-bk)*Math.min(1,dt*8);
      l.userData.nyala(nyala);s.userData.nyala(bk,w);c.userData.k.rotation.y=-Math.atan2(1.4,batas(x,-3.2,1)+1.2)*1;c.userData.c.material.opacity=.1+.16*nyala;
      tn();
    }});
}
function bLampu(){
  const P=pentas(3,2.2,1024,true),isi=P.isi;gudukan(isi);const l=lampuSurya();l.position.set(-.3,0,0);isi.add(l);
  tanam(isi,[[-1.05,0,-.6],[1.05,0,-.7]],true,.9);
  return kecil(P,{tinggi:2.9,y:.88},{gerak(dt,w){l.userData.nyala(halus(0,.4,Math.sin(w*.9)));}});
}
function bKamera(){
  const P=pentas(3,2.2,1024),isi=P.isi;gudukan(isi);const c=kameraKebun(1.5);c.scale.setScalar(1.25);isi.add(c);
  tanam(isi,[[-1,0,-.6],[1,0,.6]],true,.8);
  return kecil(P,{tinggi:2.9,y:.85},{bebas:false,sudut:-.3,ayun:.35,gerak(dt,w){c.userData.k.rotation.y=Math.sin(w*.8)*.8;c.userData.q.visible=Math.sin(w*5)>0;}});
}
function bSirene(){
  const P=pentas(3,2.2,1024,true),isi=P.isi;gudukan(isi);
  const t=tabung(.05,.06,1.1,'#aab4ae',{sisi:12});t.position.y=.55;isi.add(t);bayang(t);
  const k=pelat(.56,.42,.16,.05,.02,'#f4f6f2');k.position.set(0,.78,.1);isi.add(k);
  const m=new T.Mesh(new T.SphereGeometry(.1,18,12),bahan({color:'#dfe5df',roughness:.3}));m.position.set(-.12,.78,.18);m.scale.z=.6;isi.add(m);
  const n=new T.Mesh(new T.SphereGeometry(.028,10,8),terang('#3bd16a'));n.position.set(.15,.88,.19);isi.add(n);
  const s=sirene(2.1);s.position.y=1.1;isi.add(s);
  const g=[0,1,2].map(i=>{const q=new T.Mesh(new T.CylinderGeometry(1,1,.012,40,1,true),sinar('#9ad2ff',.3));q.position.y=.1;isi.add(q);return q;});
  return kecil(P,{tinggi:2.5,y:.72},{gerak(dt,w){const v=halus(-.1,.2,Math.sin(w*.8));s.userData.nyala(v,w);n.material.color.set(v>.5?'#ff4a36':'#3bd16a');g.forEach((q,i)=>{const t=(w*.35+i/3)%1;q.scale.set(.15+t*1.05,1,.15+t*1.05);q.material.opacity=.5*(1-t);});}});
}
function bPortal(){
  const P=pentas(3,2.2,1024),isi=P.isi;gudukan(isi);datar(isi,1.5,2.2,0,0,'#cfae7c',.01);
  for(const [x,h] of [[-.9,.72],[.92,.5]]){const t=tabung(.07,.07,h,'#e9ece7',{sisi:14});t.position.set(x,h/2,0);isi.add(t);bayang(t);}
  const p=palang(8,.235);p.position.set(-.86,.58,0);isi.add(p);p.traverse(m=>{m.castShadow=true;});
  const g=pelat(.2,.17,.09,.04,.015,'#e0a92e');g.position.set(.92,.34,.1);isi.add(g);
  const r=new T.Mesh(new T.CylinderGeometry(.055,.055,.02,20,1,true),bahan({color:'#8b9791',metalness:.5,roughness:.3,side:T.DoubleSide}));r.rotation.x=Math.PI/2;r.position.set(.92,.44,.1);isi.add(r);
  tanam(isi,[[-1.15,0,-.75],[1.15,0,-.75]],true,.75);
  return kecil(P,{tinggi:2.5,y:.66,tunduk:.34},{bebas:false,sudut:-.2,ayun:.4,gerak(dt,w){p.rotation.z=halus(.1,.7,Math.sin(w*.6))*.75;}});
}
function bCat(){
  const P=pentas(3,2.2,1024),isi=P.isi;gudukan(isi);
  const L=[[-.55,.33,.1,.38,1],[.4,.3,.35,.35,2.4],[.15,.3,-.5,.34,4]];tandan(isi,L);
  for(const [x,y,z,s] of L){const t=tabung(s*.2,s*.24,s*.5,'#7f9a4a',{sisi:14}),c=tabung(s*.21,s*.21,s*.07,'#2f6fd0',{sisi:14});t.position.set(x,y+s*1.08,z);c.position.set(x,y+s*1.35,z);isi.add(t,c);bayang(t);}
  const k=tabung(.16,.16,.3,'#e9ece7',{sisi:24}),i=tabung(.145,.145,.02,'#2f6fd0',{sisi:24}),j=tabung(.163,.163,.12,'#2f6fd0',{sisi:24});k.position.set(1,.15,-.35);i.position.set(1,.301,-.35);j.position.set(1,.14,-.35);isi.add(k,i,j);bayang(k);
  return kecil(P,{tinggi:1.8,y:.4,tunduk:.42});
}
function bPapan(){
  const P=pentas(3,2.2,1024),isi=P.isi;gudukan(isi);
  const p=papan(1.25,.82,gambarMata,.55);isi.add(p);
  tanam(isi,[[-1.1,0,-.65],[1.1,0,-.65]],true,.85);
  return Object.assign(kecil(P,{tinggi:2.1,y:.72}),{bebas:false,sudut:-.15,ayun:.45});
}

const DARAT=[386,1,0,190,4,0,189,9,0,183,11,0,182,10,0,183,10,0,118,1,24,64,8,0,0,1,1,41,1,9,31,9,23,102,7,0,0,3,1,38,2,9,30,9,23,37,1,24,67,4,0,0,5,1,38,1,9,30,9,23,32,1,24,73,4,0,0,6,1,67,9,23,107,3,0,0,7,1,27,1,9,38,8,23,108,3,0,0,8,1,64,10,23,100,2,0,6,2,0,0,9,1,62,11,23,32,1,24,69,1,0,5,2,0,0,10,1,61,7,23,0,4,22,0,1,23,43,2,31,63,2,0,0,8,1,0,1,3,1,2,3,57,6,23,0,8,22,42,2,31,65,9,1,0,6,3,54,6,23,0,7,22,41,1,31,70,7,1,0,6,3,31,2,19,20,7,23,0,7,22,40,2,31,70,7,1,0,8,3,28,3,19,11,3,19,6,6,23,0,10,22,26,2,24,10,2,31,1,2,31,60,3,1,4,5,1,0,11,3,27,4,19,9,8,19,0,3,22,0,4,23,0,12,22,9,2,25,13,3,24,9,6,31,61,3,1,4,5,1,0,12,3,3,4,9,17,6,19,3,12,19,0,21,22,7,6,25,0,2,28,7,3,24,11,1,31,1,3,31,62,2,1,4,3,1,0,2,2,0,12,3,1,1,9,2,1,9,1,1,9,17,21,19,0,17,22,2,1,22,6,5,25,0,8,28,0,6,24,11,4,31,70,4,1,0,1,2,0,14,3,22,20,19,0,3,20,0,1,22,0,2,20,0,11,22,9,6,25,0,9,28,0,5,24,12,5,31,69,5,2,0,14,3,22,18,19,0,7,20,0,11,22,9,2,25,12,1,28,0,2,24,15,2,31,2,1,31,66,1,1,3,6,2,0,12,3,3,1,9,18,18,19,0,6,20,0,11,22,10,1,25,32,1,31,68,1,1,5,4,2,0,12,3,4,2,9,17,18,19,0,8,20,0,9,22,9,2,25,31,2,31,9,5,37,54,1,1,6,5,2,0,11,3,2,1,9,19,17,19,0,9,20,0,10,22,8,2,25,7,1,25,21,4,31,10,2,37,5,3,37,56,5,2,0,9,3,3,1,9,20,14,19,0,11,20,0,10,22,8,2,25,11,3,25,16,2,31,1,1,31,15,6,37,9,1,32,44,6,2,0,5,3,0,3,4,24,10,19,0,16,20,0,8,22,9,3,25,5,1,25,1,6,25,29,2,37,1,10,37,0,2,33,6,3,32,35,2,2,6,6,2,0,11,4,20,9,19,0,18,20,0,5,22,10,1,29,0,4,25,3,6,25,33,12,37,0,3,33,7,2,32,35,2,2,5,5,2,0,12,4,23,5,19,0,19,20,0,4,22,11,1,29,0,5,25,1,6,25,1,3,25,17,1,31,13,7,37,0,7,33,44,2,2,6,4,2,0,12,4,4,2,8,17,4,19,0,18,20,0,1,21,0,4,22,12,1,29,0,11,25,5,1,25,15,4,31,14,4,37,0,7,33,13,3,32,36,2,2,0,10,4,0,4,5,3,4,8,16,4,19,0,18,20,0,2,21,0,3,22,12,2,29,0,8,25,11,7,31,15,3,37,6,3,37,0,7,33,7,3,32,2,7,32,28,1,2,5,2,2,0,9,4,0,6,5,1,4,8,16,4,19,0,18,20,0,2,21,0,3,22,11,3,29,0,3,26,0,4,25,18,1,31,17,1,37,7,2,37,0,7,33,12,9,32,32,1,2,0,1,6,0,7,4,0,8,5,3,2,8,16,4,19,0,17,20,0,3,21,0,3,22,11,2,29,0,6,26,0,3,25,17,1,31,32,2,33,9,14,32,26,1,2,4,2,6,0,5,4,0,12,5,1,3,8,4,2,8,9,4,19,0,15,20,0,7,21,10,4,29,0,8,26,0,1,25,46,7,33,6,19,32,22,1,2,5,3,6,0,16,5,0,3,8,4,3,8,8,3,19,0,15,20,0,8,21,9,4,29,0,4,26,2,1,27,0,2,26,0,2,25,30,1,30,10,11,33,5,1,35,0,20,32,22,1,2,4,4,6,0,16,5,1,2,8,3,3,8,10,2,20,2,12,20,0,7,21,11,3,29,0,3,26,3,5,27,0,1,25,17,1,30,4,11,30,8,10,33,0,1,35,3,3,35,0,3,32,0,2,35,0,14,32,28,4,6,0,14,5,24,5,20,3,3,20,0,8,21,11,2,29,0,4,26,3,5,27,0,1,25,14,5,30,3,1,30,1,10,30,8,9,33,0,1,35,2,11,35,0,1,36,0,11,32,29,5,6,0,12,5,35,9,21,10,1,29,1,4,26,2,6,27,16,5,30,4,2,30,6,3,30,8,8,33,0,14,35,0,7,36,0,5,32,31,2,6,0,13,5,36,5,21,1,1,21,13,4,26,3,6,27,16,3,30,4,1,30,10,1,30,8,3,33,1,6,33,0,13,35,0,9,36,0,2,32,31,2,6,0,10,5,0,2,7,0,1,5,36,2,21,4,1,21,14,3,26,4,6,27,1,1,27,40,2,33,3,4,33,0,12,35,0,13,36,32,3,6,0,5,5,0,6,7,57,3,26,5,7,27,48,1,33,0,11,35,0,14,36,33,3,6,0,3,5,0,7,7,57,3,26,5,7,27,51,9,35,0,14,36,35,2,6,0,2,5,0,7,7,56,4,26,5,2,27,1,4,27,55,5,35,0,4,34,0,10,36,36,10,7,56,4,26,8,3,27,58,4,35,0,6,34,0,7,36,37,9,7,56,4,26,6,1,27,1,4,27,60,11,34,0,3,36,30,1,6,7,8,7,56,4,26,9,2,27,2,1,27,45,1,30,13,13,34,39,4,7,1,2,7,57,1,26,11,1,27,41,1,30,6,2,30,14,12,34,40,1,7,5,1,15,1,1,10,57,1,26,50,1,30,6,2,30,15,11,34,46,3,15,0,1,10,0,3,11,53,1,26,56,3,30,15,11,34,45,3,15,0,9,11,9,1,12,96,4,30,14,11,34,44,4,15,0,9,11,8,3,12,95,3,30,16,10,34,44,1,15,1,2,15,0,10,11,0,4,12,1,1,12,1,4,12,0,5,14,1,5,14,5,1,14,77,1,30,18,10,34,48,10,11,0,12,12,0,9,14,74,1,30,28,10,34,48,9,11,0,11,12,0,7,14,77,1,30,29,10,34,53,5,11,0,6,12,0,1,13,0,3,12,0,7,14,56,2,30,17,3,30,27,12,34,62,1,12,0,3,13,0,2,12,0,14,14,47,3,30,12,2,30,5,1,30,27,13,34,64,2,13,0,1,12,0,15,14,2,1,16,65,1,30,27,14,34,69,12,14,0,6,16,1,3,17,3,7,17,4,3,18,8,10,18,52,6,34,4,4,34,79,3,14,2,2,16,2,7,17,2,4,17,1,15,18,1,1,18,71,2,34,84,1,16,2,3,17,1,9,17,3,10,18,77,2,34,91,3,17,30,2,18,65,1,34,123,3,18,166,5,18,15,6,18,167,6,18,13,5,18,171,4,18,12,4,18,173,2,18,11,4,18,182,1,18,196,2,18];
const LAPOR={0:1,1:1,2:1,3:1,4:1,5:1,6:1,19:1,20:1,21:1,22:1,23:1,25:1};
const TITIK=[['Nagan Raya',.035,.1179],['Langkat',.0723,.141],['Labuhanbatu Selatan',.1132,.2543],['Rokan Hulu',.1199,.3008],['Dharmasraya',.1443,.4185],['Mukomuko',.1425,.5163],['Musi Rawas',.1774,.5429],['Musi Banyuasin',.1925,.4982],['Kotawaringin Timur',.3852,.4767],['Kotabaru',.4574,.536],['Paser',.4579,.4586],['Nunukan',.4713,.1274],['Morowali',.5866,.5202]];
function peta(){
  const W=14,H=W/2.6763,P=pentas(W,H,2048),isi=P.isi,L=.24/46.3*W,o=new T.Object3D(),warna=new T.Color();
  const laut=pelat(W+.5,H+.7,.16,.3,.04,'#9cc7d8');laut.rotation.x=-Math.PI/2;laut.position.y=-.09;laut.receiveShadow=true;isi.add(laut);
  const sel=[];let p=0;for(let i=0;i<DARAT.length;i+=3){p+=DARAT[i];for(let n=0;n<DARAT[i+1];n++)sel.push([p+n,DARAT[i+2]]);p+=DARAT[i+1];}
  const m=new T.InstancedMesh(new T.CylinderGeometry(L*.56,L*.58,1,6),bahan({color:'#ffffff',roughness:.7}),sel.length),r=acak(4);
  sel.forEach(([s,k],i)=>{const a=LAPOR[k],h=a?.3:.12;o.position.set(((s%192)+.5)*L-W/2,h/2,(Math.floor(s/192)+.5)*L-H/2);o.scale.set(1,h,1);o.updateMatrix();m.setMatrixAt(i,o.matrix);warna.set(a?'#d9703a':'#7fae66').multiplyScalar(.93+r()*.12);m.setColorAt(i,warna);});
  m.castShadow=m.receiveShadow=true;m.frustumCulled=false;isi.add(m);
  const pin=TITIK.map(([n,x,y])=>{const g=new T.Group(),a=new T.Mesh(new T.CylinderGeometry(.11,.008,.34,16),bahan({color:'#0e2117',roughness:.35})),b=new T.Mesh(new T.SphereGeometry(.12,18,14),bahan({color:'#0e2117',roughness:.3}));a.position.y=.17;b.position.y=.38;g.add(a,b);g.position.set(x*W-W/2,.3,y*H-H/2);isi.add(g);const t=kata(n,n);t.visible=false;isi.add(t);return {g,a,b,t,x:x*W-W/2,z:y*H-H/2};});
  return Object.assign(P,{ayun:.07,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:16.4,tinggi:6.3,y:.15,tunduk:.86,dalam:.5}),
    gerak(dt,w){const l=w/2.4,n=Math.floor(l)%pin.length,f=l%1,v=halus(0,.14,f)*halus(1,.88,f),q=this.q||1;
      pin.forEach((d,i)=>{const a=i===n?v:0;d.g.scale.setScalar(1+a*.75);d.a.material.color.setRGB(campur(.005,.95,a),campur(.015,.82,a),campur(.009,.12,a));d.b.material.color.copy(d.a.material.color);d.t.visible=a>.05;if(d.t.visible){const s=batas((hp?1.9:1.15)*a,.01,2),lb=d.t.children[0].scale.x*s/2;d.t.scale.setScalar(s);d.x<-3.5?d.t.position.set(d.x+lb+.55,.75,d.z-.1):d.t.position.set(d.x,1.15,d.z-.35);d.t.rotation.y=-isi.rotation.y;d.t.children[0].rotation.x=-.86;}});}});
}
function celah(){
  const W=10.6,D=5.8,P=pentas(W,D,2048,true),isi=P.isi;
  alas(isi,W,D);datar(isi,1.5,D,-4.1,0,'#6e5a3c',.008);const air=datar(isi,1.24,D,-4.1,0,'#3f7ea6',.016);air.material=bahan({color:'#3f7ea6',roughness:.2});
  datar(isi,W-1.55,.9,.77,2.25,'#8f948e',.01);for(let i=0;i<9;i++)datar(isi,.34,.05,-2.7+i*.95,2.25,'#f2f3ee',.016);
  datar(isi,1.5,1.2,.2,1.1,'#bfb6a0',.012);
  const letak=[];for(let j=0;j<5;j++)for(let i=0;i<9;i++){const x=-2.95+i*.93+(j&1)*.4,z=-2.45+j*.82;if(x>4.9||x>-.85&&x<1.3&&z>.2||x>3&&z>-.7&&z<.9)continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.95);
  tandan(isi,tumpukan(.2,.01,1.05,1.05,.75,.12,2,3));
  tandan(isi,tumpukan(3.75,0,.1,.6,.4,.11,1,5));const r=acak(5);for(let i=0;i<7;i++){const g=kotak(.95,.02,.13,i%2?'#7d6b3f':'#5f7a3c');g.position.set(3.75+(r()-.5)*.35,.24+i*.02,.1+(r()-.5)*.35);g.rotation.y=r()*3;isi.add(g);bayang(g);}
  datar(isi,.16,D-1.4,4.75,-.55,'#3f7ea6',.015);
  const pr=new T.Group(),k=new Rakit(),a=rona('#8a6a4a'),b=rona('#6b4f36'),t=[[-.16,-.62],[.16,-.62],[.2,.3],[0,.78],[-.2,.3]];
  for(let i=0;i<5;i++){const [x,z]=t[i],[u,v]=t[(i+1)%5];k.empat([x*.7,0,z*.9],[u*.7,0,v*.9],[u,.17,v],[x,.17,z],a);k.segi([0,.05,0],[x*.8,.05,z*.9],[u*.8,.05,v*.9],b);}
  pr.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));tandan(pr,[[0,.16,-.25,.12,1],[0,.16,.05,.12,3],[.02,.15,.3,.1,5]]);isi.add(pr);
  const o=orang('#39424c','#20282d');o.position.set(0,.02,-.48);o.rotation.y=-Math.PI/2;pr.add(o);
  const pk=truk('#59636b',true);pk.scale.setScalar(.95);isi.add(pk);lepas(pk,pr);
  const s=new T.Mesh(new T.CylinderGeometry(.06,.5,1.7,20,1,true),sinar('#fff0a8',.3));s.rotation.z=Math.PI/2;s.position.set(1.45,.24,0);pk.add(s);
  const tn=tanda(isi,[['Sungai','River',-4.1,.85,-1],['TPH','TPH',.2,.95,.9],['Jalan umum','Public road',2.6,.5,2.75],['Batas kebun','Farm edge',3.85,1,.1]],.64,.55,1.4);
  return Object.assign(P,{ayun:.22,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:11.8,tinggi:5.8,y:.15,tunduk:.55,dalam:.6}),
    gerak(dt,w){const u=(w*.07)%1,z=campur(-3.1,3.1,u),v=halus(0,.07,u)*halus(1,.93,u);pr.position.set(-4.1,.03+Math.sin(w*2)*.012,z);pr.scale.setScalar(Math.max(.001,v*1.15));
      const q=(w*.11+.3)%1;let x=q<.42?campur(-2.6,.2,halus(0,1,q/.42)):q<.6?.2:campur(.2,4.7,Math.pow((q-.6)/.4,1.6));const n=halus(0,.06,q)*halus(1,.95,q);pk.position.set(x,.02,2.2);pk.scale.setScalar(Math.max(.001,.95*n));pk.userData.muat.visible=q>.52;tn();}});
}

function egrek(p,pisau){
  const g=new T.Group(),t=tabung(.014,.018,p,'#c9cfca',{sisi:8,b:{metalness:.3}});t.position.y=p/2;g.add(t);
  if(pisau==='dodos'){const d=kotak(.1,.17,.014,'#eef1ee',{metalness:.5,roughness:.25});d.position.y=p+.07;g.add(d);}
  else{const k=new Rakit(),c=rona('#eef1ee');let a=null;for(let i=0;i<=8;i++){const u=i/8*2.3,x=Math.sin(u)*.2,y=p+.02+(1-Math.cos(u))*.16,l=.05*(1-i/9),b=[[x,y,0],[x-Math.cos(u)*l*.4,y+l,0]];if(a)k.empat(a[0],b[0],b[1],a[1],c);a=b;}g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,metalness:.5,roughness:.3})));}
  return bayang(g);
}
function gerobak(){
  const g=new T.Group(),k=new Rakit(),c=rona('#2f7d55'),a=[[-.26,-.17],[.3,-.17],[.3,.17],[-.26,.17]];
  for(let i=0;i<4;i++){const [x,z]=a[i],[u,v]=a[(i+1)%4];k.empat([x*.7,.2,z*.75],[u*.7,.2,v*.75],[u,.38,v],[x,.38,z],c);}k.empat([-.18,.2,-.13],[.21,.2,-.13],[.21,.2,.13],[-.18,.2,.13],c);
  g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.4})));
  const r=tabung(.12,.12,.06,'#22292a',{sisi:20});r.rotation.x=Math.PI/2;r.position.set(.34,.12,0);g.add(r);
  for(const z of [-.13,.13]){const b=tabung(.014,.014,.95,'#66726b',{sisi:8});b.rotation.z=Math.PI/2-.14;b.position.set(-.1,.24,z);g.add(b);const s=tabung(.014,.014,.2,'#66726b',{sisi:8});s.position.set(-.16,.1,z);g.add(s);}
  bayang(g);const m=tandan(g,[[-.08,.42,-.05,.1,1],[.12,.42,.05,.1,2],[.02,.55,0,.09,4]]);g.userData={m,r};return g;
}
function panen(){
  const W=11,D=4.2,P=pentas(W,D+1.5,2048),isi=P.isi;
  alas(isi,W,D);datar(isi,W,.7,0,1.25,'#cfae7c',.01);datar(isi,1.7,1.3,4.35,.75,'#bfb6a0',.014);
  const s=2.1,xA=-3.9,xB=.3,zP=-.55;
  tanam(isi,[[xA,0,zP]],true,2.1,geoSawit(24,13,5,{tinggi:.4}));tandan(isi,buahPohon(xA,zP,.4,2.1,6).slice(0,5));
  tanam(isi,[[xB,0,zP]],true,s,geoSawit(21,12,7,{tinggi:1.12,tebal:.85,daun:.95}));tandan(isi,buahPohon(xB,zP,1.12,s,6).slice(1));
  tanam(isi,[[-1.85,0,-1.55],[2.5,0,-1.5],[4.7,0,-1.35]],true,1.5,geoSawit(20,10,4,{tinggi:.6}));
  const p1=orang('#d9531f','#f4c531',{helm:true}),p2=orang('#2f7d9c','#f4c531',{helm:true}),p3=orang('#8a5aa0','#e6cf94',{pegang:true});
  for(const p of [p1,p2,p3]){p.scale.setScalar(1.3);isi.add(p);}
  p1.position.set(xA+1.05,0,zP+.5);p1.rotation.y=Math.PI-.4;p2.position.set(xB+1.1,0,zP+.75);p2.rotation.y=Math.PI-.5;
  const d=egrek(.95,'dodos'),e=egrek(2.15,'egrek');isi.add(d,e);
  const gr=gerobak();gr.scale.setScalar(1.25);isi.add(gr);lepas(p3,gr);
  tandan(isi,tumpukan(4.35,.02,.7,1.15,.75,.13,2,4));tandan(isi,[[xA+.55,.13,.35,.14,1],[xB-.75,.14,.25,.15,2],[xB+.25,.13,.6,.14,4]]);
  const jt=tandan(isi,[[0,0,0,.14,1],[0,0,0,.15,2]]),o=new T.Object3D();jt.castShadow=false;
  const tn=tanda(isi,[['Dodos','Chisel',xA+1.5,1.85,zP+.5],['Egrek','Sickle',xB+1.75,2.35,zP+.7],['TPH','TPH',4.35,1,.7]],.6,.2,1.6);
  const batang=(g,p,ay)=>{g.position.copy(p);g.rotation.set(0,0,0);g.rotation.order='YXZ';g.rotation.y=ay[1];g.rotation.z=ay[0];};
  return Object.assign(P,{ayun:.16,sudut:-.04,bidik:(k,q)=>bidik(k,q,{lebar:q<2?9.9:11.6,tinggi:4.5,y:1.55,tunduk:.2,dalam:1}),
    gerak(dt,w){
      const a=Math.abs(Math.sin(w*2.1))*.14,b=Math.sin(w*2.6)*.05;
      batang(d,new T.Vector3(xA+.92-a*.8,.42+a*.45,zP+.47),[.95,.42]);batang(e,new T.Vector3(xB+.98,.5-b,zP+.7),[.3,.62]);
      for(const [p,v] of [[p1,1.15],[p2,1.75]])p.userData.lengan.forEach((l,i)=>{l.rotation.z=v+i*.25+(p===p1?a*1.4:b*2);});
      [[xA+.2,.92,zP+.38,.14,0],[xB+.16,2.28,zP+.4,.15,.5]].forEach(([x,y,z,s,f],i)=>{const t=(w*.2+f)%1,j=halus(.45,.62,t),q=j*j,v=halus(0,.12,t)*halus(1,.93,t);o.position.set(x+j*.22,campur(y,s*.9,q)+Math.abs(Math.sin(halus(.62,.78,t)*Math.PI))*.1,z+j*.28);o.rotation.set(j*2,i,j*3);o.scale.setScalar(Math.max(.0001,s*v));o.updateMatrix();jt.setMatrixAt(i,o.matrix);});jt.instanceMatrix.needsUpdate=true;
      const j=13,u=w%j,pergi=u<5,tahan=u>=5&&u<6.5,pulang=u>=6.5&&u<11.5,x=pergi?campur(-2.3,3.1,u/5):tahan?3.1:pulang?campur(3.1,-2.3,(u-6.5)/5):-2.3,put=u<5?0:u<6.5?halus(5.6,6.5,u)*Math.PI:u<11.5?Math.PI:Math.PI+halus(11.6,12.8,u)*Math.PI;
      gr.position.set(x,0,1.25);gr.rotation.y=put;gr.userData.m.visible=u<5.4||u>12.9;gr.userData.r.rotation.y=-x/.15;
      p3.position.set(x-Math.cos(put)*.82,0,1.25+Math.sin(put)*.82);p3.rotation.y=put;p3.userData.jalan(pergi||pulang?w*7:0);p3.userData.lengan.forEach(l=>{l.rotation.z=.75;});
      tn();
    }});
}
const nilai=id=>{const e=document.getElementById(id),v=e?parseFloat(e.value.replace(/\./g,'').replace(',','.')):0;return isFinite(v)&&v>0?v:0;};
function muatan(){
  const W=6.4,D=3.4,P=pentas(W,D,1024),isi=P.isi;alas(isi,W,D);datar(isi,3.9,2.2,-.55,.1,'#bfb6a0',.012);
  tanam(isi,[[-2.75,0,-1.2],[2.75,0,-1.2]],true,1.25);
  const o=orang('#d9531f','#f4c531',{helm:true});o.scale.setScalar(1.35);o.position.set(2.05,0,.35);o.rotation.y=2.9;isi.add(o);
  const e=egrek(1.15,'dodos');e.position.set(2.32,0,.5);e.rotation.z=-.08;isi.add(e);
  const r=acak(7),N=150,pos=[],tg=[...tumpukan(-.55,.01,.1,3.4,1.8,.155,5,3)].slice(0,N);tg.forEach(l=>pos.push(l));
  const m=tandan(isi,pos),q=new T.Object3D(),ada=pos.map(()=>0);
  const tuju=()=>{const b=nilai('uBerat');return b?batas(Math.round(Math.sqrt(b/4000)*pos.length),1,pos.length):0;};
  return Object.assign(P,{ayun:.3,sudut:-.25,bidik:(k,a)=>bidik(k,a,{lebar:6.8,tinggi:2.9,y:.55,tunduk:.36,dalam:.8}),
    gerak(dt,w){const n=tuju();pos.forEach((l,i)=>{const mau=i<n?1:0;ada[i]+=(mau-ada[i])*Math.min(1,dt*(5+i%4));const v=ada[i];q.position.set(l[0],l[1]+(1-v)*.5,l[2]);q.rotation.set(l[5]||0,l[4]||0,l[6]||0);q.scale.setScalar(Math.max(.0001,l[3]*v));q.updateMatrix();m.setMatrixAt(i,q.matrix);});m.instanceMatrix.needsUpdate=true;P.matahari.shadow.needsUpdate=true;
      o.userData.lengan[0].rotation.z=.3+Math.sin(w*1.3)*.15;}});
}

function jembatan(isi,x,z,p){
  const g=new T.Group();g.position.set(x,0,z);isi.add(g);const d=kotak(p,.1,1,'#7e8a84');d.position.y=.05;d.receiveShadow=true;g.add(d);
  for(const q of [-.47,.47]){const s=kotak(p,.03,.05,'#e9b92f');s.position.set(0,.115,q);g.add(s);}
  const k=new Rakit(),c=rona('#9aa39c');for(const s of [-1,1])k.empat([s*(p/2+.3),.005,.5],[s*(p/2+.3),.005,-.5],[s*p/2,.1,-.5],[s*p/2,.1,.5],c);g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));return bayang(g);
}
function layarBerat(w,h){
  let g;const tek=kanvas(512,Math.round(512*h/w),c=>{g=c;}),H=Math.round(512*h/w),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tek}));let lama=null;
  m.userData.tulis=v=>{const t=Math.round(v).toLocaleString('id-ID')+' kg';if(t===lama)return;lama=t;g.fillStyle='#0b140f';g.fillRect(0,0,512,H);g.fillStyle='#ff8a4c';g.font='700 '+Math.round(H*.62)+'px "JetBrains Mono",monospace';g.textAlign='center';g.textBaseline='middle';const l=g.measureText(t).width;if(l>480)g.font='700 '+Math.floor(H*.62*480/l)+'px "JetBrains Mono",monospace';g.fillText(t,256,H*.53);tek.needsUpdate=true;};
  m.userData.tulis(0);return m;
}
function ramp(){
  const W=13.6,D=6.2,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);datar(isi,7.4,1.2,-3.1,-.35,'#cfae7c',.01);datar(isi,W,1.25,0,2.2,'#cfae7c',.01);
  const xs=-3.5,zl=-.35;jembatan(isi,xs,zl,2.3);
  const kt=rumah(1.5,.95,.95,'#e7ebe4','#2f7d55',.3);kt.position.set(xs-.25,0,-2.05);isi.add(kt);bayang(kt);for(const x of [-.38,.38]){const j=kotak(.42,.34,.02,'#4b6d7d',{roughness:.2});j.position.set(x,.52,.48);kt.add(j);}
  const ly=layarBerat(1.15,.34),pb=kotak(1.25,.44,.07,'#15211b');pb.position.set(xs+1.45,1.12,-1.35);ly.position.set(xs+1.45,1.12,-1.31);isi.add(pb,ly);for(const x of [1,1.9]){const t=tabung(.03,.03,.95,'#66726b',{sisi:8});t.position.set(xs+x,.47,-1.37);isi.add(t);}
  const hg=papan(1.05,.78,(g,w,h)=>{g.fillStyle='#fbfbf7';g.fillRect(0,0,w,h);g.fillStyle='#12853f';g.fillRect(0,0,w,h*.27);g.fillStyle='#fff';g.font='700 '+Math.round(h*.19)+'px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TBS  Rp/kg',w/2,h*.145);for(let i=0;i<3;i++){const y=h*(.42+i*.2);g.fillStyle='#c6cfc5';g.fillRect(w*.09,y-h*.03,w*.36,h*.06);g.fillStyle='#15211b';g.fillRect(w*.6,y-h*.045,w*.3,h*.09);}},.62);hg.position.set(-6,0,-1.6);hg.rotation.y=.25;isi.add(hg);
  const H=.95,x0=-.5,x1=1.3,x2=5.7,za=-1.6,zb=.75,k=new Rakit(),c=rona('#c9cbc2'),c2=rona('#a5a99f'),c3=rona('#b7bab1');
  k.empat([x0,.01,zl+.55],[x1,H,zl+.55],[x1,H,zl-.55],[x0,.01,zl-.55],c);k.segi([x0,0,zl+.55],[x1,0,zl+.55],[x1,H,zl+.55],c2);k.segi([x0,0,zl-.55],[x1,H,zl-.55],[x1,0,zl-.55],c2);
  k.empat([x1,H,zb],[x2,H,zb],[x2,H,za],[x1,H,za],c);k.empat([x1,0,zb],[x2,0,zb],[x2,H,zb],[x1,H,zb],c2);k.empat([x2,0,zb],[x2,0,za],[x2,H,za],[x2,H,zb],c3);k.empat([x1,0,za],[x1,0,zb],[x1,H,zb],[x1,H,za],c3);
  const ds=new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide}));ds.castShadow=ds.receiveShadow=true;isi.add(ds);
  for(const x of [2.7,4.2]){const b=kotak(.85,.035,.95,'#7e8a84',{metalness:.3});b.position.set(x,.78,1.1);b.rotation.x=.42;isi.add(b);bayang(b);}
  for(const x of [1.45,2,3.45,4.9,5.5]){const t=tabung(.025,.025,.42,'#e9b92f',{sisi:8});t.position.set(x,H+.21,zb-.04);isi.add(t);}
  tandan(isi,tumpukan(4.55,H,-.15,1.7,1.15,.15,3,6));tandan(isi,tumpukan(2.75,H,.35,.75,.45,.13,1,2));
  const bs=truk('#2f6fa8');bs.scale.setScalar(1.45);bs.position.set(3.55,.02,2.12);isi.add(bs);lepas(bs);
  const p1=orang('#d9531f','#f4c531',{helm:true}),p2=orang('#2f7d9c','#f4f6f2',{helm:true});p1.scale.setScalar(1.15);p2.scale.setScalar(1.15);p1.position.set(3.45,H,.2);p1.rotation.y=.35;p2.position.set(xs+.95,0,-1.1);p2.rotation.y=-Math.PI/2-.5;isi.add(p1,p2);
  tanam(isi,[[-6.4,0,-2.6],[-5.3,0,-2.7],[-2.6,0,-2.6],[-1.6,0,-2.4],[-.4,0,-2.5],[.6,0,-2.3],[6.35,0,-2.3]],false,1.05);
  const pk=truk('#d9531f',true);isi.add(pk);lepas(pk);
  const tn=tanda(isi,[['Harga','Price',-6,1.95,-1.6],['Timbangan','Scale',xs+1.5,1.75,-1.3],['Sortir','Sorting',3.2,2.15,.1],['Ramp','Ramp',5.1,2.05,-.5],['Ke pabrik','To the mill',1.55,.55,2.6]],.68,.36,1.45);
  let lama=0;
  return Object.assign(P,{ayun:.2,sudut:-.08,bidik:(k,q)=>bidik(k,q,{lebar:q<2?13:14.4,tinggi:5.2,y:.72,tunduk:.38,dalam:.8}),
    gerak(dt,w){
      const j=16,u=w%j;let x,v=1,isiB=1;
      if(u<3)x=campur(-7.2,xs,halus(0,3,u));else if(u<6)x=xs;else if(u<9.5)x=campur(xs,2.25,halus(6,9.5,u));else if(u<11.5)x=2.25;else x=campur(2.25,xs-.2,halus(11.5,15,u));
      if(u<.5)v=halus(0,.5,u);if(u>15)v=1-halus(15,15.8,u);if(u>10.6)isiB=0;
      const a=Math.atan2(H,x1-x0),dpn=x+.5,blk=x-.5,ty=q=>batas((q-x0)/(x1-x0),0,1)*H,y=(ty(dpn)+ty(blk))/2+(Math.abs(x-xs)<1.3?.1:.01),mir=Math.atan2(ty(dpn)-ty(blk),1);
      pk.position.set(x,y,zl);pk.rotation.z=Math.min(a,mir);pk.scale.setScalar(Math.max(.001,1.05*v));pk.userData.muat.visible=!!isiB;pk.userData.jalan(x-lama);lama=x;
      ly.userData.tulis(u>2.6&&u<6.2?1480*halus(2.6,4,u):0);p1.userData.lengan[0].rotation.z=.7+Math.sin(w*3)*.35;p2.userData.lengan[0].rotation.z=u>3&&u<6?1.7:.3;tn();
    }});
}
function bTera(){
  const P=pentas(3,2.2,1024),isi=P.isi;gudukan(isi);
  const d=pelat(1.3,.95,.09,.05,.02,'#7e8a84');d.rotation.x=-Math.PI/2;d.position.set(-.1,.12,.1);d.castShadow=true;isi.add(d);for(const x of [-.6,.4])for(const z of [-.25,.45]){const k=tabung(.05,.06,.08,'#22292a',{sisi:12});k.position.set(x,.04,z);isi.add(k);}
  const t=tabung(.035,.035,1.25,'#aab4ae',{sisi:12});t.position.set(-.1,.72,-.42);isi.add(t);bayang(t);
  const k=pelat(.72,.4,.14,.05,.02,'#f4f6f2');k.position.set(-.1,1.42,-.4);isi.add(k);const l=layarBerat(.6,.2);l.position.set(-.1,1.47,-.325);isi.add(l);
  const s=new T.Mesh(new T.PlaneGeometry(.16,.11),terang('#2f9e57'));s.position.set(.13,1.3,-.325);isi.add(s);const g=segel(-.42,1.24,-.33,'#d0a13a');isi.add(g);
  tandan(isi,tumpukan(-.1,.165,.1,1,.62,.15,2,3));
  return Object.assign(kecil(P,{tinggi:2.1,y:.78}),{bebas:false,sudut:-.25,ayun:.5,gerak(dt,w){l.userData.tulis(w<1?0:126);g.scale.setScalar(1+.25*Math.max(0,Math.sin(w*2.4)));}});
}

const {daftar,segar}=mulai({gerbang,'b-lampu':bLampu,'b-kamera':bKamera,'b-sirene':bSirene,'b-portal':bPortal,'b-cat':bCat,'b-papan':bPapan,peta,celah,panen,muatan,ramp,'b-tera':bTera});
const s=daftar.find(q=>q.el.dataset.adegan==='muatan');
if(s)document.getElementById('uBerat').addEventListener('input',()=>segar(s));
