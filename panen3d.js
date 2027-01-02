import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,tabung,kotak,kanvas,LAPIS,alas,datar,bulat,bayang,lepas,sebar,tandan,tumpukan,truk,orang,rumah,asap,pabrik,DEWASA,buahPohon,inggris,kata,papanKata,mulai} from './tiga-alat.js?v=1';
import {LANJUT} from './panen-lanjut3d.js?v=1';

const V=(x,y,z)=>new T.Vector3(x,y,z);
function papan(P,isi,tunduk,s){
  const g=isi.map(([a,b,x,y,z])=>{const k=kata(a,b);k.position.set(x,y,z);k.scale.setScalar(s||1);P.isi.add(k);return k;});
  const f=()=>{const r=-P.isi.rotation.y;g.forEach(k=>{k.rotation.y=r;k.children[0].rotation.x=-tunduk*.9;});};
  f.g=g;return f;
}
function tongkat(induk,a,b,jenis){
  const g=new T.Group(),arah=b.clone().sub(a),l=arah.length(),sudut=new T.Quaternion().setFromUnitVectors(V(0,1,0),arah.clone().normalize());
  const t=tabung(.014,.018,l,jenis==='egrek'?'#c9d0cb':'#a9793f',{sisi:8});t.position.y=l/2;g.add(t);
  if(jenis==='egrek'){
    const k=new Rakit(),c=rona('#e8edea'),d=rona('#aab4ae'),n=12,w=[];
    for(let i=0;i<=n;i++){const u=i/n*2.6,r=.17,q=.045*Math.sin(Math.PI*(.12+.8*(1-i/n)));w.push([[Math.cos(u)*r-r,Math.sin(u)*r],[Math.cos(u)*(r-q)-r,Math.sin(u)*(r-q)]]);}
    for(let i=0;i<n;i++){const [p,q]=w[i],[r,s]=w[i+1];k.empat([...p,0],[...q,0],[...s,0],[...r,0],c,d);}
    const m=new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.3,metalness:.4}));m.position.y=l;m.scale.setScalar(1.5);g.add(m);g.userData.mata=m;
  }else{
    const m=kotak(.12,.16,.016,'#dfe5e1',{roughness:.3,metalness:.4});m.position.y=l+.07;g.add(m);
  }
  g.quaternion.copy(sudut);g.position.copy(a);bayang(g);induk.add(g);
  g.userData.maju=u=>g.position.copy(a).addScaledVector(arah,u/l);
  return g;
}
function angkong(muat){
  const g=new T.Group(),b=kotak(.42,.14,.34,'#2f7d55');b.position.set(.02,.27,0);g.add(b);
  const r=tabung(.1,.1,.05,'#22292a',{sisi:18});r.rotation.x=Math.PI/2;r.position.set(.24,.1,0);g.add(r);
  for(const z of [.14,-.14]){const t=tabung(.013,.013,.62,'#66726b',{sisi:8});t.rotation.z=Math.PI/2-.12;t.position.set(-.28,.27,z);g.add(t);const k=tabung(.012,.012,.2,'#66726b',{sisi:8});k.position.set(-.16,.1,z);g.add(k);}
  bayang(g);g.userData.muat=tandan(g,[[-.08,.41,.07,.09,1],[.1,.41,-.07,.09,2],[-.06,.41,-.09,.085,3],[.1,.42,.09,.085,4],[.02,.53,0,.09,5]]);
  g.userData.muat.visible=muat!==false;g.userData.jalan=d=>{r.rotation.y-=d/.1;};return g;
}
function dorong(baju,topi){
  const g=new T.Group(),o=orang(baju,topi,{pegang:true}),a=angkong();a.position.x=.62;g.add(a,o);o.userData.lengan.forEach(l=>{l.rotation.z=.95;});
  g.userData={o,a,jalan(f,d){o.userData.kaki[0].rotation.z=Math.sin(f)*.5;o.userData.kaki[1].rotation.z=-Math.sin(f)*.5;a.userData.jalan(d);}};return g;
}
function perahu(p,warna,isiBuah){
  const g=new T.Group(),k=new Rakit(),c=rona(warna),d=rona('#8a5a34'),n=14,ruas=[];
  for(let i=0;i<=n;i++){const u=i/n*2-1,w=.3*Math.pow(1-Math.pow(Math.abs(u),3.2),.7)+.01,y=.05+.12*Math.pow(Math.abs(u),3);ruas.push([[u*p/2,y+.17,w],[u*p/2*.95,y-.02,w*.62],[u*p/2*.95,y-.02,-w*.62],[u*p/2,y+.17,-w]]);}
  for(let i=0;i<n;i++)for(let j=0;j<3;j++)k.empat(ruas[i][j],ruas[i][j+1],ruas[i+1][j+1],ruas[i+1][j],j===1?d:c);
  g.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.6})));
  for(const x of [-p*.3,p*.3]){const s=kotak(.1,.02,.52,'#b98a5c');s.position.set(x,.2,0);g.add(s);}
  bayang(g);if(isiBuah)tandan(g,tumpukan(0,.06,0,p*.48,.42,.095,3,7));
  return g;
}

