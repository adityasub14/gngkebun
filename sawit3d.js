import * as T from './three-mini.js';

const TAU=Math.PI*2,EMAS=Math.PI*(3-Math.sqrt(5));
const batas=(v,a,b)=>Math.min(b,Math.max(a,v));
const campur=(a,b,t)=>a+(b-a)*t;
const halus=(a,b,x)=>{const t=batas((x-a)/(b-a),0,1);return t*t*(3-2*t);};

function acak(benih){
  let a=benih>>>0;
  return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
}

function kurva(titik,x){
  for(let i=1;i<titik.length;i++)if(x<=titik[i][0]){
    const [x0,y0]=titik[i-1],[x1,y1]=titik[i];
    return campur(y0,y1,halus(0,1,(x-x0)/(x1-x0)));
  }
  return titik[titik.length-1][1];
}

function warnai(geo,fn){
  const p=geo.attributes.position,w=new Float32Array(p.count*3),v=new T.Vector3(),c=new T.Color();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);fn(v,c,i);w[i*3]=c.r;w[i*3+1]=c.g;w[i*3+2]=c.b;}
  geo.setAttribute('color',new T.Float32BufferAttribute(w,3));
  return geo;
}

function gabung(daftar){
  const pos=[],nor=[],war=[],uv=[],idx=[];
  let awal=0;
  for(const g of daftar){
    const n=g.attributes.position.count;
    pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array);war.push(...g.attributes.color.array);
    if(g.attributes.uv)uv.push(...g.attributes.uv.array);else for(let i=0;i<n;i++)uv.push(0,0);
    if(g.index)for(const i of g.index.array)idx.push(i+awal);else for(let i=0;i<n;i++)idx.push(i+awal);
    awal+=n;
  }
  const h=new T.BufferGeometry();
  h.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  h.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  h.setAttribute('color',new T.Float32BufferAttribute(war,3));
  h.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  h.setIndex(idx);
  return h;
}

function teksturKulit(){
  const k=document.createElement('canvas');k.width=128;k.height=128;
  const c=k.getContext('2d'),r=acak(7);
  c.fillStyle='#fff';c.fillRect(0,0,128,128);
  for(let i=0;i<150;i++){
    const a=.05+r()*.16;
    c.strokeStyle='rgba(60,18,8,'+a+')';c.lineWidth=.6+r()*1.8;
    const x=r()*128,y=r()*128,l=8+r()*34;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*5,y+l);c.stroke();
  }
  for(let i=0;i<34;i++){
    c.fillStyle='rgba(38,12,6,'+(.18+r()*.4)+')';
    c.beginPath();c.ellipse(r()*128,r()*128,.6+r()*1.7,.8+r()*2.6,r()*3,0,TAU);c.fill();
  }
  const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  return t;
}

function bahan(opsi,potong){
  const m=new T.MeshStandardMaterial({vertexColors:true,...opsi});
  m.onBeforeCompile=s=>{
    s.uniforms.uPotong=potong.batas;s.uniforms.uArah=potong.arah;s.uniforms.uTepi=potong.tepi;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLokal;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLokal=transformed;\n#ifdef USE_INSTANCING\nvLokal=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLokal;uniform float uPotong;uniform float uArah;uniform vec3 uTepi;')
      .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat goyang=.07*sin(vLokal.x*9.+vLokal.y*5.)+.06*sin(vLokal.z*11.-vLokal.x*4.)+.03*sin(vLokal.x*31.+vLokal.z*27.);\nfloat jarak=(uPotong+goyang-vLokal.y)*uArah;\nif(jarak<0.)discard;')
      .replace('#include <opaque_fragment>','outgoingLight+=uTepi*(1.-smoothstep(0.,.11,jarak));\n#include <opaque_fragment>');
  };
  return m;
}

const potongBaru=(arah,warna)=>({batas:{value:arah>0?9:-9},arah:{value:arah},tepi:{value:new T.Color(warna)}});

function bentukBuah(halusnya){
  const garis=[[0,-.62],[.1,-.6],[.24,-.5],[.36,-.32],[.43,-.08],[.425,.14],[.36,.36],[.26,.5],[.15,.585],[.085,.615],[.075,.65],[.1,.69],[.05,.7],[0,.685]];
  const badan=new T.LatheGeometry(garis.map(p=>new T.Vector2(p[0],p[1])),halusnya);
  warnai(badan,(v,c)=>{
    const dalam=halus(-.55,.12,v.y),ujung=halus(.36,.6,v.y);
    c.setRGB(1,1,1).multiplyScalar(campur(.16,1,dalam));
    c.lerp(new T.Color(.09,.05,.045),ujung*.94);
  });
  const bagian=[badan];
  for(let i=0;i<3;i++){
    const g=new T.CylinderGeometry(.008,.034,.17,4,1);
    g.translate(0,.085,0);g.rotateZ(-1.05);g.translate(.03,.67,0);g.rotateY(i*TAU/3+.4);
    bagian.push(warnai(g,(v,c)=>c.setRGB(.035,.02,.016)));
  }
  return gabung(bagian);
}

