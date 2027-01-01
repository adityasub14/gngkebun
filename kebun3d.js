import {T,TAU,batas,campur,halus,gundukan,acak,rona,bahan,Rakit,tanam,lahan,pentas,bidik,pelat,tabung,kotak,kanvas,layar,pesawat,mulai} from './tiga-inti.js?v=1';

const RH=(x,z)=>{
  const s=-5.15+.5*Math.sin(z*.72+.4);
  const dt=.42+1.72*gundukan(x-4.9,z+2.9,3.1,2.7)+.86*gundukan(x-2.6,z-3.5,2.9,2.1)+.05*Math.sin(x*1.3+z*.8)*halus(-3.5,0,x);
  return dt-.44*Math.exp(-Math.pow((x-s)/.46,2))-.05*(1-halus(-4.4,-3.4,x));
};
const METER=50,BX=[-3.7,-.25,3.2,6.6],BZ=[-4.65,0,4.65],KODE=['A01','A02','A03','B01','B02','B03'];
const miring=(x,z)=>Math.hypot(RH(x+.05,z)-RH(x-.05,z),RH(x,z+.05)-RH(x,z-.05))/.1;
const KELAS=[[.08,'#8cc98a'],[.15,'#e5d87a'],[.3,'#eda354'],[99,'#cf5b38']];
const TINGGI=['#7fbf86','#a9d08a','#d3dd94','#ecd88e','#dfb473','#c48d57','#a86f45'];

function teksturKebun(ragam){
  const W=1540,H=1100,S=W/14;
  return kanvas(W,H,g=>{
    const X=x=>(x+7)*S,Z=z=>(z+5)*S;
    if(ragam==='kebun'||ragam==='blok'){
      g.fillStyle='#8fb765';g.fillRect(0,0,W,H);
      const r=acak(4);
      for(let i=0;i<2600;i++){g.fillStyle=['rgba(92,138,62,.16)','rgba(190,205,120,.14)','rgba(120,100,60,.08)'][i%3];g.beginPath();g.ellipse(r()*W,r()*H,8+r()*34,6+r()*20,r()*3,0,TAU);g.fill();}
      g.strokeStyle='#d8c998';g.lineWidth=150;g.beginPath();for(let z=-5.2;z<=5.2;z+=.2)g[z<-5.1?'moveTo':'lineTo'](X(-5.15+.5*Math.sin(z*.72+.4)),Z(z));g.globalAlpha=.55;g.stroke();g.globalAlpha=1;
    }
    if(ragam==='ketinggian'||ragam==='kemiringan'){
      const im=g.createImageData(W,H),q=im.data,rgb=(ragam==='ketinggian'?TINGGI:KELAS.map(k=>k[1])).map(c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)));
      const nx=281,nz=201,gr=new Float32Array(nx*nz);
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=-7+i*.05,z=-5+j*.05;gr[j*nx+i]=ragam==='ketinggian'?RH(x,z)*METER:miring(x,z);}
      const am=(px,py)=>{const fx=px/(W-1)*(nx-1),fy=py/(H-1)*(nz-1),i=Math.min(nx-2,fx|0),j=Math.min(nz-2,fy|0),u=fx-i,v=fy-j,o=j*nx+i;return (gr[o]*(1-u)+gr[o+1]*u)*(1-v)+(gr[o+nx]*(1-u)+gr[o+nx+1]*u)*v;};
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const o=(y*W+x)*4,n=am(x,y);let c,k=1;
        if(ragam==='ketinggian'){
          const t=batas((n-10)/105,0,.999)*(TINGGI.length-1),i=t|0,f=t-i;c=[0,1,2].map(m=>rgb[i][m]*(1-f)+rgb[i+1][m]*f);
          const gx=(am(Math.min(W-1,x+1),y)-n),gy=(am(x,Math.min(H-1,y+1))-n),dd=Math.hypot(gx,gy)+1e-4,s=n/10-Math.round(n/10);
          const tebal=Math.round(n/10)%5===0?2.5:1.3;k=1-.52*(1-batas(Math.abs(s)*10/dd-tebal,0,1));
        }else c=rgb[KELAS.findIndex(m=>n<m[0])];
        q[o]=c[0]*k;q[o+1]=c[1]*k;q[o+2]=c[2]*k;q[o+3]=255;
      }
      g.putImageData(im,0,0);
    }
    const garis=(a,b,c,d,l,w)=>{g.strokeStyle=w;g.lineWidth=l;g.beginPath();g.moveTo(X(a),Z(b));g.lineTo(X(c),Z(d));g.stroke();};
    if(ragam==='blok'){
      const w=['#8cc98a','#e5d87a','#8fc4dd','#eda354','#b9a6dc','#e8938a'];
      KODE.forEach((k,i)=>{const a=i%3,b=i/3|0;g.fillStyle=w[i];g.globalAlpha=.86;g.fillRect(X(BX[a]),Z(BZ[b]),(BX[a+1]-BX[a])*S,(BZ[b+1]-BZ[b])*S);g.globalAlpha=1;});
    }
    if(ragam==='kebun'||ragam==='blok'){
      const t=ragam==='blok'?'#fff':'#dcc59a',u=ragam==='blok'?'#fff':'#c7a877';g.lineCap='square';
      [1,2].forEach(i=>garis(BX[i],BZ[0],BX[i],BZ[2],ragam==='blok'?10:16,t));
      BZ.forEach(z=>garis(BX[0],z,BX[3],z,ragam==='blok'?10:22,t));garis(BX[3],BZ[0],BX[3],BZ[2],ragam==='blok'?10:14,t);
      garis(BX[0],-5.1,BX[0],5.1,32,u);
    }else{
      g.globalAlpha=.55;[0,1,2,3].forEach(i=>garis(BX[i],BZ[0],BX[i],BZ[2],5,'#fff'));BZ.forEach(z=>garis(BX[0],z,BX[3],z,5,'#fff'));g.globalAlpha=1;
    }
    if(ragam==='blok'){
      g.textAlign='center';g.textBaseline='middle';g.font='700 92px Barlow,sans-serif';
      KODE.forEach((k,i)=>{const a=i%3,b=i/3|0;g.fillStyle='#15211b';g.fillText(k,X((BX[a]+BX[a+1])/2),Z((BZ[b]+BZ[b+1])/2+.1));});
    }
  });
}

