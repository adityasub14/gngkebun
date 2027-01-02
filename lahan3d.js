import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,pelat,tabung,kotak,kanvas,HIJAU,LAPIS,alas,datar,bayang,lepas,sebar,truk,orang,rumah,inggris,kata,mulai} from './tiga-alat.js?v=1';

const papanKu=[];
const kulitWajah=['#2f7d9c','#c98a1f','#8a4fa0','#d9531f','#3f8f5a','#b23a5a'];
const hadapKamera=(P,daftar,miring)=>{const r=-P.isi.rotation.y;daftar.forEach(g=>{g.rotation.set(0,r,0);g.children[0].rotation.x=miring;});};
function label(isi,daftar){return daftar.map(([a,b,x,y,z,s])=>{const g=kata(a,b);g.position.set(x,y,z);g.scale.setScalar(s||1);isi.add(g);return g;});}
function patok(isi,x,z,t){
  const g=new T.Group(),a=kotak(.11,t||.34,.11,'#eceee9',{roughness:.7}),b=kotak(.116,.11,.116,'#d2402a');a.position.y=(t||.34)/2;b.position.y=(t||.34)-.05;g.add(a,b);g.position.set(x,0,z);bayang(g);isi.add(g);return g;
}
function tali(isi,a,b,y,warna){
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=kotak(d,.022,.022,warna||'#f4c64a');m.position.set((a[0]+b[0])/2,y,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);isi.add(m);return m;
}
function teodolit(){
  const g=new T.Group();
  for(let i=0;i<3;i++){const a=i/3*TAU+.5,t=tabung(.016,.016,.62,'#e0a92e',{sisi:8});t.position.set(Math.cos(a)*.12,.29,Math.sin(a)*.12);t.rotation.set(Math.sin(a)*-.38,0,Math.cos(a)*.38);g.add(t);}
  const b=kotak(.14,.17,.11,'#f4b92a'),l=tabung(.035,.035,.17,'#20302a',{sisi:14});b.position.y=.68;l.rotation.z=Math.PI/2;l.position.y=.7;g.add(b,l);return bayang(g);
}
function rimbun(isi,letak,benih){
  const r=acak(benih||4),b=[],c=[];
  letak.forEach(([x,z,s])=>{b.push([x,.3*s,z,[1,s,1]]);for(let i=0;i<4;i++)c.push([x+(r()-.5)*.34*s,(.72+i*.16)*s,z+(r()-.5)*.34*s,(.34-.05*i)*s*(.9+r()*.25)]);});
  sebar(isi,new T.CylinderGeometry(.045,.07,.6,8),bahan({color:'#5d4631'}),b);
  const g=new T.SphereGeometry(1,9,7),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const q=1+Math.sin(p.getX(i)*7+p.getY(i)*5)*.05+Math.sin(p.getZ(i)*9)*.05;p.setXYZ(i,p.getX(i)*q,p.getY(i)*q*.85,p.getZ(i)*q);}
  g.computeVertexNormals();
  const m=sebar(isi,g,bahan({color:'#ffffff',roughness:.95}),c),w=rona('#fff');
  c.forEach((_,i)=>{const q=r();w.copy(rona('#1f5a2f')).lerp(rona('#4f8f45'),q);m.setColorAt(i,w);});
}
function duduk(o,x,y,z,arah,rapat){
  o.userData.kaki.forEach((k,i)=>{k.rotation.z=1.48;k.rotation.y=(i?-1:1)*(rapat||0);});
  o.position.set(x,y,z);o.rotation.y=arah;o.children.forEach(m=>{if(m.material&&m.material.transparent)m.visible=false;});return o;
}
function kursi(isi,x,z,arah){
  const g=new T.Group(),a=kotak(.22,.03,.24,'#8a5a34'),s=kotak(.03,.26,.24,'#8a5a34');a.position.y=.2;s.position.set(-.1,.34,0);g.add(a,s);
  for(const i of [-.08,.08])for(const j of [-.09,.09]){const k=kotak(.025,.2,.025,'#6b4427');k.position.set(i,.1,j);g.add(k);}
  g.position.set(x,0,z);g.rotation.y=arah;bayang(g);isi.add(g);return g;
}

