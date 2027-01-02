import {T,TAU,batas,campur,halus,acak,rona,bahan,Rakit,geoSawit,tanam,lahan,pentas,bidik,tabung,kotak,alas,datar,bulat,bayang,lepas,sebar,tandan,tumpukan,truk,orang,asap,tangki,buahPohon,kata} from './tiga-alat.js?v=1';

function papan(P,isi,tunduk,s){
  const g=isi.map(([a,b,x,y,z])=>{const k=kata(a,b);k.position.set(x,y,z);k.scale.setScalar(s||1);P.isi.add(k);return k;});
  return ()=>{const r=-P.isi.rotation.y;g.forEach(k=>{k.rotation.y=r;k.children[0].rotation.x=-tunduk*.9;});};
}
const piringan=(isi,x,z,r)=>{const p=new T.Mesh(new T.CylinderGeometry(r,r,.014,36),bahan({color:'#b98f62'}));p.position.set(x,.006,z);p.receiveShadow=true;isi.add(p);};

function belah(r,lapis){
  const g=new T.Group(),t=[],n=18;
  for(let i=0;i<=n;i++){const a=i/n*Math.PI;t.push(new T.Vector2(Math.max(.0001,Math.sin(a)*r*.82),-Math.cos(a)*r*1.12));}
  const k=new T.Mesh(new T.LatheGeometry(t,26,Math.PI/2,Math.PI),bahan({color:'#c9481b',roughness:.32,side:T.DoubleSide}));g.add(k);
  lapis.forEach(([f,w],i)=>{const d=new T.Mesh(new T.CylinderGeometry(1,1,.012,44),bahan({color:w,roughness:.55}));d.rotation.x=Math.PI/2;d.scale.set(r*.82*f,1,r*1.12*f);d.position.z=.006+i*.011;g.add(d);});
  const u=new T.Mesh(new T.CylinderGeometry(r*.1,r*.2,r*.22,12),bahan({color:'#2c2019'}));u.position.y=r*1.13;g.add(u);
  bayang(g);return g;
}
function buah(){
  const P=pentas(7.4,2.6,1024),isi=P.isi;alas(isi,7.4,2.6);
  const D=[[-2.35,[[.97,'#f2933a'],[.72,'#33231a'],[.44,'#f3ead6']]],[0,[[.97,'#f2933a'],[.5,'#33231a'],[.38,'#f3ead6']]],[2.35,[[.97,'#f2933a'],[.2,'#f3ead6']]]].map(([x,l])=>{const g=belah(.72,l);g.position.set(x,.84,0);isi.add(g);return g;});
  const tl=papan(P,[['Dura','Dura',-2.35,2.15,0],['Tenera','Tenera',0,2.15,0],['Pisifera','Pisifera',2.35,2.15,0]],.16,.62);
  return Object.assign(P,{ayun:.06,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:7.3,tinggi:2.9,y:1.1,tunduk:.16,dalam:.8}),gerak(dt,w){D.forEach((g,i)=>{g.rotation.y=Math.sin(w*.8+i*1.1)*.4;g.position.y=.86+Math.sin(w*1.3+i)*.03;});P.matahari.shadow.needsUpdate=true;tl();}});
}