function bentukDuri(){
  const ruas=5,pos=[],war=[],idx=[],c=new T.Color();
  for(let i=0;i<=ruas;i++){
    const t=i/ruas,l=.115*Math.pow(1-t,.7)*(1-.35*Math.exp(-t*6)),z=t*t*.42,y=t;
    pos.push(-l,y,z,0,y,z+l*.55,l,y,z);
    c.setRGB(campur(.2,.52,t),campur(.1,.31,t),campur(.035,.105,t)).multiplyScalar(t>.9?.55:1);
    const g=c.clone().multiplyScalar(.7);
    war.push(g.r,g.g,g.b,c.r,c.g,c.b,g.r,g.g,g.b);
    if(i<ruas){const a=i*3;idx.push(a,a+1,a+3,a+1,a+4,a+3,a+1,a+2,a+4,a+2,a+5,a+4);}
  }
  const h=new T.BufferGeometry();
  h.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  h.setAttribute('color',new T.Float32BufferAttribute(war,3));
  h.setIndex(idx);h.computeVertexNormals();
  return h;
}

const warnaBuah=(r,gelap)=>{
  const c=new T.Color();
  if(gelap)c.setRGB(campur(.045,.17,r()),campur(.004,.009,r()),campur(.007,.012,r()));
  else c.setRGB(campur(.78,.98,r()),campur(.055,.15,r()),campur(.006,.014,r()));
  return c;
};

export function buatTandan(kulit){
  const r=acak(21),grup=new T.Group(),potong=potongBaru(1,'#ff7a1c');
  const profil=y=>{
    const t=(y+1.3)/2.6;
    return 1.03*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*t-1),2.35)),.56)*(1.15-.5*t);
  };
  const n=212,luas=[0],langkah=300;
  for(let i=1;i<=langkah;i++){
    const y0=-1.3+2.6*(i-1)/langkah,y1=-1.3+2.6*i/langkah,a=profil(y0),b=profil(y1);
    luas.push(luas[i-1]+(a+b)/2*Math.hypot(y1-y0,b-a));
  }
  const titik=[];
  let k=0;
  for(let i=0;i<n;i++){
    const s=(i+.5)/n*luas[langkah];
    while(luas[k+1]<s)k++;
    const y=-1.3+2.6*(k+(s-luas[k])/(luas[k+1]-luas[k]))/langkah,j=profil(y),d=(profil(y+.01)-profil(y-.01))/.02,a=i*EMAS;
    const nor=new T.Vector3(Math.cos(a),-d,Math.sin(a)).normalize();
    titik.push({p:new T.Vector3(Math.cos(a)*j,y,Math.sin(a)*j),nor});
  }
  const buah=new T.InstancedMesh(bentukBuah(16),bahan({map:kulit,roughness:.27,metalness:0,envMapIntensity:1.15},potong),n);
  const o=new T.Object3D(),atas=new T.Vector3(0,1,0),q=new T.Quaternion();
  titik.forEach((t,i)=>{
    const arah=t.nor.clone().add(new T.Vector3((r()-.5)*.24,.1+(r()-.5)*.2,(r()-.5)*.24)).normalize();
    o.quaternion.setFromUnitVectors(atas,arah);
    o.quaternion.multiply(q.setFromAxisAngle(atas,r()*TAU));
    const s=.322*campur(.93,1.1,r())*campur(1,.88,halus(.6,1.3,Math.abs(t.p.y)));
    o.scale.set(s*1.06,s*1.13,s*1.06);
    o.position.copy(t.p).addScaledVector(t.nor,-.06+r()*.05);
    o.updateMatrix();buah.setMatrixAt(i,o.matrix);
    const g=t.p.y+.1*Math.sin(Math.atan2(t.p.z,t.p.x)*2)+(r()-.5)*.22;
    const gelap=g<-.05||(g>.93&&r()<.62);
    buah.setColorAt(i,warnaBuah(r,gelap));
  });
  const m=150,duri=new T.InstancedMesh(bentukDuri(),bahan({roughness:.72,side:T.DoubleSide},potong),m);
  for(let i=0;i<m;i++){
    const u=Math.floor((i+r()*.6)/m*(n-9)),a=titik[u],b=titik[Math.min(n-1,u+(r()<.5?5:8))];
    const p=a.p.clone().add(b.p).multiplyScalar(.5),nor=a.nor.clone().add(b.nor).normalize();
    const arah=nor.clone().add(new T.Vector3((r()-.5)*1.3,(r()-.5)*1.3+.18*Math.sign(p.y),(r()-.5)*1.3)).normalize();
    o.quaternion.setFromUnitVectors(atas,arah);
    o.quaternion.multiply(q.setFromAxisAngle(atas,r()*TAU));
    const l=campur(.36,.6,r());
    o.scale.set(l*campur(.75,1.25,r()),l,l);
    o.position.copy(p).addScaledVector(nor,-.1);
    o.updateMatrix();duri.setMatrixAt(i,o.matrix);
    duri.setColorAt(i,new T.Color().setScalar(campur(.7,1.25,r())));
  }
  const inti=new T.LatheGeometry(Array.from({length:19},(_,i)=>{const y=-1.24+2.48*i/18;return new T.Vector2(Math.max(0,profil(y)-.13),y);}),24);
  warnai(inti,(v,c)=>c.setRGB(.035,.016,.01));
  grup.add(buah,duri,new T.Mesh(inti,bahan({roughness:1,envMapIntensity:.2},potong)));
  return {grup,potong,tinggi:3.1};
}