function batasKebun(){
  const W=9.6,D=6.2,P=pentas(W,D,2048),isi=P.isi,A=[-4,-2.35],B=[.9,-2.35],C=[.9,2.2],E=[-4,2.2];
  alas(isi,W,D);
  datar(isi,4.9,4.55,-1.55,-.075,'#b9d79a',.006);datar(isi,.42,D,1.35,0,'#c9ab7c',.008);
  const kiri=[],kanan=[];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=-3.35+i*1.12+(j&1?.34:0),z=-1.85+j*1.08;if(z>.8||x>.35)continue;kiri.push([x,0,z]);}
  for(let j=0;j<5;j++)for(let i=0;i<2;i++)kanan.push([2.35+i*1.25+(j&1?.4:0),0,-2.4+j*1.12]);
  tanam(isi,kiri,true,.84);tanam(isi,kanan,false,.84);
  for(const p of [A,B,E,[-1.55,-2.35],[-1.55,2.2],[-4,0],[.9,-.1]])patok(isi,p[0],p[1]);
  const baru=patok(isi,C[0],C[1],.5);
  for(const [a,b] of [[A,B],[B,C],[C,E],[E,A]])tali(isi,a,b,.24);
  const pemilik=orang('#d9531f','#e6cf94',{pegang:true}),tetangga=orang('#2f7d9c','#d8b56c'),petugas=orang('#f1f3f1','#f4b92a',{helm:true});
  for(const o of [pemilik,tetangga,petugas]){o.scale.setScalar(1.35);isi.add(o);}
  pemilik.position.set(.42,0,2.2);tetangga.position.set(1.75,0,1.75);tetangga.rotation.y=Math.PI+.35;
  petugas.position.set(-.55,0,1.25);petugas.rotation.y=-.75;
  const alat=teodolit();alat.position.set(-.3,0,1.62);alat.rotation.y=-.75;alat.scale.setScalar(1.15);isi.add(alat);
  const palu=new T.Group(),gg=tabung(.014,.014,.3,'#8a5a34',{sisi:8}),kp=kotak(.1,.08,.16,'#3a4641',{metalness:.3});gg.rotation.z=Math.PI/2;gg.position.x=.15;kp.position.x=.3;palu.add(gg,kp);palu.position.y=-.235;palu.rotation.z=-Math.PI/2+1.5;pemilik.userData.lengan[0].add(palu);bayang(palu);lepas(pemilik,tetangga);
  const tanda=label(isi,[['Kebun Anda','Your farm',-1.9,1.75,-.6],['Kebun tetangga',"Neighbour's farm",2.95,1.95,-.6],['Patok','Post',-1.55,.78,2.3,.85]]);
  return Object.assign(P,{ayun:.26,sudut:-.2,bidik:(k,q)=>bidik(k,q,{lebar:10.4,tinggi:5.1,y:-.05,tunduk:.6,dalam:.6}),
    gerak(dt,w){
      const u=(w%8)/8,f=(w*1.25)%1,pukul=u<.7;
      pemilik.userData.lengan[0].rotation.z=pukul?(f<.7?campur(.9,2.5,halus(0,.7,f)):campur(2.5,.9,(f-.7)/.3)):.9;
      const turun=Math.floor(batas(u/.7,0,.999)*7)/7;baru.position.y=campur(.16,-.14,u>.97?0:turun);
      tetangga.userData.lengan[0].rotation.z=.9+Math.sin(w*1.6)*.25;petugas.userData.lengan[0].rotation.z=1.35;petugas.userData.lengan[1].rotation.z=1.2+Math.sin(w)*.08;
      hadapKamera(P,tanda,-.5);
    }});
}

function jenisPatok(){
  const W=10.2,D=1.9,s=2.15,P=pentas(W,D+2.4,1024),isi=P.isi,z=D/2;
  lahan(isi,{w:W,d:D,nx:90,nz:16,h:()=>0,dasar:-2.25,lapis:[[.08,'#5d8a3f','#4f7a35'],[.55,'#6e4b2c','#7a5433'],[1.3,'#96693f','#a3744a'],[99,'#b98a5c','#a97b50']],warna:(()=>{const r=acak(3);return()=>HIJAU[r()*3|0];})()});
  const pasang=(x,m)=>{m.forEach(([o,y,zz])=>{o.position.set(x,y,z+(zz||0));o.castShadow=true;isi.add(o);});};
  const X=[-4.05,-2.02,0,2.02,4.05],a=.2*s,b=.8*s,q=1.55;
  const ps=tabung(.025*s*q,.025*s*q,s,'#8b9791',{sisi:18,b:{metalness:.5,roughness:.35}}),pt=tabung(.029*s*q,.029*s*q,a,'#d2402a',{sisi:18});
  pasang(X[0],[[ps,a-s/2],[pt,a/2+.004]]);
  const pv=tabung(.027*s*q,.027*s*q,s,'#f2f4f1',{sisi:20}),pw=tabung(.03*s*q,.03*s*q,a,'#d2402a',{sisi:20}),pi=tabung(.019*s*q,.019*s*q,.02,'#9aa39c',{sisi:18});
  pasang(X[1],[[pv,a-s/2],[pw,a/2+.004],[pi,a+.012]]);
  const ky=kotak(.075*s*1.3,s,.075*s*1.3,'#7a4f2c',{roughness:.85}),kt=kotak(.08*s*1.3,a,.08*s*1.3,'#d2402a');
  pasang(X[2],[[ky,a-s/2],[kt,a/2+.004]]);
  const bt=[];for(let i=0;i<5;i++){const t=.4*s/5,m=kotak(.2*s*(i%2?1:.985),t*.9,.2*s,i%2?'#b5583a':'#c0643f',{roughness:.9});bt.push([m,.2*s-t*(i+.5)]);const n=kotak(.185*s,t*.14,.185*s,'#cfc8b8');bt.push([n,.2*s-t*(i+1)]);}
  const tp=kotak(.215*s,.035,.215*s,'#cfcabb');bt.push([tp,.2*s+.018]);pasang(X[3],bt);
  const be=kotak(.1*s*1.25,.5*s,.1*s*1.25,'#c9cdc6',{roughness:.85}),pk=tabung(.018,.018,.05,'#3a4641',{sisi:10});
  pasang(X[4],[[be,.1*s-.25*s],[pk,.1*s+.02]]);
  const ukur=(x,d,w)=>{const g=new T.Group(),l=kotak(.022,d,.022,'#fff6d8'),u=kotak(.16,.022,.022,'#fff6d8'),v=u.clone();l.position.y=-d/2;v.position.y=-d;g.add(l,u,v);g.position.set(x+w,0,z+.06);isi.add(g);};
  ukur(X[0],b,.36);ukur(X[1],b,.36);ukur(X[2],b,.4);ukur(X[3],.2*s,.48);ukur(X[4],.4*s,.4);
  tanam(isi,[[-3.05,0,-.45],[1,0,-.5],[3.1,0,-.42]],true,.75);
  const tanda=label(isi,[['Besi','Iron',X[0],.98,z,.9],['Paralon','PVC pipe',X[1],.98,z,.9],['Kayu','Wood',X[2],.98,z,.9],['Tugu bata','Brick',X[3],.98,z,.9],['Beton','Concrete',X[4],.98,z,.9],
    ['80 cm','80 cm',X[0]+.86,-.95,z+.1,.68],['80 cm','80 cm',X[1]+.86,-.95,z+.1,.68],['80 cm','80 cm',X[2]+.9,-.95,z+.1,.68],['20 cm','20 cm',X[3]+.25,-.95,z+.1,.68],['40 cm','40 cm',X[4]+.1,-1.3,z+.1,.68]]);
  return Object.assign(P,{ayun:.1,sudut:0,bidik:(k,r)=>bidik(k,r,{lebar:10.9,tinggi:3.9,y:-.5,tunduk:.16,dalam:1}),gerak(){hadapKamera(P,tanda,-.12);}});
}