const BENUA=[
[[-17,15],[-16,21],[-10,29],[-6,35.5],[10,37],[11,33.5],[20,31],[25,32],[32,31],[35,27],[37,21],[43,12],[51,12],[48,5],[41,-2],[39,-7],[40.5,-15],[35,-20],[35,-24],[32.5,-28],[27,-34],[18.5,-34.5],[15,-27],[12,-18],[13.5,-9],[9,-1],[9.5,4],[5,5.5],[-4,5],[-8,4.5],[-13,8.5]],
[[49,-12],[50.5,-16],[47,-25],[44,-25],[44,-17]],
[[-9,37],[-9,43],[-1.5,43.5],[-4.5,48.5],[2,51],[8,54],[9,60],[125,60],[125,40],[119,34],[122,30],[117,23],[108,21.5],[109,12],[105,8.5],[100.5,13.5],[99.5,9],[103.5,1.5],[100.5,5.5],[98,10],[98,16],[94,16],[91,22.5],[87,21.5],[80,15],[80,11],[77.5,8],[73,17],[72.5,21],[67,25],[57,25.5],[52,27.5],[48,30],[51,25],[55,26],[59.5,22.5],[55,17],[44,12.7],[39,21],[35,28],[35,36],[27,37],[22,37],[19,41],[14,45],[18,40],[16,38],[10,44],[3,43],[0,39],[-2,36.8],[-5.5,36]],
[[-5,50],[1,51.5],[-2,57],[-6,57],[-4,53]],
[[105.2,-6.3],[108,-6.1],[112,-6.5],[114.5,-7.6],[114.3,-8.9],[109,-8],[106,-7.6]],
[[95.3,5.6],[98.5,3.8],[103.5,0],[106,-3],[105.8,-5.6],[104,-5.5],[100,-1],[97,2.5]],
[[109,1.5],[113,3.2],[117,7],[119,5],[117.5,1],[116,-4],[111,-3]],
[[119.5,-5.5],[120,0],[124.8,1],[121,-1],[122.5,-4.5]]];
function kapal(){
  const S=.076,X=l=>(l-52)*S,Z=b=>-(b-9)*S,W=11.1,D=7.2,P=pentas(W,D,2048),isi=P.isi;
  const poli=BENUA.map(b=>{const p=b.map(([l,t])=>[X(l),Z(t)]);return {p,a:Math.min(...p.map(q=>q[0]))-.2,b:Math.max(...p.map(q=>q[0]))+.2,c:Math.min(...p.map(q=>q[1]))-.2,d:Math.max(...p.map(q=>q[1]))+.2};});
  const ingat=new Map(),jarak=(x,z)=>{
    const kn=Math.round(x*200)+','+Math.round(z*200);if(ingat.has(kn))return ingat.get(kn);
    let h=-.2;
    for(const q of poli){
      if(x<q.a||x>q.b||z<q.c||z>q.d)continue;
      let dalam=false,m=9;const n=q.p.length;
      for(let i=0,j=n-1;i<n;j=i++){const [x1,z1]=q.p[i],[x2,z2]=q.p[j];if((z1>z)!==(z2>z)&&x<(x2-x1)*(z-z1)/(z2-z1)+x1)dalam=!dalam;const dx=x2-x1,dz=z2-z1,t=batas(((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz),0,1);m=Math.min(m,Math.hypot(x-x1-t*dx,z-z1-t*dz));}
      h=Math.max(h,dalam?m:-m);
    }
    for(const [l,b] of [[57.5,-20.2],[55.5,-21.1]])h=Math.max(h,.1-Math.hypot(x-X(l),z-Z(b)));
    ingat.set(kn,h);return h;
  };
  const r=acak(4),pasir=rona('#dcc79a'),hijau=rona('#8fb56c'),gurun=rona('#d9bd84'),dasar=rona('#3f86b5');
  lahan(isi,{w:W,d:D,nx:230,nz:150,h:(x,z)=>campur(-.12,.11,halus(-.05,.07,jarak(x,z))),dasar:-.35,air:.0,lapis:[[.05,'#8fb56c','#7da35b'],[99,'#b98a5c','#a97b50']],
    warna:(x,z,y)=>{if(y<.0)return dasar;const b=9-z/S,l=52+x/S,g=halus(13,18,b)*halus(33,29,b)*halus(60,50,l),w=rona('#000').copy(pasir).lerp(hijau,halus(.03,.1,y)*(.85+r()*.15));return w.lerp(gurun,g*.9);}});
  const titik=(l,b)=>V(X(l),.03,Z(b));
  const pohon=[[10,5],[14,1],[20,-2],[2,7.5],[24,2],[106.8,-6.9]];tanam(isi,pohon.map(([l,b])=>[X(l),.1,Z(b)]),false,.55);
  const jalur=[[3.2,52.2],[-2,49.6],[-9,47],[-14,38],[-19,24],[-21,12],[-14,-4],[-2,-20],[12,-35.5],[24,-37],[44,-31],[66,-25],[88,-14],[103,-7.6],[104.6,-6.2]],jalur2=[[59,-19],[72,-16.5],[88,-11.5],[103,-7.4],[104.6,-6.2]];
  const ukur=j=>{const p=j.map(q=>titik(...q)),d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+p[i].distanceTo(p[i-1]));return {l:d[d.length-1],di(s){let i=1;while(i<d.length-1&&d[i]<s)i++;const t=batas((s-d[i-1])/(d[i]-d[i-1]),0,1),v=p[i-1].clone().lerp(p[i],t);v.arah=Math.atan2(-(p[i].z-p[i-1].z),p[i].x-p[i-1].x);return v;}};};
  const A=ukur(jalur),B=ukur(jalur2),bola=new T.SphereGeometry(1,8,6),putih=new T.MeshBasicMaterial({color:'#ffffff'});
  for(const q of [A,B]){const o=[];for(let s=.1;s<q.l-.05;s+=.17){const v=q.di(s);o.push([v.x,.035,v.z,.022]);}sebar(isi,bola,putih,o).castShadow=false;}
  for(const [l,b] of [[4.9,52.4],[106.8,-6.6],[57.5,-20.2]]){const t=tabung(.02,.02,.32,'#c4481c',{sisi:8}),k=new T.Mesh(new T.SphereGeometry(.065,14,10),bahan({color:'#d9531f',roughness:.35}));t.position.set(X(l),.24,Z(b));k.position.set(X(l),.42,Z(b));isi.add(t,k);}
  const buat=()=>{const g=new T.Group(),h=perahu(.72,'#6b4226');h.scale.set(1,1,.62);g.add(h);const ly=new Rakit(),c=rona('#fffdf4'),c2=rona('#e6dfc8');
    for(const [x,t,w] of [[-.17,.5,.25],[.1,.58,.29]]){const tg=tabung(.011,.014,t+.14,'#5a3a22',{sisi:6});tg.position.set(x,(t+.14)/2+.08,0);g.add(tg);
      for(const [y,q,u] of [[.2,w,.2],[.43,w*.72,.16]]){for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6,f=s=>x+.02+Math.sin(s*Math.PI)*.07;ly.empat([f(a),y+a*u,q/2],[f(a),y+a*u,-q/2],[f(b),y+b*u,-q/2*.92],[f(b),y+b*u,q/2*.92],c,c2);}}}
    g.add(new T.Mesh(ly.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.8})));return g;};
  const k1=buat(),k2=buat();isi.add(k1,k2);
  const tulis=papan(P,[['Amsterdam','Amsterdam',X(18),.75,Z(56)],['Afrika','Africa',X(21),.55,Z(8)],['Mauritius atau Bourbon','Mauritius or Bourbon',X(67),.5,Z(-32)],['Bogor','Bogor',X(112),.72,Z(-13)]],.85,.82);
  const layar=(k,q,w,f,lama)=>{const u=((w/lama+f)%1+1)%1,v=q.di(u*q.l),s=halus(0,.05,u)*halus(1,.95,u);k.position.set(v.x,.02+Math.sin(w*2+f*9)*.012,v.z);let d=v.arah-k.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));k.rotation.y+=d*.08;k.rotation.z=Math.sin(w*1.6+f*5)*.05;k.scale.setScalar(Math.max(.001,s*.95));};
  return Object.assign(P,{ayun:.07,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:11.6,tinggi:7,y:.0,tunduk:.9,dalam:.9}),gerak(dt,w){layar(k1,A,w,.2,26);layar(k2,B,w,.45,13);tulis();}});
}