function bentukSisik(){
  const p=[[0,-.62,0],[.56,0,0],[0,.74,.06],[-.56,0,0],[0,.3,.4]],w=[[.02,.008,.008],[.075,.032,.018],[.4,.21,.075],[.075,.032,.018],[.07,.024,.023]];
  const muka=[[0,1,4],[1,2,4],[2,3,4],[3,0,4]],pos=[],war=[];
  for(const f of muka)for(const i of f){pos.push(...p[i]);war.push(...w[i]);}
  const h=new T.BufferGeometry();
  h.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  h.setAttribute('color',new T.Float32BufferAttribute(war,3));
  h.computeVertexNormals();
  return h;
}

const tebalJari=t=>.137*Math.pow(Math.max(0,1-Math.pow(t,3)),.6)*campur(.6,1,halus(0,.3,t));

function isiJari(j,r,sisik,saring){
  const a=new T.Vector3(),b=new T.Vector3(),tg=new T.Vector3(),sx=new T.Vector3(),sz=new T.Vector3(),nor=new T.Vector3(),m=new T.Matrix4(),y=new T.Vector3(),x=new T.Vector3();
  const keliling=13,baris=Math.round(j.panjang/.043);
  for(let i=0;i<baris;i++){
    const t=(i+.5)/baris*.915;
    j.jalur(t,a);j.jalur(Math.min(1,t+.01),b);tg.subVectors(b,a).normalize();
    sx.crossVectors(tg,Math.abs(tg.z)<.9?new T.Vector3(0,0,1):new T.Vector3(1,0,0)).normalize();sz.crossVectors(sx,tg).normalize();
    const g=tebalJari(t)*j.gemuk;
    for(let k=0;k<keliling;k++){
      const s=(k+(i%2)*.5)/keliling*TAU+i*.05;
      nor.copy(sx).multiplyScalar(Math.cos(s)).addScaledVector(sz,Math.sin(s));
      const px=a.x+nor.x*g,py=a.y+nor.y*g,pz=a.z+nor.z*g;
      if(saring&&!saring(px,py,pz,nor,t))continue;
      y.copy(tg).addScaledVector(nor,.1).normalize();x.crossVectors(y,nor).normalize();
      const z=new T.Vector3().crossVectors(x,y);
      const lebar=g*TAU/keliling*1.06,u=campur(.95,1.08,r());
      m.makeBasis(x.clone().multiplyScalar(lebar*u),y.clone().multiplyScalar(.074*u),z.multiplyScalar(.05));
      m.setPosition(px,py,pz);
      sisik.push({m:m.clone(),t,g:campur(.72,1.22,r())});
    }
  }
}

function warnaSisik(s,c){
  const pangkal=1-halus(.02,.26,s.t);
  return c.setRGB(campur(1,3.4,pangkal),campur(1,3.9,pangkal),campur(1,2.4,pangkal)).multiplyScalar(s.g);
}