function bendera(isi,x,z,t){
  const g=new T.Group(),p=tabung(.022,.028,t,'#e9ece7',{sisi:10});p.position.y=t/2;g.add(p);const m=[];
  for(let i=0;i<12;i++)for(let j=0;j<2;j++){const k=kotak(.052,.17,.012,j?'#f7f7f4':'#cf2b24',{roughness:.8});k.position.set(.05+i*.05,t-.1-j*.17,0);g.add(k);m.push([k,i]);}
  g.position.set(x,0,z);p.castShadow=true;isi.add(g);return w=>m.forEach(([k,i])=>{k.position.z=Math.sin(w*3.4-i*.55)*.012*i;k.rotation.y=-Math.cos(w*3.4-i*.55)*.13*Math.min(1,i/4);});
}
function papanNama(id,en,w,h,besar){
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({}));
  const tulis=()=>{if(m.material.map)m.material.map.dispose();m.material.map=kanvas(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle='#14532d';c.fillRect(0,0,W,H);c.fillStyle='#fff';let f=besar||H*.55;const t=inggris()?en:id;c.font='600 '+f+'px Barlow,sans-serif';const l=c.measureText(t).width;if(l>W*.9){f*=W*.9/l;c.font='600 '+f+'px Barlow,sans-serif';}c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,H/2+4);});m.material.needsUpdate=true;};
  tulis();papanKu.push(tulis);return m;
}
function kantor(){
  const W=10.4,D=6.2,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);datar(isi,W,.95,0,2.35,'#a9a79d',.01);datar(isi,1.1,1.6,-.2,1.2,'#d9cfb6',.012);datar(isi,5.4,1.25,-.2,.72,'#d9cfb6',.009);
  const g=new T.Group();g.position.set(-.2,0,-.75);isi.add(g);
  const lantai=kotak(4.3,.12,2.5,'#d5d1c3');lantai.position.set(0,.06,.15);g.add(lantai);
  const r=rumah(3.9,1.15,1.6,'#f3efe2','#b2472b',.72);r.position.set(0,.12,-.15);g.add(r);
  for(const x of [-1.75,-.62,.62,1.75]){const t=tabung(.055,.06,1.02,'#fbfaf4',{sisi:14});t.position.set(x,.63,1.16);g.add(t);}
  const k=new Rakit(),c=rona('#b2472b'),c2=rona('#8f3822');k.empat([-2.15,1.1,1.38],[2.15,1.1,1.38],[2.15,1.36,.55],[-2.15,1.36,.55],c);k.empat([-2.15,1.1,1.38],[-2.15,1.03,1.38],[2.15,1.03,1.38],[2.15,1.1,1.38],c2);g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.6})));
  const pintu=kotak(.52,.82,.03,'#6b4427');pintu.position.set(0,.53,.66);g.add(pintu);
  for(const x of [-1.35,-.75,.75,1.35]){const b=kotak(.42,.44,.03,'#fbfaf4'),j=kotak(.34,.36,.034,'#4b7f96',{roughness:.2});b.position.set(x,.72,.66);j.position.set(x,.72,.664);g.add(b,j);}
  bayang(g);
  const nama=papanNama('KANTOR DESA','VILLAGE OFFICE',1.9,.3);nama.position.set(0,1.48,1.02);g.add(nama);const alasN=kotak(1.98,.36,.04,'#fbfaf4');alasN.position.set(0,1.48,.995);g.add(alasN);
  const kibar=bendera(isi,2.95,1.25,2.35);
  const pg=new T.Group();for(const x of [-.45,.45]){const t=kotak(.05,.85,.05,'#7a5a3e');t.position.set(x,.42,0);pg.add(t);}const pn=kotak(1.05,.58,.05,'#7a5a3e');pn.position.y=.68;pg.add(pn);
  for(const [x,y,q,h,w] of [[-.3,.74,.24,.32,'#ffffff'],[.02,.7,.26,.36,'#fff3c4'],[.32,.76,.22,.28,'#dfeefb']]){const m=kotak(q,h,.01,w);m.position.set(x,y,.032);pg.add(m);}
  pg.position.set(-3.2,0,1.05);pg.rotation.y=.3;bayang(pg);isi.add(pg);
  tanam(isi,[[-4.4,0,-1.9],[-3.5,0,-2.35],[-4.5,0,-.5],[3.3,0,-2.2],[4.4,0,-1.5],[4.5,0,-.2],[2.9,0,-1.15]],true,1.25);
  const baca=orang('#8a4fa0','#e6cf94');baca.scale.setScalar(1.3);baca.position.set(-3.05,0,1.6);baca.rotation.y=Math.PI/2+.2;isi.add(baca);
  const kades=orang('#c9b27a','#2b2b2b',{helm:true});kades.scale.setScalar(1.3);kades.position.set(.55,.12,.3);kades.rotation.y=-Math.PI/2-.2;isi.add(kades);
  const warga=['#2f7d9c','#d9531f','#3f8f5a'].map((w,i)=>{const o=orang(w,i===1?'#d8b56c':'#e6cf94',{pegang:true});o.scale.setScalar(1.3);const m=kotak(.012,.13,.1,i%2?'#f4b92a':'#ffffff');m.position.set(.03,-.2,.0);o.userData.lengan[1].add(m);isi.add(o);return o;});
  lepas(...warga);
  return Object.assign(P,{ayun:.24,sudut:-.18,bidik:(k,q)=>bidik(k,q,{lebar:10.9,tinggi:4.5,y:.5,tunduk:.36,dalam:.7}),
    gerak(dt,w){
      kibar(w);baca.userData.lengan[0].rotation.z=1.2+Math.sin(w*1.2)*.3;kades.userData.lengan[0].rotation.z=1.1+Math.sin(w*2)*.3;
      warga.forEach((o,i)=>{
        const t=((w*.055+i/3)%1+1)%1,jl=[[5,2.35],[-.2,2.35],[-.2,.65]],pulang=t>.5,u=pulang?(1-t)*2:t*2;
        const p1=5.2,p2=1.7,tot=p1+p2,d=Math.min(1,u*1.12)*tot;let x,z,a;
        if(d<p1){x=campur(jl[0][0],jl[1][0],d/p1);z=2.35;a=Math.PI;}else{x=-.2;z=campur(2.35,.65,(d-p1)/p2);a=Math.PI/2;}
        o.position.set(x+(pulang?.28:0),0,z+(pulang?.16:0));o.rotation.y=a+(pulang?Math.PI:0);
        if(u*1.12<1)o.userData.jalan(w*6+i);else o.userData.jalan(0);o.userData.lengan[1].rotation.z=.7;
        o.scale.setScalar(1.3*halus(0,.02,t)*halus(1,.98,t)+.0001);
      });
    }});
}