function empat(){
  const W=8.6,D=4.4,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);
  datar(isi,W,.7,0,1.55,'#d9c9a0',.01);datar(isi,.7,2,-2.6,.4,'#d9c9a0',.011);
  const g=rumah(1.7,.85,1,'#fbf7ea','#a94624',.42);g.position.set(-2.6,0,-1.1);isi.add(g);
  for(let i=0;i<5;i++){const t=tabung(.045,.05,.8,'#ffffff',{sisi:12});t.position.set(-3.3+i*.35,.4,-.42);isi.add(t);}
  const tr=kotak(1.75,.07,.34,'#a94624');tr.position.set(-2.6,.84,-.45);isi.add(tr);for(const x of [-3.15,-2.05]){const j=kotak(.22,.3,.02,'#4b6d7d');j.position.set(x,.48,-.59);isi.add(j);}
  const pos=[[-.35,-.75],[.75,.35],[2.15,-.75],[3.2,.35]];
  for(const [x,z] of pos){const p=new T.Mesh(new T.CylinderGeometry(.36,.36,.02,32),bahan({color:'#a87c50'}));p.position.set(x,.008,z);p.receiveShadow=true;isi.add(p);}
  const L=pos.map(([x,z])=>[x,0,z]),kecil=tanam(isi,L,true,1.05,geoSawit(9,10,3,{tinggi:.05,tebal:.7,daun:.75,tegak:.5})),sedang=tanam(isi,L,true,1.45,geoSawit(20,12,5,{tinggi:.3})),besar=tanam(isi,L,true,1.55,geoSawit(24,12,6,{tinggi:1.05,tebal:.85}));
  const o=orang('#f4efe0','#e6cf94');o.scale.setScalar(1.15);o.position.set(1.55,0,1.05);o.rotation.y=2;isi.add(o);
  const tl=papan(P,[['1848','1848',-2.6,1.75,-.4]],.3,.95);
  return Object.assign(P,{ayun:.16,sudut:-.05,bidik:(k,q)=>bidik(k,q,{lebar:8.9,tinggi:3.7,y:.95,tunduk:.3,dalam:.9}),gerak(dt,w){
    const u=w%15/15,f=halus(0,.05,u)*halus(1,.96,u),a=u<.24,b=u>=.24&&u<.5,c=u>=.5;
    kecil.visible=a;sedang.visible=b;besar.visible=c;
    if(a)kecil.atur(f*campur(.55,1.1,u/.24));if(b)sedang.atur(campur(.55,1,(u-.24)/.26));if(c)besar.atur(f*campur(.7,1,batas((u-.5)/.3,0,1)));
    P.matahari.shadow.needsUpdate=true;o.userData.lengan[0].rotation.z=1.1+Math.sin(w*2)*.3;tl();}});
}

