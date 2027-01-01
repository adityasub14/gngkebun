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

function geoSawit(pelepah,pasang,benih){
  const r=acak(benih),k=new Rakit(),coklat=rona('#8a6a4a'),tua=rona('#6b4f36'),pangkal=rona('#1f5a2b'),ujung=rona('#74ae45'),muda=rona('#a3cb58');
  const tinggi=.62,sisi=7;
  for(let y=0;y<4;y++){
    const a=y/4*tinggi,b=(y+1)/4*tinggi,ra=.07-.012*y/4+(y===0?.018:0),rb=.07-.012*(y+1)/4;
    for(let i=0;i<sisi;i++){
      const u=i/sisi*TAU,v=(i+1)/sisi*TAU;
      k.empat([Math.cos(u)*ra,a,Math.sin(u)*ra],[Math.cos(u)*rb,b,Math.sin(u)*rb],[Math.cos(v)*rb,b,Math.sin(v)*rb],[Math.cos(v)*ra,a,Math.sin(v)*ra],y%2?coklat:tua);
    }
  }
  const mulai=k.p.length/3;
  for(let i=0;i<pelepah;i++){
    const lapis=i/pelepah,arah=i*2.39996+r()*.25,naik=campur(1.18,.12,lapis),pjg=campur(.5,.7,Math.sin(lapis*2.4))*(.93+r()*.14),jatuh=campur(.3,.52,lapis);
    const cx=Math.cos(arah),cz=Math.sin(arah);
    const titik=t=>[cx*Math.cos(naik)*pjg*t,tinggi+.02+Math.sin(naik)*pjg*t-jatuh*t*t,cz*Math.cos(naik)*pjg*t].map((q,j)=>j===1?q:q+(j?cz:cx)*pjg*.16*t*t);
    const wl=lapis<.25?muda:ujung;
    for(let j=0;j<pasang;j++){
      const t=.14+.86*(j+.5)/pasang,l=.25*Math.pow(Math.sin(Math.PI*(.16+.78*t)),.8)*pjg/.6,a=titik(Math.max(0,t-.52/pasang)),b=titik(Math.min(1,t+.46/pasang)),m=titik(t);
      const w=rona('#000').copy(pangkal).lerp(wl,t*.72+r()*.1),e=rona('#000').copy(pangkal).lerp(wl,.55+t*.45);
      for(const s of [-1,1]){
        const u=[m[0]-cz*l*s+cx*l*.5,m[1]-l*.34,m[2]+cx*l*s+cz*l*.5];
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
function tanam(induk,letak,dekat,skala){
  if(!kulitDaun){
    kulitDaun=bahan({vertexColors:true,side:T.DoubleSide,roughness:.72});
    kulitDaun.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
  }
  const g=dekat?(bentukDekat=bentukDekat||geoSawit(22,12,5)):(bentukJauh=bentukJauh||geoSawit(15,7,9));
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

function pentas(w,d,kuat){
  const a=new T.Scene(),isi=new T.Group();a.add(isi);
  a.add(new T.HemisphereLight('#f4fbff','#8a7f62',1.55));
  const s=new T.DirectionalLight('#fff3da',2.7),r=Math.hypot(w,d)/2;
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

const wadah=[...document.querySelectorAll('[data-tiga]')];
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
  if(++ulang>6){mati=true;return;}
  try{mesin.dispose();nyalakan();}catch(e){mati=true;return;}
  hilang=false;daftar.forEach(s=>{s.kotor=true;if(s.a)s.a.adegan.traverse(o=>{if(o.isLight&&o.shadow)o.shadow.needsUpdate=true;});});
}
const daftar=wadah.map((el,i)=>{
  const k=document.createElement('canvas'),s={el,k,c:null,a:null,w:i*3,kotor:true,pacu:0,tekan:false,tampak:false,lalu:0,gagal:false};
  k.className='tiga-kanvas';k.setAttribute('aria-hidden','true');el.append(k);return s;
});
function rakit(s){
  s.a=BUAT[s.el.dataset.tiga]();s.c=s.k.getContext('2d');s.sudut=s.a.sudut;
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
    if(!s.a){if(baru)continue;baru=true;try{rakit(s);}catch(e){s.gagal=true;continue;}}
    const dt=s.lalu?Math.min(.12,(t-s.lalu)/1000):.033;s.lalu=t;
    lukis(s,dt);
  }
  if(baru)lewati=4;
  if(lewati>0)lewati--;
  else if(ms<1500){berat+=ms;if(++hitung>=20){const r=berat/hitung;berat=hitung=0;if(r>52){if(rasio>1)rasio=Math.max(1,rasio*.75);else giliran=true;}}}
  requestAnimationFrame(putaran);
}
function bangun(){if(hilang&&!mati&&!document.hidden)pulihkan();if(!jalan&&!mati&&!hilang&&daftar.some(s=>s.tampak)){jalan=true;akhir=0;requestAnimationFrame(putaran);}}

try{nyalakan();}catch(e){mati=true;}
if(!mati){
  const o=new IntersectionObserver(d=>{d.forEach(x=>{const s=daftar.find(q=>q.el===x.target);s.tampak=x.isIntersecting;if(s.tampak)s.kotor=true;});bangun();},{rootMargin:'120px 0px'});
  wadah.forEach(w=>o.observe(w));
  addEventListener('resize',()=>{daftar.forEach(s=>{s.kotor=true;});bangun();});
  document.addEventListener('visibilitychange',bangun);addEventListener('pageshow',bangun);
}else daftar.forEach(s=>s.k.remove());

const model=document.getElementById('model');
if(model){
  const tombol=[...model.querySelectorAll('[data-ragam]')],ket=[...model.querySelectorAll('[data-ket]')],s=daftar.find(q=>q.el.dataset.tiga==='kebun');
  tombol.forEach(b=>b.addEventListener('click',()=>{
    const n=b.dataset.ragam;
    tombol.forEach(q=>q.setAttribute('aria-pressed',String(q===b)));ket.forEach(q=>{q.hidden=q.dataset.ket!==n;});
    if(mati)return;
    s.ragam=n;if(s.a)s.a.ragam(n);s.kotor=true;bangun();
  }));
  if(mati)model.querySelector('.model-pilih').hidden=true;
}