function musyawarah(){
  const W=9,D=5.6,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);
  const l=kotak(5,.16,3.5,'#c9a878',{roughness:.8});l.position.set(0,.08,0);l.receiveShadow=true;l.castShadow=true;isi.add(l);
  const tk=kotak(4.6,.012,3.1,'#a33f2e',{roughness:.95});tk.position.set(0,.168,0);tk.receiveShadow=true;isi.add(tk);const tk2=kotak(4.3,.014,2.8,'#d8b56c',{roughness:.95});tk2.position.set(0,.168,0);tk2.receiveShadow=true;isi.add(tk2);const tk3=kotak(4.1,.016,2.6,'#8f3526',{roughness:.95});tk3.position.set(0,.168,0);tk3.receiveShadow=true;isi.add(tk3);
  for(const x of [-2.3,0,2.3])for(const z of [-1.6,1.6]){if(!x&&z>0)continue;const t=kotak(.12,1.75,.12,'#6b4427');t.position.set(x,1.03,z);t.castShadow=true;isi.add(t);}
  const k=new Rakit(),c=rona('#b2472b'),c2=rona('#9a3c24'),y0=1.86,y1=2.75,a=2.75,b=2.05,e=1.25;
  k.empat([-a,y0,b],[a,y0,b],[e,y1,0],[-e,y1,0],c);k.empat([a,y0,-b],[-a,y0,-b],[-e,y1,0],[e,y1,0],c);k.segi([a,y0,b],[a,y0,-b],[e,y1,0],c2);k.segi([-a,y0,-b],[-a,y0,b],[-e,y1,0],c2);
  const at=new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.7}));isi.add(at);
  const r=[];const n=9;for(let i=0;i<n;i++){const s=.45+i/(n-1)*(TAU-.9),o=orang(kulitWajah[i%6],i%3?'#e6cf94':'#2b2b2b',{helm:i%3===0});o.scale.setScalar(1.3);const x=Math.cos(s+Math.PI/2)*1.72,z=Math.sin(s+Math.PI/2)*1.02;duduk(o,x,-.1,z,Math.atan2(z,-x),.45);isi.add(o);r.push(o);}
  const pp=new T.Group(),kk=kotak(1.05,.72,.04,'#7a5a3e'),mk=new T.Mesh(new T.PlaneGeometry(.95,.62),new T.MeshBasicMaterial({map:kanvas(380,248,(g,w,h)=>{g.fillStyle='#fbfaf4';g.fillRect(0,0,w,h);g.fillStyle='#cfe2c2';g.fillRect(24,26,130,90);g.fillRect(226,26,130,90);g.fillRect(24,150,130,74);g.fillRect(226,150,130,74);g.strokeStyle='#c98a4a';g.lineWidth=22;g.beginPath();g.moveTo(190,0);g.lineTo(190,h);g.moveTo(0,133);g.lineTo(w,133);g.stroke();g.strokeStyle='#c4481c';g.lineWidth=7;g.setLineDash([16,10]);g.beginPath();g.moveTo(190,h);g.lineTo(190,133);g.lineTo(w,133);g.stroke();})}));
  kk.position.y=.95;mk.position.set(0,.95,.024);pp.add(kk,mk);for(const x of [-.4,.4]){const t=kotak(.04,.9,.04,'#7a5a3e');t.position.set(x,.45,-.03);pp.add(t);}pp.position.set(.95,.17,-1.25);pp.rotation.y=-.15;isi.add(pp);bayang(pp);
  const ketua=orang('#c9b27a','#2b2b2b',{helm:true});ketua.scale.setScalar(1.35);ketua.position.set(.1,.17,-1.15);ketua.rotation.y=-.55;isi.add(ketua);
  tanam(isi,[[-3.9,0,-1.9],[-3.7,0,1.5],[3.9,0,-1.8],[3.9,0,.9],[-3.9,0,-.2]],true,1.15);
  return Object.assign(P,{ayun:.28,sudut:.1,bidik:(k2,q)=>bidik(k2,q,{lebar:9,tinggi:4.3,y:.85,tunduk:.2,dalam:.9}),
    gerak(dt,w){ketua.userData.lengan[0].rotation.z=1.7+Math.sin(w*1.5)*.35;ketua.userData.lengan[1].rotation.z=.5+Math.sin(w*1.9)*.25;
      r.forEach((o,i)=>{const t=((w*.16+i*.37)%1+1)%1,q=i%3===1?halus(0,.12,t)*halus(.55,.42,t):0;o.userData.lengan[0].rotation.z=.75+q*1.9;o.userData.lengan[1].rotation.z=.75;o.children[3].rotation.y=Math.sin(w*.8+i)*.25;});}});
}