function kumbang(){
  const P=pentas(6.6,3,1024),isi=P.isi,r=acak(9);alas(isi,6.6,3);
  const A=[-1.9,-.1],B=[1.9,-.1],s=1.95,t=.72;piringan(isi,...A,.75);piringan(isi,...B,.75);
  tanam(isi,[[A[0],0,A[1]],[B[0],0,B[1]]],true,s,geoSawit(18,13,5,{tinggi:t,tebal:1.15,tegak:.5}));
  const gb=[];for(let j=0;j<5;j++){const a=j/5*TAU+.7;for(let i=0;i<9;i++){const q=i/9*TAU;gb.push([A[0]+Math.cos(a)*.3+Math.cos(q)*.05,t*s+.07+(i%3)*.02,A[1]+Math.sin(a)*.3+Math.sin(q)*.05,[.022,.12,.022],0,Math.sin(a)*.5,-Math.cos(a)*.5]);}}
  sebar(isi,new T.SphereGeometry(1,8,6),bahan({color:'#ecd98a',roughness:.8}),gb);
  tandan(isi,buahPohon(B[0],B[1],t,s,6));
  const n=26,m=new T.InstancedMesh(new T.SphereGeometry(1,8,6),bahan({color:'#4a2f1b',roughness:.4}),n),o=new T.Object3D(),f=[];m.frustumCulled=false;isi.add(m);lepas(m);
  for(let i=0;i<n;i++)f.push([r(),r()*6,.25+r()*.5,r()-.5,.05+r()*.03]);
  const tl=papan(P,[['Bunga jantan','Male flowers',A[0],2.75,0],['Bunga betina','Female flowers',B[0],2.75,0]],.14,.58);
  return Object.assign(P,{ayun:.12,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:6.6,tinggi:3.2,y:1.35,tunduk:.14,dalam:.8}),gerak(dt,w){
    f.forEach(([a,b,h,z,v],i)=>{const u=(w*v*1.6+a)%1,x=campur(A[0]+.15,B[0]-.15,halus(.12,.88,u)),l=Math.sin(Math.PI*u);o.position.set(x+Math.sin(w*5+b)*.06,t*s+.05+l*h+Math.sin(w*7+b)*.05,A[1]+.35+z*l*.9+Math.cos(w*4+b)*.06);o.rotation.set(0,Math.sin(w*3+b)*.6,.2);o.scale.set(.042,.026,.028);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.instanceMatrix.needsUpdate=true;tl();}});
}

function umur(){
  const W=11.5,P=pentas(W,2.9,2048),isi=P.isi;alas(isi,W,2.9);
  const D=[[4,14,.28,1.2,1.25],[10,31,.72,1.6,1],[15,30,1.05,1.65,.9],[20,25,1.4,1.65,.82],[25,21,1.72,1.65,.78]],tl=[];
  D.forEach(([th,ton,t,s,tb],i)=>{
    const x=-4.5+i*2.25;piringan(isi,x-.35,-.45,.62);
    tanam(isi,[[x-.35,0,-.45]],true,s,geoSawit(20,12,5+i,{tinggi:t,tebal:tb,tegak:.35}));tandan(isi,buahPohon(x-.35,-.45,t,s,i?5:7));
    const d=[],r=acak(i+2);for(let j=0;j<ton;j++){const l=Math.floor(j/8),q=j%8;d.push([x-.28+(q%4)*.2+(r()-.5)*.03,.1+l*.165,.72+(q>3?.2:0),.105,r()*6,r()*.5,r()*.5]);}tandan(isi,d);
    tl.push([th+' tahun',th+' years',x-.1,3.55,-.3]);
  });
  const f=papan(P,tl,.17,.78);
  return Object.assign(P,{ayun:.1,sudut:0,bidik:(k,q)=>bidik(k,q,{lebar:W,tinggi:4.1,y:1.65,tunduk:.17,dalam:.9}),gerak(){f();}});
}