function rel(){
  const W=14,D=5.4,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);
  datar(isi,W,.72,0,1.25,'#b9a789',.01);
  const bl=[];for(let x=-6.9;x<7;x+=.28)bl.push([x,.025,1.25,1]);sebar(isi,new T.BoxGeometry(.09,.03,.56),bahan({color:'#6e4b2c'}),bl);
  for(const z of [1.07,1.43]){const r=kotak(W,.035,.03,'#8b9791',{metalness:.5,roughness:.3});r.position.set(0,.055,z);isi.add(r);}
  const kabut=pabrik(isi,4,-1.05,.82),letak=[];
  for(let j=0;j<4;j++)for(let i=0;i<9;i++){const x=-6.6+i*.95+(j&1)*.47,z=-2.35+j*.82;if(x>1.2)continue;letak.push([x,0,z]);}
  for(let i=0;i<7;i++)if(i<3||i>4)letak.push([-6.2+i*2,0,2.35]);
  tanam(isi,letak,false,.98,DEWASA());
  const ka=new T.Group(),kt=tabung(.17,.17,.62,'#1f4a35',{sisi:22}),kb=kotak(.34,.42,.42,'#1f4a35'),at=kotak(.44,.04,.5,'#a94624'),cr=tabung(.05,.035,.2,'#22292a',{sisi:12}),dd=kotak(1.02,.07,.34,'#22292a');
  kt.rotation.z=Math.PI/2;kt.position.set(.2,.36,0);kb.position.set(-.27,.43,0);at.position.set(-.27,.68,0);cr.position.set(.38,.6,0);dd.position.set(0,.17,0);ka.add(kt,kb,at,cr,dd);
  const rd=[];const roda=(g,x,r)=>{for(const z of [-.18,.18]){const c=tabung(r,r,.04,'#22292a',{sisi:16});c.rotation.x=Math.PI/2;c.position.set(x,r,z);g.add(c);rd.push([c,r]);}};
  for(const x of [-.3,.02,.34])roda(ka,x,.1);
  const lori=[];for(let i=0;i<4;i++){const g=new T.Group(),b=kotak(.66,.2,.44,'#8b5a33');b.position.y=.25;g.add(b);roda(g,-.2,.07);roda(g,.2,.07);g.position.x=-1-i*.78;ka.add(g);lori.push(g);}
  bayang(ka);lori.forEach((g,i)=>tandan(g,tumpukan(0,.3,0,.58,.38,.09,2,i+2)));ka.position.y=.07;isi.add(ka);lepas(ka);
  const uap=asap(ka,.38,.72,0,6,.5);
  const o=orang('#f4efe0','#e6cf94');o.position.set(1.7,0,.55);o.rotation.y=-2;isi.add(o);
  return Object.assign(P,{ayun:.13,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:14.2,tinggi:4.8,y:.6,tunduk:.36,dalam:1}),gerak(dt,w){
    const u=w*.055%1,x=campur(-8,11.4,u);ka.position.x=x;ka.position.z=1.25;
    lori.concat([ka]).forEach(g=>{const px=g===ka?x:x+g.position.x;if(g!==ka)g.visible=px>-6.8&&px<6.75;});
    [kt,kb,at,cr,dd].forEach(m=>{m.visible=x>-6.7&&x<6.5;});rd.forEach(([c,r])=>{c.rotation.y=-x/r;if(c.parent===ka)c.visible=x>-6.7&&x<6.5;});
    kabut(w);uap(w*2.2);ka.children.forEach(m=>{if(m.isMesh&&m.material.transparent)m.visible=x>-6.7&&x<6.5;});
    o.userData.lengan[0].rotation.z=2+Math.sin(w*3)*.3;}});
}