function bidangTanah(){
  const W=9.8,D=5.8,P=pentas(W,D,2048),isi=P.isi;
  alas(isi,W,D);
  datar(isi,W,.5,0,.15,'#c9ab7c',.008);
  const petak=[],abu=rona('#c8c2ac'),hijau=rona('#8ccb6a'),r=acak(5);
  const X=[-3.35,-.95,1.45],Z=[-1.45,1.6];
  X.forEach((x,i)=>Z.forEach((z,j)=>{
    const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(2.1,.14,2.2),bahan({color:'#c8c2ac'}));b.receiveShadow=b.castShadow=true;g.add(b);g.position.set(x,.03,z);isi.add(g);
    for(const a of [-.97,.97])for(const c of [-1.02,1.02]){const p=patok(g,a,c,.24);p.position.y=.07;}
    const l=[];for(let u=0;u<3;u++)for(let v=0;v<3;v++){if(i===1&&j===1&&u>0&&v>0)continue;l.push([-.62+u*.62+(v&1?.14:0)-.07,.07,-.68+v*.68]);}
    tanam(g,l,false,.46);
    if(i===1&&j===1){const h=rumah(.72,.42,.56,'#f3efe2','#b2472b',.24);h.position.set(.36,.07,.34);g.add(bayang(h));}
    petak.push({g,m:b.material,n:petak.length});
  }));
  const urut=[1,3,5,4,2,0];
  const dok=new T.Group(),buku=pelat(1.7,2.25,.1,.08,.03,'#14613a'),isiB=new T.Mesh(new T.PlaneGeometry(1.56,2.1),new T.MeshBasicMaterial({}));
  const gambarB=()=>{if(isiB.material.map)isiB.material.map.dispose();isiB.material.map=kanvas(512,690,(g,w,h)=>{g.fillStyle='#f5f9ee';g.fillRect(0,0,w,h);g.strokeStyle='#14613a';g.lineWidth=10;g.strokeRect(20,20,w-40,h-40);g.fillStyle='#14613a';g.textAlign='center';g.font='600 58px Barlow,sans-serif';g.fillText(inggris()?'Certificate':'Sertifikat',w/2,112);
    g.fillStyle='#dcebcf';g.fillRect(70,160,w-140,250);g.beginPath();[[130,205],[350,190],[385,330],[220,372],[120,320]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fillStyle='#9fd07f';g.fill();g.strokeStyle='#c4481c';g.lineWidth=7;g.stroke();
    g.fillStyle='#b9c6b5';for(let i=0;i<5;i++)g.fillRect(70,450+i*36,(w-140)*[1,.86,.95,.7,.45][i],14);});isiB.material.needsUpdate=true;};
  gambarB();papanKu.push(gambarB);isiB.position.z=.056;dok.add(buku,isiB);dok.position.set(3.95,1.45,-.1);dok.rotation.y=-.3;bayang(buku);isi.add(dok);
  const pet=orang('#f1f3f1','#f4b92a',{helm:true});pet.scale.setScalar(1.25);isi.add(pet);const al=teodolit();al.scale.setScalar(1.1);isi.add(al);lepas(pet,al);
  return Object.assign(P,{ayun:.2,sudut:-.14,bidik:(k,q)=>bidik(k,q,{lebar:10.9,tinggi:5.1,y:.3,tunduk:.56,dalam:.6}),
    gerak(dt,w){
      const u=(w*.42)%8;
      petak.forEach(p=>{const i=urut.indexOf(p.n),t=batas(u-i,0,1),h=halus(0,.35,t)*halus(1,.55,t),s=halus(.1,.6,batas(u-i,0,1))*(1-halus(7.4,7.95,u));p.g.position.y=.03+h*.3;p.m.color.copy(abu).lerp(hijau,s);});
      const i=Math.min(5,Math.floor(u)),p=petak[urut[i]].g.position,x=p.x+(u>6?0:0);
      pet.position.x+=(x-.2-pet.position.x)*Math.min(1,dt*3);pet.position.z=.15;al.position.set(pet.position.x+.42,0,.17);pet.userData.lengan[0].rotation.z=1.35;pet.userData.jalan(Math.abs(x-.2-pet.position.x)>.06?w*7:0);pet.userData.lengan[0].rotation.z=1.3;
      dok.position.y=1.42+Math.sin(w*1.1)*.07;dok.rotation.y=-.3+Math.sin(w*.7)*.16-P.isi.rotation.y*.5;
    }});
}