function jadikanSisik(sisik,mat){
  const mesh=new T.InstancedMesh(bentukSisik(),mat,sisik.length),c=new T.Color();
  sisik.forEach((s,i)=>{mesh.setMatrixAt(i,s.m);mesh.setColorAt(i,warnaSisik(s,c));});
  return mesh;
}

function batangJari(j){
  const pos=[],nor=[],war=[],idx=[],a=new T.Vector3(),b=new T.Vector3(),tg=new T.Vector3(),sx=new T.Vector3(),sz=new T.Vector3(),n=new T.Vector3(),c=new T.Color(),ruas=28,sisi=9;
  for(let i=0;i<=ruas;i++){
    const t=i/ruas;
    j.jalur(t,a);j.jalur(t+.01,b);tg.subVectors(b,a).normalize();
    sx.crossVectors(tg,Math.abs(tg.z)<.9?new T.Vector3(0,0,1):new T.Vector3(1,0,0)).normalize();sz.crossVectors(sx,tg).normalize();
    const ujung=halus(.86,.93,t),g=(t>.89?campur(tebalJari(.89)*.93,.008,Math.pow((t-.89)/.11,1.15)):tebalJari(t)*.95)*j.gemuk;
    c.setRGB(campur(.02,.43,ujung),campur(.009,.17,ujung),campur(.007,.1,ujung)).multiplyScalar(t>.985?.45:1);
    for(let k=0;k<=sisi;k++){
      const s=k/sisi*TAU;n.copy(sx).multiplyScalar(Math.cos(s)).addScaledVector(sz,Math.sin(s));
      pos.push(a.x+n.x*g,a.y+n.y*g,a.z+n.z*g);nor.push(n.x,n.y,n.z);war.push(c.r,c.g,c.b);
      if(i<ruas&&k<sisi){const p=i*(sisi+1)+k;idx.push(p,p+1,p+sisi+1,p+1,p+sisi+2,p+sisi+1);}
    }
  }
  const h=new T.BufferGeometry();
  h.setAttribute('position',new T.Float32BufferAttribute(pos,3));h.setAttribute('normal',new T.Float32BufferAttribute(nor,3));h.setAttribute('color',new T.Float32BufferAttribute(war,3));h.setIndex(idx);
  return h;
}

export function buatBunga(){
  const r=acak(5),grup=new T.Group(),potong=potongBaru(1,'#c9d84a'),jari=[];
  const lingkar=[[11,.485,1.6,-1.12,0],[8,.33,1.92,-1.06,.3],[4,.15,2.15,-1,.1]];
  for(const [n,jarak,panjang,dasar,geser] of lingkar)for(let i=0;i<n;i++){
    const a=(i+geser)/n*TAU+(r()-.5)*.12,l=panjang*campur(.8,1.13,r()),jr=jarak*campur(.93,1.1,r()),putar=(r()-.5)*.22,lengkung=(r()-.5)*.09,ca=Math.cos(a),sa=Math.sin(a);
    const jalur=(t,v)=>{
      const keluar=jr*kurva([[0,.4],[.42,1.1],[.75,1.1],[1.02,.9]],t),b=a+putar*t+lengkung*Math.sin(t*5);
      return v.set(Math.cos(b)*keluar,dasar+l*t,Math.sin(b)*keluar);
    };
    jari.push({jalur,panjang:l,gemuk:campur(.94,1.08,r()),ca,sa,luar:jarak});
  }
  const sisik=[];
  for(const j of jari)isiJari(j,r,sisik,(x,y,z,nor,t)=>{
    if(t>.62)return true;
    return nor.x*j.ca+nor.z*j.sa>(j.luar>.4?-.45:j.luar>.3?-.1:.1);
  });
  grup.add(jadikanSisik(sisik,bahan({roughness:.5,flatShading:true,envMapIntensity:.95},potong)));
  grup.add(new T.Mesh(gabung(jari.map(batangJari)),bahan({roughness:.62},potong)));
  const kuncup=new T.SphereGeometry(1,8,6);
  warnai(kuncup,(v,c)=>c.setRGB(.5,.27,.075).lerp(new T.Color(.2,.045,.03),halus(.35,1,v.y)));
  const nk=74,km=new T.InstancedMesh(kuncup,bahan({roughness:.5},potong),nk),o=new T.Object3D(),atas=new T.Vector3(0,1,0);
  for(let i=0;i<nk;i++){
    const a=i*EMAS,t=i/nk,jr=campur(.22,.36,Math.pow(t,.7));
    o.position.set(Math.cos(a)*jr,campur(-1.3,-.86,t)+(r()-.5)*.05,Math.sin(a)*jr);
    o.quaternion.setFromUnitVectors(atas,new T.Vector3(Math.cos(a)*.6,1,Math.sin(a)*.6).normalize());
    const s=campur(.03,.052,r());o.scale.set(s,s*1.9,s);o.updateMatrix();km.setMatrixAt(i,o.matrix);
    km.setColorAt(i,new T.Color().setScalar(campur(.75,1.25,r())));
  }
  grup.add(km);
  const pelepah=new T.InstancedMesh(warnai(new T.SphereGeometry(1,12,8,0,Math.PI,0,Math.PI),(v,c)=>c.setRGB(.5,.17,.045).lerp(new T.Color(.62,.33,.11),halus(-.6,.5,v.y))),bahan({roughness:.55,side:T.DoubleSide},potong),7);
  for(let i=0;i<7;i++){
    const a=i/7*TAU+.3;
    o.position.set(Math.sin(a)*.2,-1.34+(i%3)*.05,Math.cos(a)*.2);o.rotation.set(.22,a,(r()-.5)*.3,'YXZ');
    o.scale.set(.15,campur(.17,.3,r()),.09);o.updateMatrix();pelepah.setMatrixAt(i,o.matrix);
  }
  grup.add(pelepah);
  const tangkai=new T.LatheGeometry([[0,-1.72],[.165,-1.72],[.185,-1.69],[.19,-1.5],[.2,-1.36],[.3,-1.2],[.3,-1.02],[0,-.95]].map(p=>new T.Vector2(p[0],p[1])),20);
  warnai(tangkai,(v,c)=>c.setRGB(.5,.33,.15).multiplyScalar(campur(.8,1.05,halus(-1.72,-1.3,v.y))));
  grup.add(new T.Mesh(tangkai,bahan({roughness:.8},potong)));
  return {grup,potong,tinggi:3.1};
}