function kebun(){
  const P=pentas(14,10,2048),isi=P.isi,tek={};
  const ambil=r=>tek[r]||(tek[r]=teksturKebun(r));
  const tanah=lahan(isi,{w:14,d:10,nx:180,nz:130,h:RH,dasar:-.55,tekstur:ambil('kebun'),air:.2,airX:-5.1,airLebar:3.78,bayang:true});
  const letak=[],r=acak(7);
  for(let j=0,z=-4.4;z<4.5;z+=.46,j++)for(let x=-3.4+(j%2)*.265;x<6.45;x+=.53){
    if(BX.some(b=>Math.abs(b-x)<.25)||BZ.some(b=>Math.abs(b-z)<.24)||miring(x,z)>.3)continue;
    letak.push([x,RH(x,z),z]);
  }
  const pohon=tanam(isi,letak,false,.5);
  const semak=new T.InstancedMesh(new T.SphereGeometry(1,9,7),bahan({color:'#4f8a45'}),70),o=new T.Object3D(),w=rona('#fff');
  for(let i=0;i<70;i++){
    const z=-4.8+r()*9.6,s=-5.15+.5*Math.sin(z*.72+.4),x=i%3?s+(r()<.5?-1:1)*(.62+r()*.42):s-1-r()*.5,u=.09+r()*.14;
    o.position.set(batas(x,-6.85,-4.1),0,z);o.position.y=RH(o.position.x,z)+u*.45;o.scale.set(u,u*(.8+r()*.5),u);o.updateMatrix();semak.setMatrixAt(i,o.matrix);
    const q=.8+r()*.45;w.setRGB(q,q,q*.8);semak.setColorAt(i,w);
  }
  const rimba=[];for(let i=0;i<900&&rimba.length<90;i++){const x=campur(BX[0]+.3,6.8,r()),z=campur(-4.5,4.5,r());if(miring(x,z)>.315&&BZ.every(b=>Math.abs(b-z)>.2)&&BX.every(b=>Math.abs(b-x)>.2))rimba.push([x,z]);}
  let hutan;if(rimba.length){hutan=new T.InstancedMesh(semak.geometry,bahan({color:'#3f7a45'}),rimba.length);rimba.forEach(([x,z],i)=>{const u=.1+r()*.15;o.position.set(x,RH(x,z)+u*.5,z);o.scale.set(u,u*(.9+r()*.6),u);o.updateMatrix();hutan.setMatrixAt(i,o.matrix);const q=.8+r()*.5;w.setRGB(q,q,q*.75);hutan.setColorAt(i,w);});hutan.castShadow=true;hutan.receiveShadow=true;hutan.frustumCulled=false;isi.add(hutan);}
  semak.castShadow=true;semak.receiveShadow=true;semak.frustumCulled=false;isi.add(semak);
  for(const b of [1,2])for(const z of BZ)for(const g of [-1.7,-.6,.6,1.7]){
    const x=(BX[b-1]+BX[b])/2+g*.72;if(miring(x,z)>.3)continue;
    const t=kotak(.26,.09,.17,'#c4481c');t.position.set(x,RH(x,z+(z>0?-.17:.17))+.05,z+(z>0?-.17:.17));t.castShadow=true;isi.add(t);
  }
  const patok=[];
  BX.forEach(x=>BZ.forEach(z=>{
    if(x!==BX[0]&&x!==BX[3]&&z===0)return;
    const g=new T.Group(),a=tabung(.045,.045,.5,'#ffffff',{sisi:10}),b=tabung(.05,.05,.15,'#d2402a',{sisi:10});a.position.y=.25;b.position.y=.43;g.add(a,b);
    a.castShadow=true;g.position.set(x,RH(x,z),z);isi.add(g);patok.push(g);
  }));
  const drone=pesawat();drone.scale.setScalar(1.25);isi.add(drone);
  let kini='kebun',besar=1,tuju=1;
  return Object.assign(P,{bebas:true,sudut:-.52,tunduk:.62,
    bidik:(k,q)=>bidik(k,q,{lebar:q<1.5?18.6:17.4,tinggi:q<1.5?10.9:11.9,y:-.55,tunduk:.6,dalam:1}),
    ragam(n){if(n===kini)return;kini=n;tanah.material.map=ambil(n);tuju=n==='kebun'?1:0;if(hutan)hutan.visible=tuju>0;return true;},
    gerak(dt,w){
      if(besar!==tuju){besar=tuju>besar?Math.min(1,besar+dt*3.4):Math.max(0,besar-dt*3.4);pohon.atur(besar*besar*(3-2*besar));pohon.visible=besar>0;P.matahari.shadow.needsUpdate=true;}
      const a=w*.22+1;drone.position.set(1.6+Math.cos(a)*3.4,3.35+Math.sin(w*1.1)*.05,Math.sin(a)*2.5);drone.rotation.y=-a;drone.userData.putar(w);
      return besar!==tuju;
    }});
}