function kawasan(){
  const W=10.4,D=4.6,P=pentas(W,D,2048),isi=P.isi,tua=rona('#5f8f52'),t2=rona('#578549'),r=acak(4);
  alas(isi,W,D,{warna:x=>x>.35?(r()>.5?tua:t2):HIJAU[r()*3|0]});
  const s=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++)s.push([-4.55+i*1.12+(j&1?.4:0),0,-1.75+j*1.12]);tanam(isi,s,true,1.02);
  const h=[];for(let j=0;j<6;j++)for(let i=0;i<7;i++){const x=1.15+i*.62+(r()-.5)*.3,z=-1.95+j*.76+(r()-.5)*.3;if(x>4.95||x<1.5&&z>1)continue;h.push([x,z,.85+r()*.75]);}rimbun(isi,h,7);
  for(let i=0;i<5;i++)patok(isi,.35,-2.05+i*1.02,.36);tali(isi,[.35,-2.05],[.35,2.03],.27,'#d2402a');
  const o=orang('#d9531f','#e6cf94');o.scale.setScalar(1.3);o.position.set(-.25,0,1.7);o.rotation.y=.15;isi.add(o);
  const tablet=kotak(.02,.13,.18,'#20302a');tablet.position.set(.03,-.25,-.04);o.userData.lengan[0].add(tablet);
  const tanda=label(isi,[['Kebun','Farm',-2.7,1.75,0],['Kawasan hutan','Forest area',3.05,2.35,0]]);
  return Object.assign(P,{ayun:.24,sudut:.06,bidik:(k,q)=>bidik(k,q,{lebar:10.9,tinggi:4.9,y:.68,tunduk:.42,dalam:.5}),
    gerak(dt,w){o.userData.lengan[0].rotation.z=1.25+Math.sin(w*1.3)*.1;o.rotation.y=.15+Math.sin(w*.6)*.35;hadapKamera(P,tanda,-.38);}});
}