const BULAN=[['Jan','Jan',4.68],['Feb','Feb',4.11],['Mar','Mar',6.1],['Apr','Apr',7.5],['Mei','May',7.73],['Jun','Jun',8.41],['Jul','Jul',8.97],['Agu','Aug',8.87],['Sep','Sep',10.44],['Okt','Oct',11.38],['Nov','Nov',11.32],['Des','Dec',10.49]];
function setahun(){
  const W=13,D=2.7,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);
  const s=.17,data=[];
  BULAN.forEach(([a,b,n],i)=>{
    const x=-5.72+i*1.04,m=new T.Mesh(new T.PlaneGeometry(.98,.5),new T.MeshBasicMaterial({transparent:true,depthWrite:false}));
    const t=()=>{if(m.material.map)m.material.map.dispose();m.material.map=kanvas(196,100,c=>{c.fillStyle='#0e2117';c.font='600 78px Barlow,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(inggris()?b:a,98,54);});m.material.needsUpdate=true;};
    t();papanKata.push(t);m.rotation.x=-Math.PI/2;m.position.set(x,.03,.88);isi.add(m);
    datar(isi,.86,.86,x,-.05,i<3?'#d9c08a':'#c9b184',.01);
    const jum=Math.round(n*3.2),r=acak(i+3);
    for(let j=0;j<jum;j++){const l=Math.floor(j/4),q=j%4;data.push([x+(q%2?1:-1)*.155+(r()-.5)*.04,.16+l*.255,-.05+(q>1?1:-1)*.155+(r()-.5)*.04,s*(.95+r()*.12),r()*6,r()*.5,r()*.5,i,l]);}
  });
  const tb=tandan(isi,data),o=new T.Object3D();
  let sudah=0;
  return Object.assign(P,{ayun:.1,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:13,tinggi:3.9,y:1,tunduk:.36,dalam:.9}),gerak(dt,w){
    sudah+=dt;if(sudah<4.2){data.forEach((d,i)=>{const t=sudah-d[7]*.09-d[8]*.13,f=batas(t/.45,0,1);o.position.set(d[0],d[1]+(1-f*f)*1.6,d[2]);o.rotation.set(d[5],d[4],d[6]);o.scale.setScalar(t>0?d[3]:.0001);o.updateMatrix();tb.setMatrixAt(i,o.matrix);});tb.instanceMatrix.needsUpdate=true;P.matahari.shadow.needsUpdate=true;}
  }});
}
function buahMusim(ramai){
  const P=pentas(3.4,2.6,1024),isi=P.isi,s=1.9,t=.85,r=acak(4);
  lahan(isi,{w:3.4,d:2.6,nx:40,nz:30,h:()=>0,dasar:-.2,lapis:LAPIS,warna:(x,z)=>rona('#000').copy(rona('#a5c986')).lerp(rona('#b98f62'),halus(.95,.85,Math.hypot(x,z))*.9)});
  tanam(isi,[[0,0,0]],true,s,geoSawit(20,14,5,{tinggi:t,tebal:1.15,tegak:.42}));
  if(ramai){tandan(isi,buahPohon(0,0,t,s,9).concat(buahPohon(0,0,t-.07,s*.96,6)));tandan(isi,tumpukan(-1.05,0,.75,.75,.55,.13,3,3));}
  else{
    tandan(isi,buahPohon(0,0,t,s,8).filter((_,i)=>i===1));
    const b=buahPohon(0,0,t,s,7).filter((_,i)=>i!==1&&i%2===0).map(([x,y,z,,a])=>[x*1.2,y+.03,z*1.2,[.035,.13,.035],0,z>0?.5:-.5,x>0?-.5:.5]);sebar(isi,new T.SphereGeometry(1,10,8),bahan({color:'#d8c48c'}),b);
    tandan(isi,[[-1.05,.12,.75,.13,1]]);
  }
  return Object.assign(P,{bebas:true,sudut:.3,lambat:1.4,bidik:(k,q)=>bidik(k,q,{lebar:3.3,tinggi:2.75,y:1.15,tunduk:.1,dalam:.8})});
}