function alat(jenis){
  const P=pentas(8,4.6,1024),isi=P.isi,r=acak(3),h=()=>0;
  const hijau=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')];
  lahan(isi,{w:8.2,d:4.4,nx:64,nz:36,h,dasar:-.34,warna:()=>hijau[r()*3|0]});
  const letak=[];
  for(let j=-2;j<=2;j++)for(let i=-5;i<=5;i++){
    const x=(i+(j&1?.5:0))*.9,z=j*.78;
    if(Math.abs(x)>3.9||Math.abs(z)>1.7||(jenis==='geodetik'||jenis==='genggam'||jenis==='hp'||jenis==='drone')&&Math.hypot(x,z)<.2||z>.5&&Math.abs(x)<1)continue;
    letak.push([x,0,z]);
  }
  tanam(isi,letak,true,.62);
  const jari={hp:.8,genggam:1,drone:.09,geodetik:0}[jenis];
  if(jari){
    const c=new T.Mesh(new T.CylinderGeometry(jari,jari,.012,64),new T.MeshBasicMaterial({color:'#d9531f',transparent:true,opacity:.34,depthWrite:false}));c.position.y=.02;isi.add(c);
    const k=new Rakit(),w=rona('#c4481c'),l=Math.min(.035,jari*.3);
    for(let i=0;i<72;i++){const a=i/72*TAU,b=(i+1)/72*TAU,t=(q,s)=>[Math.cos(q)*s,.032,Math.sin(q)*s];k.empat(t(a,jari-l),t(b,jari-l),t(b,jari),t(a,jari),w);}
    isi.add(new T.Mesh(k.jadi(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  }
  const silang=new T.Group();[[.3,.035],[.035,.3]].forEach(([a,b])=>{const m=kotak(a,.012,b,'#15211b');m.position.y=.04;silang.add(m);});isi.add(silang);
  const g=new T.Group();isi.add(g);let dasar=1.02;
  if(jenis==='hp'){const b=pelat(.56,1.08,.09,.1,.025,'#26322d'),s=layar(.49,.99);s.position.z=.0465;g.add(b,s);}
  if(jenis==='genggam'){
    dasar=.93;
    const b=pelat(.6,1.02,.24,.14,.05,'#e9b92f'),d=pelat(.5,.9,.26,.1,.04,'#2b3531'),s=layar(.4,.42);s.position.set(0,.13,.132);
    const a=tabung(.065,.075,.3,'#2b3531');a.position.set(.17,.6,0);g.add(b,d,s,a);
    [-.12,0,.12].forEach((x,i)=>{const t=tabung(.038,.038,.03,i===1?'#d9531f':'#cfd6d1');t.rotation.x=Math.PI/2;t.position.set(x,-.22,.135);g.add(t);});
    const t=tabung(.085,.085,.03,'#cfd6d1');t.rotation.x=Math.PI/2;t.position.set(0,-.35,.135);g.add(t);
  }
  let d;
  if(jenis==='drone'){d=pesawat();d.scale.setScalar(1.35);d.rotation.y=.35;g.add(d);dasar=1.22;
    const s=new T.Mesh(new T.CylinderGeometry(.02,.62,1.1,4,1,true),new T.MeshBasicMaterial({color:'#e6703f',transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}));s.rotation.y=Math.PI/4;s.position.y=.55;isi.add(s);}
  if(jenis==='geodetik'){
    dasar=0;const t=tabung(.022,.022,1.25,'#e9b92f',{sisi:10});t.position.y=.63;g.add(t);
    [[-1,.6],[1,.6],[0,-1.1]].forEach(([x,z])=>{const k=tabung(.016,.016,1.02,'#39443f',{sisi:8}),a=new T.Vector3(0,.95,0),b=new T.Vector3(x*.36,0,z*.36),v=a.clone().sub(b);k.position.copy(a).add(b).multiplyScalar(.5);k.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(k);});
    const b=tabung(.2,.17,.12,'#2b3531',{sisi:32}),c=new T.Mesh(new T.SphereGeometry(.205,32,16,0,TAU,0,Math.PI/2),bahan({color:'#f4f6f4',roughness:.35}));b.position.y=1.31;c.position.y=1.37;c.scale.y=.6;g.add(b,c);
    const p=tabung(.208,.208,.025,'#d9531f',{sisi:32});p.position.y=1.37;g.add(p);
    const s=pelat(.24,.4,.06,.04,.015,'#2b3531'),l=layar(.19,.24);l.position.set(0,.05,.032);const q=new T.Group();q.add(s,l);q.position.set(.02,.84,.07);q.rotation.x=-.5;g.add(q);
  }
  g.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true;});
  return Object.assign(P,{ayun:.16,sudut:-.18,
    bidik:(k,q)=>bidik(k,q,{lebar:4.9,tinggi:jenis==='geodetik'?1.95:2.2,y:jenis==='geodetik'?.66:.6,tunduk:.48,dalam:0}),
    gerak(dt,w){g.position.y=dasar+(jenis==='geodetik'?0:Math.sin(w*1.3)*.035);if(jenis==='hp'||jenis==='genggam')g.rotation.set(-.3,.22+Math.sin(w*.6)*.22,0);if(d)d.userData.putar(w);}});
}

function lereng(jenis){
  const P=pentas(4.2,2.7,1024),isi=P.isi,r=acak(13),W=4.2,D=2.7;
  const px=jenis==='datar'?[-1.55,-.72,.72,1.55]:[-1.4,0,1.4],kem={datar:0,gelombang:.12,bukit:.22,curam:.4}[jenis];
  const letak=[];
  const dz=[-.88,0,.88];
  const nois=(x,z)=>.03*Math.sin(x*3.1+z*2.2)+.025*Math.sin(x*5.3-z*4.1);
  const h=(x,z)=>{
    const y=.72+kem*x;
    if(jenis==='datar')return .6-.38*halus(.34,.16,Math.abs(x));
    if(jenis==='gelombang'){
      let q=y+nois(x,z)*.35;
      for(const a of px)for(const b of dz){const j=Math.hypot(x-a,z-b),f=halus(.44,.34,j);q=campur(q,.72+kem*a,f);}
      const s=Math.max(Math.abs(x-.7)/.085,Math.abs(Math.abs(z)-.44)/.3);return q-.17*halus(1.25,.85,s);
    }
    if(jenis==='bukit'){const u=(x+W/2)/1.4+.0*z,i=Math.floor(batas(u,0,2.999)),f=u-i;return .36+.308*(i+halus(.84,1,f))-.03*halus(.5,.0,f);}
    return y+nois(x,z)*1.5;
  };
  const rumput=[rona('#8fb765'),rona('#86ae5d'),rona('#9ac070')],tanah=rona('#a97b50'),pucat=rona('#b9a06a');
  const warna=(x,z)=>{const s=Math.hypot(h(x+.03,z)-h(x-.03,z),h(x,z+.03)-h(x,z-.03))/.06;const c=rona('#000').copy(rumput[r()*3|0]);return jenis==='curam'?c.lerp(pucat,.25+r()*.25):c.lerp(tanah,halus(.3,.75,s));};
  lahan(isi,Object.assign({w:W,d:D,nx:168,nz:90,h,dasar:-.25,warna,bayang:true},jenis==='datar'?{air:.34,airLebar:.7}:{}));
  if(jenis!=='curam'){for(const x of px)for(const z of dz)letak.push([x,h(x,z),z]);tanam(isi,letak,true,.86);}
  else for(let i=0;i<26;i++){
    const x=(r()-.5)*3.8,z=(r()-.5)*2.4,u=.04+r()*.1,b=i%3===0,m=new T.Mesh(new T.SphereGeometry(u,b?7:8,b?4:6),bahan({color:b?'#a39a88':['#5f8f45','#6f9c4e'][i%2]}));
    m.position.set(x,h(x,z)+u*.35,z);m.scale.y=b?.75:1.1;m.rotation.y=r()*3;m.castShadow=true;isi.add(m);
  }
  return Object.assign(P,{ayun:.22,sudut:-.34,bidik:(k,q)=>bidik(k,q,{lebar:5.25,tinggi:jenis==='curam'?3.7:3.3,y:{datar:.45,curam:.5}[jenis]||.6,tunduk:.48,dalam:.6})});
}

function terbang(){
  const W=8.4,D=5,P=pentas(W,D,1024),isi=P.isi,r=acak(5),t=3;
  const hijau=[rona('#a5c986'),rona('#9abf7b'),rona('#b2d092')];
  lahan(isi,{w:W,d:D,nx:84,nz:50,h:()=>0,dasar:-.42,warna:()=>hijau[r()*3|0]});
  const gcp=[[-3.75,-2.1],[3.75,-2.1],[-3.75,2.1],[3.75,2.1],[0,0]],letak=[];
  for(let j=-4;j<=4;j++)for(let i=-7;i<=7;i++){const x=(i+(j&1?.5:0))*.58,z=j*.5;if(Math.abs(x)>4||gcp.some(g=>Math.hypot(g[0]-x,g[1]-z)<.44))continue;letak.push([x,0,z]);}
  tanam(isi,letak,false,.6);
  const papan=kanvas(128,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);g.fillStyle='#15211b';g.fillRect(8,8,56,56);g.fillRect(64,64,56,56);});
  gcp.forEach(([x,z])=>{const m=new T.Mesh(new T.BoxGeometry(.46,.03,.46),bahan({map:papan}));m.position.set(x,.03,z);m.receiveShadow=true;isi.add(m);});
  const jalur=[],baris=[-1.8,-.6,.6,1.8];
  baris.forEach((z,i)=>{const a=i%2?3.3:-3.3;jalur.push([a,z],[-a,z]);});
  const ruas=[];let total=0;for(let i=0;i<jalur.length-1;i++){const a=jalur[i],b=jalur[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);ruas.push({a,b,l,m:total});total+=l;}
  const biru=new T.MeshBasicMaterial({color:'#12853f'});
  ruas.forEach(s=>{const m=new T.Mesh(new T.BoxGeometry(s.l+.05,.035,.05),biru);m.position.set((s.a[0]+s.b[0])/2,t,(s.a[1]+s.b[1])/2);m.rotation.y=-Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0]);isi.add(m);});
  const di=u=>{const s=ruas.find(q=>u<=q.m+q.l)||ruas[ruas.length-1],f=batas((u-s.m)/s.l,0,1);return [campur(s.a[0],s.b[0],f),campur(s.a[1],s.b[1],f),Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0])];};
  const fw=1.9,fd=1.5,bingkai=(w,op)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:w,transparent:true,opacity:op,depthWrite:false}),l=.045;[[fw,l,0,fd/2],[fw,l,0,-fd/2],[l,fd,fw/2,0],[l,fd,-fw/2,0]].forEach(([a,b,x,z])=>{const q=new T.Mesh(new T.BoxGeometry(a,.02,b),m);q.position.set(x,.5,z);g.add(q);});const i=new T.Mesh(new T.PlaneGeometry(fw,fd),new T.MeshBasicMaterial({color:w,transparent:true,opacity:op*.18,depthWrite:false,side:T.DoubleSide}));i.rotation.x=-Math.PI/2;i.position.y=.5;g.add(i);isi.add(g);return {g,m,i:i.material,op};};
  const kini=bingkai('#d9531f',1),lama=[.6,.42,.26].map(o=>bingkai('#d9531f',o));
  const k=new Rakit(),w=rona('#e6703f'),q=[[-fw/2,.5,-fd/2],[fw/2,.5,-fd/2],[fw/2,.5,fd/2],[-fw/2,.5,fd/2]];q.forEach((a,i)=>k.segi([0,t-.25,0],a,q[(i+1)%4],w));
  const sorot=new T.Mesh(k.jadi(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false}));isi.add(sorot);
  const d=pesawat();d.scale.setScalar(1.3);isi.add(d);
  return Object.assign(P,{bebas:true,sudut:-.42,lambat:.35,
    bidik:(c,q)=>bidik(c,q,{lebar:10.2,tinggi:7.9,y:1,tunduk:.52,dalam:.8}),
    gerak(dt,w){
      const u=(w*.85+4.2)%(total+1.2),p=di(Math.min(u,total)),s=.52;
      d.position.set(p[0],t+Math.sin(w*1.6)*.03,p[1]);d.rotation.y=-p[2]+Math.PI/2;d.userData.putar(w);
      kini.g.position.set(p[0],0,p[1]);sorot.position.set(p[0],0,p[1]);
      lama.forEach((f,i)=>{const n=(Math.floor(Math.min(u,total)/s)-i)*s,b=di(Math.max(0,n));f.g.visible=n>=0;f.g.position.set(b[0],-.01*(i+1),b[1]);});
    }});
}

const BUAT={kebun,drone:terbang,'alat-hp':()=>alat('hp'),'alat-genggam':()=>alat('genggam'),'alat-drone':()=>alat('drone'),'alat-geodetik':()=>alat('geodetik'),'lereng-datar':()=>lereng('datar'),'lereng-gelombang':()=>lereng('gelombang'),'lereng-bukit':()=>lereng('bukit'),'lereng-curam':()=>lereng('curam')};

const {daftar,mati,segar}=mulai(BUAT);

const model=document.getElementById('model');
if(model){
  const tombol=[...model.querySelectorAll('[data-ragam]')],ket=[...model.querySelectorAll('[data-ket]')],s=daftar.find(q=>q.el.dataset.tiga==='kebun');
  tombol.forEach(b=>b.addEventListener('click',()=>{
    const n=b.dataset.ragam;
    tombol.forEach(q=>q.setAttribute('aria-pressed',String(q===b)));ket.forEach(q=>{q.hidden=q.dataset.ket!==n;});
    if(mati())return;
    s.ragam=n;if(s.a)s.a.ragam(n);segar(s);
  }));
  if(mati())model.querySelector('.model-pilih').hidden=true;
}