function jalanKebun(){
  const W=12,D=5.2,P=pentas(W,D,2048),isi=P.isi,zj=.75,r=acak(12);
  const l1=rona('#7d5a3a'),l2=rona('#8c6844'),b1=rona('#c3bfb1'),b2=rona('#b4b0a2');
  const h=(x,z)=>{const d=Math.abs(z-zj);if(d<.62&&x<-.35){const a=Math.exp(-Math.pow((Math.abs(z-zj)-.28)/.1,2))*.085;return -.02-a*(1+.35*Math.sin(x*3.1));}if(x>.1&&Math.abs(z-zj-.95)<.16)return -.16;return 0;};
  lahan(isi,{w:W,d:D,nx:200,nz:90,h,dasar:-.5,lapis:LAPIS,warna:(x,z)=>{const d=Math.abs(z-zj);if(d<.64)return x<-.1+Math.sin(z*9)*.08?(r()>.5?l1:l2):(r()>.5?b1:b2);if(x>.1&&Math.abs(z-zj-.95)<.2)return rona('#8a6a47');return HIJAU[r()*3|0];}});
  for(const [x,z,a,b] of [[-4.9,.5,.5,.16],[-3.7,1.02,.6,.15],[-2.2,.48,.42,.13],[-1.1,1.02,.45,.14]]){const m=new T.Mesh(new T.CylinderGeometry(1,1,.01,30),bahan({color:'#8f7f63',roughness:.12,metalness:.15}));m.scale.set(a,1,b);m.position.set(x,-.045,z);m.receiveShadow=true;isi.add(m);}
  const air=new T.Mesh(new T.BoxGeometry(5.8,.02,.24),bahan({color:'#5aa6d2',roughness:.2}));air.position.set(3.05,-.1,zj+.95);isi.add(air);
  const gg=new T.Group();for(const x of [0,.34]){const p=new T.Mesh(new T.CylinderGeometry(.15,.15,.16,24,1,true),bahan({color:'#b9beb6',side:T.DoubleSide}));p.rotation.x=Math.PI/2;p.position.set(x,-.02,0);gg.add(p);const q=new T.Mesh(new T.CylinderGeometry(.12,.12,.02,24),bahan({color:'#22302a'}));q.rotation.x=Math.PI/2;q.position.set(x,-.02,-.02);gg.add(q);}
  const kep=kotak(.95,.14,.2,'#c9cdc6');kep.position.set(.17,.15,0);gg.add(kep);gg.position.set(3.3,.02,zj+.72);bayang(gg);isi.add(gg);
  const sawit=[];for(let i=0;i<9;i++){sawit.push([-5.4+i*1.34,0,-.75-(i&1?.15:0)],[-4.8+i*1.34>5.6?5.5:-4.8+i*1.34,0,-1.95]);}
  tanam(isi,sawit,true,1);
  const macet=truk('#d9531f');macet.position.set(-3.3,-.06,zj);macet.rotation.set(.1,0,.07);isi.add(macet);
  const lancar=truk('#2f7d9c');isi.add(lancar);lepas(lancar);
  const dorong=['#3f8f5a','#c98a1f'].map((w,i)=>{const o=orang(w,'#e6cf94',{pegang:true});o.scale.setScalar(1.2);o.position.set(-4.42,-.04,zj-.2+i*.42);o.rotation.z=-.28;o.userData.lengan.forEach(k=>k.rotation.z=1.75);o.userData.kaki[0].rotation.z=-.35;o.userData.kaki[1].rotation.z=.15;isi.add(o);return o;});
  const kerja=['#8a4fa0','#d9531f'].map((w,i)=>{const o=orang(w,'#f4b92a',{helm:true,pegang:true});o.scale.setScalar(1.2);o.position.set(.35+i*.1,0,zj+(i?.5:-.82));o.rotation.y=i?2.2:-1.9;const s=new T.Group(),t=tabung(.013,.013,.5,'#8a5a34',{sisi:8}),q=kotak(.02,.13,.11,'#66726b',{metalness:.3});q.position.y=-.3;s.add(t,q);s.position.set(.02,-.28,0);o.userData.lengan[0].add(s);isi.add(o);return o;});
  const tim=[];for(let i=0;i<70;i++){const a=r()*TAU,q=Math.pow(r(),.6)*.42;tim.push([.15+Math.cos(a)*q,(.42-q)*.55*r(),zj-1.35+Math.sin(a)*q*.7,.05+r()*.04,r()*6]);}sebar(isi,new T.SphereGeometry(1,6,5),bahan({color:'#aaa598',roughness:.95}),tim);
  const tanda=label(isi,[['Jalan rusak','Damaged road',-3.4,1.65,zj],['Sudah dikeraskan','Gravel surface',2.6,1.65,zj-.4],['Gorong-gorong','Culvert',3.4,.12,zj+1.75,.8]]);
  return Object.assign(P,{ayun:.18,sudut:-.08,bidik:(k,q)=>bidik(k,q,{lebar:q<2.2?12.2:12.6,tinggi:4.5,y:.1,tunduk:.46,dalam:.6}),
    gerak(dt,w){
      macet.rotation.x=.1+Math.sin(w*9)*.008;macet.position.x=-3.3+Math.sin(w*1.7)*.05;macet.userData.jalan(dt*.9);dorong.forEach(o=>{o.position.x=-4.42+Math.sin(w*1.7)*.05;});
      const t=(w*.13)%1;lancar.position.set(campur(1.25,5,t),.005,zj);lancar.userData.jalan(dt*.49);const s=halus(0,.07,t)*halus(1,.93,t);lancar.scale.setScalar(Math.max(.001,s));
      kerja.forEach((o,i)=>{o.userData.lengan[0].rotation.z=.55+Math.sin(w*2.2+i*2)*.45;o.userData.lengan[1].rotation.z=.75+Math.sin(w*2.2+i*2)*.4;});
      hadapKamera(P,tanda,-.38);
    }});
}