function jatuh(induk,a,lantai,s){
  const m=tandan(induk,[[0,0,0,s,1]]),o=new T.Object3D();m.castShadow=false;
  return (u)=>{const t=batas(u,0,1),h=a.y-lantai-s,q=t<.55?a.y-h*Math.pow(t/.55,2):lantai+s+Math.abs(Math.sin((t-.55)/.45*Math.PI*1.5))*.12*(1-(t-.55)/.45);o.position.set(a.x+t*a.dx,q,a.z+t*a.dz);o.rotation.set(t*2.2,0,t*1.6);o.scale.setScalar(u<0?.0001:s);o.updateMatrix();m.setMatrixAt(0,o.matrix);m.instanceMatrix.needsUpdate=true;};
}
function pemotong(isi,x,z,s,tinggi,jenis,arah,jarak,baju){
  const C=V(x,(tinggi-.03)*s,z),d=V(Math.cos(arah),0,Math.sin(arah)),k=V(x+d.x*jarak,0,z+d.z*jarak);
  const o=orang(baju,'#f2b632',{helm:true,pegang:true});o.scale.setScalar(1.12);o.position.copy(k);o.rotation.y=Math.atan2(d.z,-d.x);isi.add(o);o.userData.lengan.forEach((l,i)=>{l.rotation.z=jenis==='egrek'?(i?1.9:2.35):(i?1.15:1.7);});
  const ujung=C.clone().add(V(d.x*.2*s/2,.03,d.z*.2*s/2)),pangkal=V(k.x-d.x*.12,.4,k.z-d.z*.12),t=tongkat(isi,pangkal,ujung,jenis),f=jatuh(isi,Object.assign(ujung.clone(),{dx:-d.z*.55+d.x*.1,dz:d.x*.55+d.z*.1}),0,.066*s);
  tanam(isi,[[x,0,z]],true,s,geoSawit(20,13,5,{tinggi,tebal:tinggi>1?.85:1.25,tegak:tinggi>1?.25:.42}));
  const lain=buahPohon(x,z,tinggi,s,6);tandan(isi,lain);
  return w=>{const u=w%5.2;t.userData.maju(jenis==='egrek'?Math.sin(Math.min(u,1.5)*12.5)*.06*(u<1.5?1:0)-.03:Math.max(0,Math.sin(Math.min(u,1.5)*12.5))*.1*(u<1.5?1:0)-.1);f(u<1.5?-1:(u-1.5)/1);};
}
function alur(){
  const W=18,D=5.2,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);
  datar(isi,8.6,.55,-4.7,1.05,'#cfae7c',.01);datar(isi,9.4,1,4.3,1.35,'#cfae7c',.012);datar(isi,1.4,1.2,-.3,.45,'#bfa67a',.013);
  const a=pemotong(isi,-7.3,-.55,1.8,.58,'dodos',.55,1.15,'#d9531f'),b=pemotong(isi,-3.9,-.75,2,1,'egrek',.35,1.55,'#2f7d9c');
  tanam(isi,[[-5.6,0,-1.9],[-2,0,-1.95],[-8.3,0,-1.95]],true,1.5);
  const g=dorong('#7a4f9c','#f2b632');isi.add(g);lepas(g);
  tandan(isi,tumpukan(-.3,0,.3,1.1,.75,.14,3,3));const o=orang('#12853f','#f2b632',{helm:true});o.position.set(.55,0,.25);o.rotation.y=-2.4;isi.add(o);
  const kabut=pabrik(isi,6.2,-.95,.82),t=truk('#d9531f');t.scale.setScalar(.92);isi.add(t);lepas(t);
  const tl=papan(P,[['Dodos','Chisel',-7.2,2.15,-.3],['Egrek','Sickle',-3.9,3.2,-.3],['TPH','Collection point',-.3,1.35,.3],['Pabrik','Mill',5.9,2.4,-.2]],.34,1);
  let lx=null,gx=null;
  return Object.assign(P,{ayun:.11,sudut:-.04,bidik:(k,q)=>bidik(k,q,{lebar:18,tinggi:5.1,y:.95,tunduk:.34,dalam:.9}),gerak(dt,w){
    a(w);b(w+2.3);kabut(w);tl();
    let u=w%13,x,p=0;if(u<5.5){x=campur(-7.9,-1.5,u/5.5);}else if(u<7){x=-1.5;p=(u-5.5)/1.5;}else if(u<12){x=campur(-1.5,-7.9,(u-7)/5);p=1;}else{x=-7.9;p=1+(u-12);}
    g.position.set(x,.01,1.05);g.rotation.y=p<1?-halus(.5,1,p)*Math.PI:-Math.PI*(1+halus(0,1,p-1));g.userData.a.userData.muat.visible=u<5.8;if(gx!==null)g.userData.jalan(u>5.5&&u<7?0:w*7,x-gx);gx=x;
    u=w%14;let y=0,r=0,z=1.52;const v=u<3?0:u<7?halus(0,1,(u-3)/4):u<9?1:u<10?1:u<13?1-halus(0,1,(u-10)/3):0;x=campur(1,7.3,v);if(u>=9&&u<10){r=halus(0,1,u-9)*Math.PI;}else if(u>=10&&u<13)r=Math.PI;else if(u>=13)r=Math.PI*(1+halus(0,1,u-13));z=1.52-.3*(r>0&&r<=Math.PI?r/Math.PI:r>Math.PI?2-r/Math.PI:0);
    t.position.set(x,.02,z);t.rotation.y=r;t.userData.muat.visible=u>1.2&&u<8.2;if(lx!==null)t.userData.jalan(Math.abs(x-lx));lx=x;o.userData.lengan[0].rotation.z=u<3?1.5+Math.sin(w*6)*.5:.3;}});
}
function potong(jenis){
  const tg=jenis==='egrek',P=pentas(4.6,3,1024),isi=P.isi;alas(isi,4.6,3);
  const piring=new T.Mesh(new T.CylinderGeometry(.85,.85,.014,40),bahan({color:'#b98f62'}));piring.position.set(-.55,.005,-.2);piring.receiveShadow=true;isi.add(piring);
  const f=pemotong(isi,-.55,-.2,tg?1.9:1.9,tg?1.05:.62,jenis,.3,tg?1.7:1.3,tg?'#2f7d9c':'#d9531f');
  return Object.assign(P,{ayun:.3,sudut:.05,bidik:(k,q)=>bidik(k,q,{lebar:4.5,tinggi:tg?3.3:2.9,y:tg?1.2:1.05,tunduk:.22,dalam:.8}),gerak(dt,w){f(w);}});
}
function tangkai(){
  const P=pentas(4.2,2.4,1024),isi=P.isi;alas(isi,4.2,2.4);
  tandan(isi,[[-.95,.5,0,.5,1],[.95,.5,0,.5,2.2]]);
  const k=(x,h)=>{const t=tabung(.105,.13,h,'#b9a25a',{sisi:14});t.position.set(x,1.02+h/2,0);t.castShadow=true;isi.add(t);return t;};
  k(-.95,.05);for(const s of [1,-1]){const b=kotak(.12,.13,.2,'#cdb76c');b.position.set(-.95+s*.075,1.1,0);b.rotation.z=-s*.42;b.castShadow=true;isi.add(b);}
  k(.95,.62);const u=tabung(.1,.105,.02,'#e6d79a',{sisi:14});u.position.set(.95,1.65,0);isi.add(u);
  const tl=papan(P,[['Mepet','Trimmed',-.95,1.62,0],['Terlalu panjang','Too long',.95,2.06,0]],.25,.52);
  return Object.assign(P,{ayun:.4,sudut:-.05,bidik:(c,q)=>bidik(c,q,{lebar:4.2,tinggi:2.5,y:1,tunduk:.25,dalam:.6}),gerak(){tl();}});
}
function brondol(){
  const P=pentas(4,2.8,1024),isi=P.isi,r=acak(7);alas(isi,4,2.8);
  const p=new T.Mesh(new T.CylinderGeometry(1.05,1.05,.014,40),bahan({color:'#b98f62'}));p.position.set(-.45,.005,-.15);p.receiveShadow=true;isi.add(p);
  tanam(isi,[[-.45,0,-.15]],true,1.9,geoSawit(24,13,5,{tinggi:1.1,tebal:1}));
  const b=[];for(let i=0;i<46;i++){const a=r()*TAU,q=.28+Math.sqrt(r())*.7;b.push([-.45+Math.cos(a)*q,.035,-.15+Math.sin(a)*q,[.035,.045,.035],r()*6,r()*3]);}
  const geo=new T.SphereGeometry(1,9,7),mat=bahan({color:'#d4541e',roughness:.4});sebar(isi,geo,mat,b);
  const kr=new T.Mesh(new T.CylinderGeometry(.24,.28,.5,20),bahan({color:'#e6dcc0'}));kr.position.set(1.25,.25,.1);kr.castShadow=true;isi.add(kr);
  const atas=[];for(let i=0;i<40;i++){const a=r()*TAU,q=Math.sqrt(r())*.21;atas.push([1.25+Math.cos(a)*q,.5+r()*.05,.1+Math.sin(a)*q,[.04,.05,.04],r()*6]);}sebar(isi,geo,mat,atas);
  const o=orang('#12853f','#e6cf94');o.scale.setScalar(1.15);o.position.set(.62,0,.55);o.rotation.y=2.5;isi.add(o);const em=tabung(.075,.055,.11,'#2f7d9c',{sisi:16});em.position.set(.05,.24,-.12);o.add(em);
  return Object.assign(P,{ayun:.35,sudut:.1,bidik:(c,q)=>bidik(c,q,{lebar:3.6,tinggi:2,y:.55,tunduk:.42,dalam:.9}),gerak(dt,w){o.userData.lengan[0].rotation.z=.9+Math.sin(w*3)*.5;}});
}