function langit(hujan){
  const P=pentas(3.6,2.6,1024),isi=P.isi,r=acak(5),kn=rona('#d2b04c');
  if(hujan)alas(isi,3.6,2.6);else{
    lahan(isi,{w:3.6,d:2.6,nx:70,nz:50,h:()=>0,dasar:-.35,lapis:[[.05,'#b99a63','#ab8c57'],[99,'#8a6540','#7c5a38']],warna:(x,z)=>{const a=Math.abs(Math.sin(x*6.1+Math.sin(z*5)*1.1)),b=Math.abs(Math.sin(z*6.7+Math.sin(x*4.3)*1.2));return Math.min(a,b)<.13?rona('#7d5b39'):rona('#c8a86c');}});
  }
  piringan(isi,0,-.1,hujan?.75:.01);
  tanam(isi,[[0,0,-.1]],true,1.85,geoSawit(hujan?20:14,13,5,{tinggi:.75,tebal:1.1,tegak:hujan?.42:.3,warna:hujan?null:(w,e,l)=>{w.lerp(kn,.25+l*.35);e.lerp(kn,.45+l*.4);}}));
  tandan(isi,hujan?buahPohon(0,-.1,.75,1.85,7):buahPohon(0,-.1,.75,1.85,7).slice(1,2));
  if(!hujan){
    const s=new T.Mesh(new T.SphereGeometry(.26,24,16),new T.MeshBasicMaterial({color:'#f7b733'})),c=new T.Mesh(new T.SphereGeometry(.38,24,16),new T.MeshBasicMaterial({color:'#f9d36b',transparent:true,opacity:.35,depthWrite:false}));
    s.position.set(-1.35,2.35,-.9);c.position.copy(s.position);isi.add(s,c);
    return Object.assign(P,{ayun:.3,sudut:.1,bidik:(k,q)=>bidik(k,q,{lebar:3.7,tinggi:3,y:1.2,tunduk:.16,dalam:.8}),gerak(dt,w){c.scale.setScalar(1+Math.sin(w*1.6)*.12);}});
  }
  const aw=new T.MeshBasicMaterial({color:'#dfe8ec',transparent:true,opacity:.96}),g=new T.Group();
  for(const [x,y,z,q] of [[-.7,0,0,.3],[-.3,.1,.1,.4],[.2,.08,-.05,.44],[.65,0,.05,.32]]){const m=new T.Mesh(new T.SphereGeometry(q,18,12),aw);m.position.set(x,y,z);m.scale.y=.62;g.add(m);}
  g.position.set(0,2.55,-.1);isi.add(g);
  const n=90,m=new T.InstancedMesh(new T.BoxGeometry(.012,.13,.012),new T.MeshBasicMaterial({color:'#4f9fd6',transparent:true,opacity:.75}),n),o=new T.Object3D(),f=[];m.frustumCulled=false;isi.add(m);for(let i=0;i<n;i++)f.push([(r()-.5)*2.5,(r()-.5)*1.9,r(),.8+r()*.4]);
  return Object.assign(P,{ayun:.3,sudut:-.1,bidik:(k,q)=>bidik(k,q,{lebar:3.7,tinggi:3,y:1.2,tunduk:.16,dalam:.8}),gerak(dt,w){g.position.x=Math.sin(w*.5)*.08;f.forEach(([x,z,a,v],i)=>{o.position.set(x,2.3*(1-(w*v+a)%1)+.06,z);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.instanceMatrix.needsUpdate=true;}});
}

function taksir(){
  const W=11,D=4.2,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);datar(isi,W,.6,0,1.45,'#cfae7c',.01);
  const L=[];for(let j=0;j<2;j++)for(let i=0;i<5;i++)L.push([-4.3+i*2.15+(j?.2:0),j?.35:-1.35]);
  L.forEach(([x,z])=>piringan(isi,x,z,.5));
  tanam(isi,L.map(([x,z])=>[x,0,z]),true,1.45,geoSawit(18,12,5,{tinggi:.78,tebal:1.1,tegak:.62}));
  const matang=[6,8],c=[];matang.forEach(i=>{const [x,z]=L[i];tandan(isi,buahPohon(x,z,.74,1.45,7).map(q=>{q[3]*=1.25;return q;}));for(let q=0;q<7;q++)c.push([x+.2+(q%3)*.08,.03,z+.32+(q%2)*.07,.032]);});
  sebar(isi,new T.SphereGeometry(1,8,6),bahan({color:'#d4541e'}),c);
  const o=orang('#12853f','#f2b632',{helm:true,pegang:true});o.scale.setScalar(1.15);isi.add(o);lepas(o);
  const b=kotak(.16,.2,.015,'#fffdf4');b.position.set(.22,.46,0);b.rotation.y=Math.PI/2;b.rotation.z=-.3;o.add(b);o.userData.lengan.forEach(l=>{l.rotation.z=1.2;});
  return Object.assign(P,{ayun:.12,sudut:-.05,bidik:(k,q)=>bidik(k,q,{lebar:W,tinggi:4.1,y:.85,tunduk:.34,dalam:.9}),gerak(dt,w){
    const u=w%22,m=u<10?u/10:u<11?1:u<21?1-(u-11)/10:0,p=u<10?0:u<11?halus(0,1,u-10):u<21?1:1+halus(0,1,u-21);o.position.set(campur(-4.9,4.9,m),.01,1.45);o.rotation.y=-Math.PI*p;const jl=(u<10||u>11&&u<21)?Math.sin(w*6)*.45:0;o.userData.kaki[0].rotation.z=jl;o.userData.kaki[1].rotation.z=-jl;}});
}

function olah(){
  const W=14.4,D=3.6,P=pentas(W,D,2048),isi=P.isi;alas(isi,W,D);datar(isi,W-.5,2.7,0,-.1,'#cfcabb',.01);
  const baja={metalness:.4,roughness:.35},kaki=(x,z,h)=>{const k=tabung(.045,.045,h,'#66726b',{sisi:8});k.position.set(x,h/2,z);isi.add(k);};
  tandan(isi,tumpukan(-6.1,.02,.1,1,.9,.16,3,3));
  const rb=tabung(.52,.52,2.1,'#b6bfb9',{sisi:30,b:baja});rb.rotation.z=Math.PI/2;rb.position.set(-3.55,.95,-.1);isi.add(rb);
  for(const x of [-4.6,-2.5]){const t=new T.Mesh(new T.SphereGeometry(.52,26,14),bahan({color:'#8f9a93',metalness:.4,roughness:.35}));t.scale.x=.3;t.position.set(x,.95,-.1);isi.add(t);}
  for(const x of [-4.2,-2.9])for(const z of [-.4,.2])kaki(x,z,.55);
  const pp=tabung(.06,.06,.5,'#8f9a93',{sisi:12});pp.position.set(-3.1,1.65,-.1);isi.add(pp);const uap=asap(isi,-3.1,1.95,-.1,6,.55);
  const dr=new T.Group(),k=new Rakit(),c=rona('#2f7d55'),c2=rona('#3f9a6b');for(let i=0;i<18;i++){const a=i/18*TAU,b=(i+.55)/18*TAU,r=.6;k.empat([-.95,Math.cos(a)*r,Math.sin(a)*r],[.95,Math.cos(a)*r,Math.sin(a)*r],[.95,Math.cos(b)*r,Math.sin(b)*r],[-.95,Math.cos(b)*r,Math.sin(b)*r],i%2?c:c2);}
  dr.add(new T.Mesh(k.jadi(),bahan({vertexColors:true,side:T.DoubleSide,roughness:.45})));for(const x of [-.95,0,.95]){const q=tabung(.63,.63,.05,'#1f5a3d',{sisi:30,b:{side:T.DoubleSide}});const l=new T.Mesh(new T.CylinderGeometry(.63,.63,.07,30,1,true),bahan({color:'#1f5a3d',side:T.DoubleSide}));l.rotation.z=Math.PI/2;l.position.x=x;dr.add(l);}
  tandan(dr,[[-.5,-.35,.1,.2,1],[.05,-.3,-.15,.2,2],[.5,-.36,.05,.2,3]]);dr.position.set(-.55,1.15,-.1);isi.add(dr);lepas(dr);for(const x of [-1.35,.25])for(const z of [-.5,.3])kaki(x,z,.65);
  const r=acak(3),br=[];for(let i=0;i<60;i++)br.push([-.55+(r()-.5)*1.7,.05+r()*.07,-.1+(r()-.5)*.8,.05]);sebar(isi,new T.SphereGeometry(1,8,6),bahan({color:'#d4541e',roughness:.4}),br);
  const ks=tangki(.42,1.15,'#c9cfca');ks.position.set(2.35,.35,-.1);isi.add(ks);const ps=kotak(.95,.36,.7,'#d08a2c');ps.position.set(2.35,.19,-.1);ps.castShadow=true;isi.add(ps);
  const pip=tabung(.045,.045,1.5,'#d08a2c',{sisi:10});pip.rotation.z=Math.PI/2;pip.position.set(3.45,.3,-.1);isi.add(pip);
  const tk=new T.Mesh(new T.CylinderGeometry(.85,.85,1.5,40,1,true),bahan({color:'#dfe9ee',transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false})),mn=tabung(.8,.8,1,'#e0701f',{sisi:40,b:{roughness:.2}}),as=tabung(.88,.88,.08,'#9da8a1',{sisi:40});
  tk.position.set(5.2,.82,-.1);as.position.set(5.2,.05,-.1);isi.add(tk,mn,as);
  const tl=papan(P,[['Rebus','Sterilise',-3.7,2.55,0],['Rontok','Strip',-.55,2.3,0],['Peras','Press',2.35,2.2,0],['Minyak','Oil',5.2,2.15,0]],.24,.95);
  return Object.assign(P,{ayun:.1,sudut:-.03,bidik:(q,a)=>bidik(q,a,{lebar:W,tinggi:4,y:1,tunduk:.24,dalam:.9}),gerak(dt,w){uap(w*1.6);dr.rotation.x=w*1.3;const h=.35+.95*halus(0,1,(w%12)/10)*halus(12,11.4,w%12);mn.scale.y=h;mn.position.set(5.2,.08+h/2,-.1);ps.position.y=.19+Math.sin(w*7)*.008;tl();}});
}

function tebal(){
  const P=pentas(9.4,2.4,2048),isi=P.isi,N=[[.55,'50 sampai 100 cm','50 to 100 cm'],[1.05,'1 sampai 2 m','1 to 2 m'],[1.6,'2 sampai 3 m','2 to 3 m'],[2.2,'Di atas 3 m','Over 3 m']],tl=[],r=acak(4);
  N.forEach(([g,a,b],i)=>{
    const x=-3.45+i*2.3;
    lahan(isi.add(new T.Group())&&isi.children[isi.children.length-1],{w:2.05,d:1.9,nx:20,nz:18,h:()=>0,dasar:-2.7,lapis:[[.07,'#5d8a3f','#4f7a35'],[g,'#3a281d','#48332a'],[99,'#a9a391','#989280']],warna:()=>rona(['#8fb26f','#84a763','#9abb78'][r()*3|0])});
    isi.children[isi.children.length-1].position.x=x;
    tanam(isi,[[x,0,0]],true,1.15,geoSawit(20,12,5+i,{tinggi:.6}));
    tl.push([a,b,x,-g/2-.03,1.02]);
  });
  const f=papan(P,tl,.14,.6);
  return Object.assign(P,{ayun:.14,sudut:-.06,bidik:(k,q)=>bidik(k,q,{lebar:9.5,tinggi:4.9,y:-.85,tunduk:.14,dalam:1}),gerak(){f();}});
}

function pasang(){
  const W=14,D=3.4,P=pentas(W,D,2048),isi=P.isi,r=acak(7),T0=[rona('#8fb26f'),rona('#84a763'),rona('#9abb78')],lp=rona('#6b5140');
  const h=x=>x<-5?-1.1+halus(-5.9,-5,x)*.55:campur(-.55,.75,halus(-5,6.5,x)*.5+(x+5)/11.5*.5);
  lahan(isi,{w:W,d:D,nx:180,nz:40,h:x=>h(x),dasar:-1.7,lapis:[[.06,'#5d8a3f','#4f7a35'],[99,'#3a281d','#48332a']],warna:(x,z,y)=>rona('#000').copy(T0[r()*3|0]).lerp(lp,halus(-.25,-.6,y))});
  const a=new T.Mesh(new T.BoxGeometry(W-.02,1,D-.02),new T.MeshBasicMaterial({color:'#4f9fd6',transparent:true,opacity:.5,depthWrite:false}));isi.add(a);
  const LT=[];for(const x of [-3.9,-2.6,-.9,.5,2.1,3.4,4.9,6.1])for(const z of [-1,.55])LT.push([x+(z>0?.3:0),h(x+(z>0?.3:0))-.02,z]);tanam(isi,LT,false,.95);
  const tl=papan(P,[['A','A',-3.5,1.35,.2],['B','B',-.2,1.65,.2],['C','C',2.8,1.95,.2],['D','D',5.5,2.2,.2],['Sungai','River',-6.15,.3,.2]],.28,1);
  return Object.assign(P,{ayun:.1,sudut:-.05,bidik:(k,q)=>bidik(k,q,{lebar:14.2,tinggi:4.5,y:.25,tunduk:.28,dalam:1}),gerak(dt,w){const s=Math.sin(w*.55),y=-.34+s*.28+Math.max(0,Math.sin(w*.1375))*.16;const g=y+1.68;a.scale.y=g;a.position.y=y-g/2;tl();}});
}

export const LANJUT={buah,kumbang,umur,'hujan-cukup':()=>langit(true),kemarau:()=>langit(false),taksir,olah,tebal,pasang};