export function buatButir(kulit,gelap,benih){
  const r=acak(benih),potong=potongBaru(1,'#000'),g=bentukBuah(22),c=warnaBuah(r,gelap),mat=bahan({map:kulit,roughness:.25,envMapIntensity:1.15},potong);
  mat.color.copy(c);
  return new T.Mesh(g,mat);
}

export function buatJari(benih){
  const r=acak(benih),potong=potongBaru(1,'#000'),grup=new T.Group(),sisik=[];
  const j={panjang:1.25,gemuk:1,jalur:(t,v)=>v.set(Math.sin(t*2.2)*.12,-.62+1.25*t,0)};
  isiJari(j,r,sisik);
  grup.add(jadikanSisik(sisik,bahan({roughness:.5,flatShading:true},potong)),new T.Mesh(batangJari(j),bahan({roughness:.6},potong)));
  return grup;
}

export function studio(render){
  const s=new T.Scene(),lampu=(w,k,x,y,z,l,t)=>{const m=new T.Mesh(new T.PlaneGeometry(l,t),new T.MeshBasicMaterial({color:new T.Color(w).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};
  s.add(new T.Mesh(new T.SphereGeometry(20,16,12),new T.MeshBasicMaterial({color:new T.Color(.13,.13,.115),side:T.DoubleSide})));
  lampu('#fff6e6',9,-5,6,6,4,5);lampu('#eaf5ff',4.5,8,2,3,2.5,8);lampu('#ffd9a8',5,3,4,-8,7,3);lampu('#dfffe0',1.6,-9,-2,-2,4,6);lampu('#ffffff',2.2,0,10,0,8,8);
  const p=new T.PMREMGenerator(render),h=p.fromScene(s,.03).texture;p.dispose();
  return h;
}

export function siapkan(kanvas){
  const render=new T.WebGLRenderer({canvas:kanvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  render.toneMapping=T.NeutralToneMapping;render.toneMappingExposure=1.05;render.setClearColor(0,0);
  const adegan=new T.Scene();adegan.environment=studio(render);adegan.environmentIntensity=.8;
  const utama=new T.DirectionalLight('#fff1dc',2.6);utama.position.set(-4,6,7);
  const tepi=new T.DirectionalLight('#ffc78a',1.8);tepi.position.set(6,3,-5);
  adegan.add(utama,tepi,new T.HemisphereLight('#f4ffe9','#20150c',.35));
  return {render,adegan,kamera:new T.PerspectiveCamera(30,1,.1,100),kulit:teksturKulit()};
}

export {T,TAU,batas,campur,halus,acak};