const GAMBUT=[[.06,'#5d8a3f','#4f7a35'],[99,'#3a281d','#48332a']],TANAH=[rona('#8fb26f'),rona('#84a763'),rona('#9abb78')];
function gambut(){
  const W=14,D=6.2,P=pentas(W,D,2048),isi=P.isi,ZK=1.55,PR=[-4.4,.2,4.4],r=acak(5);
  const h=(x,z)=>{const k=halus(1.02,.62,Math.abs(z-ZK))*.72;let p=0;if(z<ZK)for(const a of PR)p=Math.max(p,halus(.34,.16,Math.abs(x-a))*.5);return -Math.max(k,p);};
  lahan(isi,{w:W,d:D,nx:196,nz:87,h,dasar:-1,lapis:GAMBUT,air:-.2,warna:(x,z,y)=>y<-.06?rona('#4a352a'):TANAH[r()*3|0]});
  for(let i=0;i<4;i++){const a=[-7,...PR,7],x0=a[i]+(i?.34:0),x1=a[i+1]-(i<3?.34:0);datar(isi,x1-x0,.46,(x0+x1)/2,-.12,'#cfae7c',.012);}
  for(const x of PR){for(const z of [-.27,-.12,.03]){const b=kotak(.98,.05,.13,'#a8763f');b.position.set(x,.05,z);b.castShadow=b.receiveShadow=true;isi.add(b);}}
  const letak=[];for(const z of [-2.55,-1.75,-.95])for(let i=0;i<13;i++){const x=-6.5+i*1.06+(z===-1.75?.5:0);if(x>6.8||PR.some(a=>Math.abs(a-x)<.36))continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,1.02);for(const x of [-5.6,5.4])tanam(isi,[[x,0,2.82]],false,.8);
  datar(isi,1.5,.55,2.2,.38,'#bfa67a',.012);tandan(isi,tumpukan(2.2,0,.34,1.15,.4,.12,2,3));
  const p1=perahu(1.7,'#2f7d9c',true),p2=perahu(1.5,'#d9531f',true),o1=orang('#d9531f','#e6cf94'),o2=orang('#f4f6f2','#e6cf94');
  o1.position.set(-.62,.04,0);o2.position.set(-.55,.04,0);o1.scale.setScalar(.85);o2.scale.setScalar(.85);p1.add(o1);p2.add(o2);isi.add(p1,p2);lepas(p1,p2);
  const g=dorong('#7a4f9c','#f2b632');isi.add(g);lepas(g);const o=orang('#12853f','#f2b632',{helm:true});o.position.set(3.15,0,.35);o.rotation.y=-2.6;isi.add(o);
  const tl=papan(P,[['Parit','Ditch',-4.4,.75,-1.1],['Titi','Footbridge',.2,1,-.05],['TPH','Collection point',2.95,1.05,.4],['Kanal','Canal',-5.6,.42,1.55]],.42,.95);
  let gx=null;
  return Object.assign(P,{ayun:.13,sudut:-.08,bidik:(k,q)=>bidik(k,q,{lebar:14.1,tinggi:5.5,y:.1,tunduk:.5,dalam:1}),gerak(dt,w){
    const ly=(p,f,a,l)=>{const u=((w/l+f)%1+1)%1,x=campur(-6,6,a>0?u:1-u),s=halus(0,.05,u)*halus(1,.95,u);p.position.set(x,-.23+Math.sin(w*2+f*8)*.012,ZK+a*.27);p.rotation.y=a>0?0:Math.PI;p.rotation.x=Math.sin(w*1.7+f)*.03;p.scale.setScalar(Math.max(.001,s));};
    ly(p1,.15,1,20);ly(p2,.6,-1,23);
    const u=w%16,x=u<7?campur(-6.3,1.1,u/7):u<8?1.1:u<15?campur(1.1,-6.3,(u-8)/7):-6.3,pt=u<7?0:u<8?halus(0,1,u-7):u<15?1:1+halus(0,1,u-15);g.position.set(x,PR.some(a=>Math.abs(a-x)<.5)?.08:.01,-.12);g.rotation.y=-Math.PI*pt;g.userData.a.userData.muat.visible=u<7.4;if(gx!==null)g.userData.jalan(u>7&&u<8||u>15?0:w*7,x-gx);gx=x;
    o.userData.lengan[0].rotation.z=1+Math.sin(w*3)*.4;tl();}});
}
function air(j){
  const lv={tinggi:-.1,pas:-.5,rendah:-.98}[j],W=3.8,D=1.9,P=pentas(W+.6,D+2,1024),isi=P.isi,r=acak(8),zf=D/2+.012,XP=1.15,kering=j==='rendah';
  const h=(x,z)=>-halus(.48,.2,Math.abs(x-XP))*1.15;
  lahan(isi,{w:W,d:D,nx:110,nz:20,h,dasar:-1.35,lapis:kering?[[.06,'#8f9450','#7f8446'],[99,'#5a4232','#6a5040']]:GAMBUT,air:lv,warna:(x,z,y)=>y<-.05?rona('#4a352a'):rona('#000').copy(TANAH[r()*3|0]).lerp(rona('#c2a860'),kering?.45:0)});
  const m=new T.Mesh(new T.PlaneGeometry(W,1.35+lv),new T.MeshBasicMaterial({color:'#4f9fd6',transparent:true,opacity:.5,depthWrite:false}));m.position.set(0,(lv-1.35)/2,zf+.004);isi.add(m);
  const ak=new Rakit(),c=rona('#e3c79c'),panjang=j==='tinggi'?.14:.5;
  for(let i=0;i<9;i++){let x=-.75+(i-4)*.03,y=-.01,a=-Math.PI*(.1+.8*i/8);for(let q=0;q<6;q++){const l=.028*(1-q/7),x2=x+Math.cos(a)*.15,y2=Math.max(-panjang,y+Math.sin(a)*.12),nx=-Math.sin(a)*l,ny=Math.cos(a)*l;ak.empat([x+nx,y+ny,zf],[x-nx,y-ny,zf],[x2-nx*.8,y2-ny*.8,zf],[x2+nx*.8,y2+ny*.8,zf],c);x=x2;y=y2;a+=(r()-.5)*.5;}}
  isi.add(new T.Mesh(ak.jadi(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  const g=new T.Group();g.position.set(-.75,0,D/2-.25);isi.add(g);const kn=rona('#d9c24f');
  tanam(g,[[0,0,0]],true,j==='pas'?1.55:1.4,geoSawit(j==='pas'?24:17,13,5,{tinggi:.5,warna:j==='pas'?null:(w,e,l)=>{w.lerp(kn,l*(kering?.5:.6));e.lerp(kn,l*.75);}}));
  if(j==='pas')tandan(g,buahPohon(0,0,.5,1.55,6));if(kering)g.rotation.z=.2;
  return Object.assign(P,{ayun:.22,sudut:-.12,bidik:(k,q)=>bidik(k,q,{lebar:4.2,tinggi:2.95,y:.0,tunduk:.2,dalam:.8})});
}
function miring(){
  const W=7,D=3,P=pentas(W,D,1024),isi=P.isi,r=acak(6),g0=(x,z)=>Math.max(0,.34*Math.exp(-((x-1.9)**2+z*z)/.28));
  lahan(isi,{w:W,d:D,nx:84,nz:36,h:g0,dasar:-.5,lapis:GAMBUT,warna:(x,z,y)=>rona('#000').copy(TANAH[r()*3|0]).lerp(rona('#5a4130'),halus(.03,.1,y))});
  const pasang=(x,a,y)=>{const g=new T.Group();g.position.set(x,y,0);g.rotation.z=a;tanam(g,[[0,0,0]],true,1.7,geoSawit(22,13,5,{tinggi:.72}));tandan(g,buahPohon(0,0,.72,1.7,5));isi.add(g);return g;};
  pasang(-2,.62,-.02);pasang(1.9,.3,.06);
  const ak=new Rakit(),c=rona('#c9a877');for(let i=0;i<9;i++){const a=i/9*TAU,l=.45+r()*.25;ak.empat([-2+Math.cos(a)*.08,.16,Math.sin(a)*.08+.02],[-2+Math.cos(a)*.08,.16,Math.sin(a)*.08-.02],[-2+Math.cos(a)*l,.01,Math.sin(a)*l-.01],[-2+Math.cos(a)*l,.01,Math.sin(a)*l+.01],c);}
  isi.add(new T.Mesh(ak.jadi(),bahan({vertexColors:true,side:T.DoubleSide})));
  const o=orang('#2f7d9c','#e6cf94',{pegang:true});o.scale.setScalar(1.25);o.position.set(.95,0,.75);o.rotation.y=.7;isi.add(o);
  const t=new T.Group(),b=tabung(.015,.015,.6,'#a9793f',{sisi:8}),k=kotak(.13,.16,.02,'#8b9791');b.position.y=-.1;k.position.y=-.44;t.add(b,k);t.position.set(.16,.42,-.02);o.add(t);
  return Object.assign(P,{ayun:.18,sudut:-.05,bidik:(k2,q)=>bidik(k2,q,{lebar:7,tinggi:2.9,y:.8,tunduk:.24,dalam:.8}),gerak(dt,w){const s=Math.sin(w*2.6);t.rotation.z=.5+s*.35;o.userData.lengan.forEach((l,i)=>{l.rotation.z=.9+s*.3+i*.2;});}});
}

mulai({kapal,empat,rel,setahun,raya:()=>buahMusim(true),trek:()=>buahMusim(false),alur,dodos:()=>potong('dodos'),egrek:()=>potong('egrek'),tangkai,brondol,gambut,'air-tinggi':()=>air('tinggi'),'air-pas':()=>air('pas'),'air-rendah':()=>air('rendah'),miring,...LANJUT});