function audiensi(){
  const W=7.6,D=4.6,P=pentas(W,D,2048),isi=P.isi;
  const lt=kotak(W,.2,D,'#d9cdb2',{roughness:.8});lt.position.y=-.1;lt.receiveShadow=true;isi.add(lt);
  const dd=kotak(W,2,.12,'#eef1ea',{roughness:.9});dd.position.set(0,1,-D/2+.06);dd.receiveShadow=true;isi.add(dd);const ls=kotak(W,.1,.14,'#b98a5c');ls.position.set(0,.05,-D/2+.07);isi.add(ls);
  const bingkai=kotak(2.5,1.25,.05,'#7a5a3e');bingkai.position.set(0,1.15,-D/2+.15);isi.add(bingkai);
  const peta=new T.Mesh(new T.PlaneGeometry(2.36,1.11),new T.MeshBasicMaterial({map:kanvas(600,282,(g,w,h)=>{g.fillStyle='#eaf2df';g.fillRect(0,0,w,h);g.fillStyle='#bcd8a4';for(const [x,y,a,b] of [[24,22,170,96],[226,22,150,96],[410,22,166,96],[24,160,170,100],[226,160,150,100],[410,160,166,100]])g.fillRect(x,y,a,b);g.strokeStyle='#c8a877';g.lineWidth=18;g.beginPath();g.moveTo(0,139);g.lineTo(w,139);g.moveTo(210,0);g.lineTo(210,h);g.moveTo(393,0);g.lineTo(393,h);g.stroke();g.strokeStyle='#c4481c';g.lineWidth=9;g.beginPath();g.moveTo(0,139);g.lineTo(393,139);g.lineTo(393,0);g.stroke();})}));peta.position.set(0,1.15,-D/2+.18);isi.add(peta);
  const meja=new T.Group(),m=kotak(1.05,.05,2.7,'#9a6a3c',{roughness:.4});m.position.y=.4;meja.add(m);for(const x of [-.44,.44])for(const z of [-1.25,1.25]){const k=kotak(.06,.4,.06,'#6b4427');k.position.set(x,.2,z);meja.add(k);}meja.position.set(0,0,.25);bayang(meja);m.receiveShadow=true;isi.add(meja);
  const warga=[],pejabat=[];
  [-.85,0,.85].forEach((z,i)=>{kursi(isi,-.98,z+.25,0);const o=orang(['#d9531f','#2f7d9c','#3f8f5a'][i],'#e6cf94',{pegang:true});o.scale.setScalar(1.35);duduk(o,-.96,-.1,z+.25,0);isi.add(o);warga.push(o);});
  [-.6,.5].forEach((z,i)=>{kursi(isi,.98,z+.25,Math.PI);const o=orang(i?'#c9b27a':'#f1f3f1','#2b2b2b',{helm:true,pegang:true});o.scale.setScalar(1.35);duduk(o,.96,-.1,z+.25,Math.PI);isi.add(o);pejabat.push(o);});
  for(const [x,z,w,a] of [[-.25,-.6,'#ffffff',.1],[-.28,1.1,'#fff3c4',-.15],[.27,.75,'#ffffff',.08],[.25,-.35,'#dfeefb',-.1]]){const k=kotak(.26,.012,.34,w);k.position.set(x,.433,z);k.rotation.y=a;k.castShadow=true;isi.add(k);}
  const map=kotak(.3,.035,.38,'#149945');map.castShadow=true;isi.add(map);
  for(const z of [-.05,1.35]){const g=tabung(.04,.035,.1,'#cfe6f2',{sisi:14,b:{roughness:.1}});g.position.set(.38,.475,z);isi.add(g);}
  for(const x of [-3.2,3.2]){const p=tabung(.17,.13,.28,'#b5583a',{sisi:18});p.position.set(x,.14,-1.7);p.castShadow=true;isi.add(p);}tanam(isi,[[-3.2,.24,-1.7],[3.2,.24,-1.7]],true,.9,geoSawit(12,9,4,{tinggi:.07,tebal:.6,daun:.72,tegak:.4}));
  return Object.assign(P,{ayun:.3,sudut:-.3,bidik:(k,q)=>bidik(k,q,{lebar:7.4,tinggi:3.2,y:.72,tunduk:.32,dalam:.9}),
    gerak(dt,w){
      const t=(w*.11)%1,u=halus(.1,.32,t)*halus(.96,.84,t);map.position.set(campur(-.28,.3,u),.447+Math.sin(u*Math.PI)*.1,.22);map.rotation.y=campur(.05,-.05,u);
      warga[1].userData.lengan[0].rotation.z=campur(1.15,1.5,halus(.02,.12,t)*halus(.45,.3,t));pejabat[0].userData.lengan[0].rotation.z=campur(.9,1.45,halus(.3,.4,t)*halus(.7,.55,t));
      [warga[0],warga[2],pejabat[1]].forEach((o,i)=>{o.userData.lengan[0].rotation.z=1+Math.sin(w*1.1+i*2)*.18;o.userData.lengan[1].rotation.z=.95;});
      warga[1].userData.lengan[1].rotation.z=pejabat[0].userData.lengan[1].rotation.z=.95;
      [...warga,...pejabat].forEach((o,i)=>{o.children[3].rotation.y=Math.sin(w*.7+i*1.7)*.35;});
    }});
}

if(document.fonts&&document.fonts.load)await document.fonts.load('600 60px Barlow').catch(()=>{});
mulai({batas:batasKebun,patok:jenisPatok,kantor,musyawarah,sertifikat:bidangTanah,kawasan,jalan:jalanKebun,audiensi});
new MutationObserver(()=>papanKu.forEach(f=>f())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
