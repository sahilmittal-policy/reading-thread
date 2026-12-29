{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),root=document.body;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,N=14,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const LEA=['#8e2432','#24594a','#64303f','#2f4668','#96571f','#74303f','#45434f','#3f6733','#2e6070','#9a661f','#4a3357','#7a2f20','#1f645d','#84452f'];
const W0='https://commons.wikimedia.org/wiki/File:';
const P=[['stone','Stonehenge, about 1895','Photochrom print, Library of Congress','Stonehenge,_near_Salisbury,_England-LCCN2002708089.jpg'],
['loom','Power looms in a cotton mill, 1835','Drawn by T. Allom, engraved by J. Tingle','Baines_1835-Weaving_Shed.png'],
['barricade','A barricade in the Paris Commune, 1871','Photographer unknown','Barricade_Voltaire_Lenoir_Commune_Paris_1871.jpg'],
['opium','The opium store at Patna','Lithograph after W.S. Sherwill, Wellcome Collection','A_busy_stacking_room_in_the_opium_factory_at_Patna,_India._L_Wellcome_V0019154.jpg'],
['steel','Jones and Laughlin steel mills, Pittsburgh','Library of Congress','Jones_and_Laughlin_steel_mills,_Pittsburgh,_Pa._(det.4a10414).tif'],
['women','Shirtwaist strikers, 1909','Photographer unknown','Six_Shirtwaist_Strike_women_1909.jpg'],
['press','Press room of the Richmond Planet','Library of Congress','Press_room_of_the_Planet_newspaper,_Richmond,_Virginia_LCCN90706966.jpg'],
['delta','The Sundarbans from space','NASA','Sundarbans.jpg'],
['eniac','Changing a tube in the ENIAC computer','M. Weik, US Army','ENIAC-changing_a_tube.jpg'],
['parel','Parel station, Bombay, about 1900','Photographer unknown','Parel_Railway_Station_c_1900.jpg'],
['sanchi','The Buddhist stupas at Sanchi','Watercolour by F.C. Maisey','General_view_of_the_Stupas_at_Sanchi.jpg'],
['folio','Maitreya, manuscript from Bengal, 1100s','Metropolitan Museum of Art','12th_century_Bodhisattva_Maitreya_art_from_a_page_of_an_Ashtasahasrika_Prajnaparamita_(Perfection_of_Wisdom)_manuscript_of_Bengal_-_MET_DP238215_(cropped).jpg'],
['madura','The great temple at Madurai','Linnaeus Tripe','Linnaeus_Tripe_-_Madura._The_Great_Pagoda,_Mootoo_Alaghur_and_East_Gopurum_from_Tank_-_Google_Art_Project.jpg'],
['patiala','Qila Mubarak, Patiala','Journojp, CC BY-SA 4.0, cropped','Qila_Mubarak,_Patiala.jpg']];
let D,B,S={},cur=-1,lit='',chart=false,R3=null,moth=-1;
const LS='reading-thread-v1',stat=i=>S[B[i].id]?.status||B[i].status||'To read',note=i=>S[B[i].id]?.note||'',nRead=t=>B.reduce((n,b,i)=>n+((t==null||b.t===t)&&stat(i)==='Read'),0);
const num=s=>String(s??'').split(/(\d+)/).map((x,k)=>k%2?`<span class="n">${x}</span>`:esc(x)).join('');
const IMG=n=>'img/'+n+'.jpg';
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* saving: this browser first, then progress.json in the repo (js/sync.js) */
const say=t=>{const m=$('msg');if(m)m.textContent=t};
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch{}};
const change=(i,o)=>{const id=B[i].id;S[id]={...S[id],status:stat(i),note:note(i),...o};if(o.status)S[id].at=Date.now();keep();if(o.status)Sync.changed();else say('Note saved in this browser')};
function store(){try{S=JSON.parse(localStorage.getItem(LS))||{}}catch{S={}}paint();
  Sync.init({get:()=>S,ids:new Set(B.map(b=>b.id)),apply(m){for(const id in m)S[id]={...S[id],...m[id]};keep();paint();if(cur>=0)segs()},tell(t){say(t);const e=$('syn');if(e)e.textContent=t}})}
const LIT={'Quick reads':i=>B[i].eff==='Quick','Fiction':i=>B[i].form==='Fiction','Good first books':i=>B[i].pri==='Start here','Not read yet':i=>stat(i)!=='Read','Easier ways in':i=>B.some(x=>x.pre.includes(i))};
const isLit=i=>!lit||LIT[lit](i);
function paint(){const n=nRead();$('prog').innerHTML=n+' of '+B.length+' read';moth=(D.next.find(([i])=>stat(i)==='To read')||[B.findIndex((b,i)=>stat(i)==='To read')])[0];R3?.sync();caption(true)}

/* ---------- the room ---------- */
function room(){
  const T=THREE,R=12,phone=innerWidth<620,ren=new T.WebGLRenderer({canvas:$('room'),antialias:true,powerPreference:'high-performance'});
  ren.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.6:2));ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.25;
  const sc=new T.Scene;sc.background=new T.Color('#060b09');sc.fog=new T.FogExp2('#08110e',.021);
  const cam=new T.PerspectiveCamera(52,1,.1,80);cam.rotation.order='YXZ';
  const tex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
  const wood=(a,b)=>(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<170;i++){g.strokeStyle=b;g.globalAlpha=.08+rnd()*.25;g.lineWidth=.6+rnd()*2;const x=rnd()*w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd()*16-8,h*.3,x+rnd()*16-8,h*.6,x+rnd()*8-4,h);g.stroke()}g.globalAlpha=1};
  const M=(o)=>{const m=new T.MeshStandardMaterial({roughness:.62,metalness:0,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear();return m};
  const mWood=M({map:tex(256,512,wood('#5a3020','#1c0b05'),1,1)}),mDark=M({map:tex(256,512,wood('#33190f','#0d0503'),1,1)}),mArch=M({color:'#43241a',roughness:.6}),mBack=M({color:'#1b3d33',roughness:.95});
  const mBrass=M({color:'#c79a4b',metalness:.75,roughness:.32,emissive:'#3a2408',emissiveIntensity:.5}),mPage=M({color:'#cdb98a',roughness:1});
  const soft=(w,h,d,q,sg=3)=>{const n=sg*2-1,g=new T.BoxGeometry(1,1,1,n,n,n),P=g.attributes.position,U=g.attributes.uv,O=g.attributes.normal,v=new T.Vector3,k=(n+1)**2;q=Math.min(q,w/2,h/2,d/2);
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const f=Math.floor(i/k),sx=Math.sign(v.x),sy=Math.sign(v.y),sz=Math.sign(v.z);v.normalize();const x=(w/2-q)*sx+v.x*q,y=(h/2-q)*sy+v.y*q,z=(d/2-q)*sz+v.z*q;P.setXYZ(i,x,y,z);O.setXYZ(i,v.x,v.y,v.z);
      f<2?U.setXY(i,.5+(f?1:-1)*z/d,.5+y/h):f<4?U.setXY(i,.5+x/w,.5+z/d):U.setXY(i,.5+(f===4?1:-1)*x/w,.5+y/h)}return g};
  const box=(p,w,h,d,x,y,z,m,q)=>{const o=new T.Mesh(soft(w,h,d,q??Math.min(.13,Math.min(w,h,d)*.42)),m);o.position.set(x,y,z);p.add(o);return o};
  /* light */
  sc.add(new T.HemisphereLight('#7f968c','#4a2414',.8));
  const lamp=new T.PointLight('#ffb468',3.1,34,1.25);lamp.position.set(0,5.4,0);sc.add(lamp);
  const hand=new T.PointLight('#ffb566',1.25,8,1.5);sc.add(hand);
  const moon=new T.DirectionalLight('#6f94b8',.28);moon.position.set(6,14,4);sc.add(moon);
  /* floor, wall, dome */
  const fl=new T.Mesh(new T.CircleGeometry(R+1.5,64),M({roughness:.45,map:tex(1024,1024,(g,w)=>{g.translate(w/2,w/2);g.fillStyle='#17120f';g.fillRect(-w,-w,2*w,2*w);
    for(let r=0;r<11;r++)for(let k=0;k<28;k++){g.fillStyle=(k+r)%2?'#2b2a25':'#100d0b';g.beginPath();g.arc(0,0,w/2-r*42,k*TAU/28,(k+1)*TAU/28);g.arc(0,0,Math.max(0,w/2-r*42-42),(k+1)*TAU/28,k*TAU/28,true);g.fill()}
    g.strokeStyle='#a5813f';g.lineWidth=4;[500,320,200].forEach(r=>{g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()});for(let k=0;k<16;k++){g.save();g.rotate(k*TAU/16);g.fillStyle=k%2?'#7a5c2a':'#a5813f';g.beginPath();g.moveTo(0,k%2?-250:-315);g.lineTo(16,-60);g.lineTo(-16,-60);g.fill();g.restore()}})}));
  fl.rotation.x=-Math.PI/2;sc.add(fl);
  const wl=new T.Mesh(new T.CylinderGeometry(R+1.1,R+1.1,16,56,1,true),M({color:'#1f4a3d',side:T.BackSide,roughness:1}));wl.position.y=8;sc.add(wl);
  const dome=new T.Mesh(new T.SphereGeometry(R+1.1,56,24,0,TAU,0,Math.PI/2),new T.MeshBasicMaterial({side:T.BackSide,fog:false,map:tex(2048,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1d3a52');q.addColorStop(.5,'#0f2230');q.addColorStop(1,'#0a1613');g.fillStyle=q;g.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){g.fillStyle=`rgba(240,220,170,${.2+rnd()*.8})`;const r=rnd()**4*2.6+.5;g.beginPath();g.arc(rnd()*w,rnd()*h*.93,r,0,TAU);g.fill()}
    for(let k=0;k<14;k++){const x=(k+.5)*w/14;g.fillStyle='#5b4420';g.fillRect(x-7,0,14,h);g.fillStyle='#b18a45';g.fillRect(x-1.5,0,3,h)}[.3,.62,.96].forEach(y=>{g.fillStyle='#8c6b33';g.fillRect(0,y*h,w,8)})})}));
  dome.position.y=12.6;sc.add(dome);
  const ring=(r,y,t)=>{const o=new T.Mesh(new T.TorusGeometry(r,t,8,90),mBrass);o.rotation.x=Math.PI/2;o.position.y=y;sc.add(o)};ring(R+.6,9.3,.09);ring(R+.95,12.5,.12);
  for(let k=0;k<5;k++){const c=new T.Mesh(new T.CylinderGeometry(.35,2.1,15,18,1,true),new T.MeshBasicMaterial({color:'#7fa4c4',transparent:true,opacity:.028,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));c.position.set(Math.sin(k*1.26)*6,8,Math.cos(k*1.26)*6);c.rotation.z=.3;c.rotation.y=k;sc.add(c)}
  /* glow sprites */
  const glowT=tex(128,128,(g,w)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,236,190,1)');q.addColorStop(.12,'rgba(255,190,90,.85)');q.addColorStop(.4,'rgba(255,130,40,.2)');q.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=q;g.fillRect(0,0,w,w)});
  const glow=(s,o=1)=>{const p=new T.Sprite(new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:o,fog:false}));p.scale.set(s,s,1);return p};
  const flT=tex(32,64,(g)=>{const q=g.createRadialGradient(16,42,1,16,40,22);q.addColorStop(0,'#fffbe6');q.addColorStop(.5,'#ffc04d');q.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=q;g.beginPath();g.moveTo(16,2);g.bezierCurveTo(32,34,30,60,16,62);g.bezierCurveTo(2,60,0,34,16,2);g.fill()});
  const flames=[];const candle=(p,x,y,z,k=1)=>{const g=new T.Group;const c=new T.Mesh(new T.CylinderGeometry(.045*k,.055*k,.24*k,10),M({color:'#e9d8ae',emissive:'#7a4a14',emissiveIntensity:.7}));c.position.y=.12*k;g.add(c);
    const f=new T.Sprite(new T.SpriteMaterial({map:flT,transparent:true,depthWrite:false,fog:false}));f.scale.set(.11*k,.22*k,1);f.position.y=.33*k;g.add(f);const w=glow(1.25*k,.6);w.position.y=.32*k;g.add(w);g.position.set(x,y,z);p.add(g);flames.push([f,w,k,rnd()*9]);return g};
  /* table, lamp, armillary sphere */
  const tb=new T.Group;sc.add(tb);const cyl=(a,b,h,y,m,s=40)=>{const o=new T.Mesh(new T.CylinderGeometry(a,b,h,s),m);o.position.y=y;tb.add(o);return o};
  cyl(2.1,2.1,.14,1.12,mWood);cyl(1.6,1.6,.02,1.2,M({color:'#1c4438',roughness:.9}));cyl(.35,.7,1.05,.53,mDark,12);
  const arm=new T.Group;arm.position.set(0,2.15,0);tb.add(arm);[[.72,0,0],[.68,1.2,.3],[.64,.5,1.3],[.6,1.57,0]].forEach(([r,a,b],k)=>{const o=new T.Mesh(new T.TorusGeometry(r,k?.018:.03,8,64),mBrass);o.rotation.set(a,b,0);arm.add(o)});arm.add(new T.Mesh(new T.SphereGeometry(.15,24,16),M({color:'#d9b25f',emissive:'#ff9a2e',emissiveIntensity:.8})));const ag=glow(1.7,.55);arm.add(ag);cyl(.03,.2,.3,1.35,mBrass,16);
  const armHit=new T.Mesh(new T.SphereGeometry(.85),new T.MeshBasicMaterial({visible:false}));armHit.position.copy(arm.position);tb.add(armHit);
  for(let k=0;k<7;k++){const a=k*.9+.4,g=new T.Group;g.position.set(Math.sin(a)*1.5,1.2,Math.cos(a)*1.5);g.rotation.y=a+rnd();tb.add(g);if(k%2)candle(g,0,0,0,1.5);else for(let j=0;j<3;j++){const o=box(g,.62-j*.05,.11,.44,0,.06+j*.115,0,M({color:LEA[(k*3+j)%14]}));o.rotation.y=rnd()*.5}}
  /* cases */
  const cases=[],mesh=[],pts=[],SH=[4.02,2.62,1.22],Z=-R,filler=[],lg=new T.TextureLoader;
  const col=new T.Color,front=Z+.47;
  const spine=(b,hue,w,h)=>tex(w,h,(g)=>{g.fillStyle=hue;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=rnd()<.5?'rgba(0,0,0,.09)':'rgba(255,225,170,.05)';g.fillRect(rnd()*w,rnd()*h,1+rnd()*5,1+rnd()*9)}
    const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(.3,'rgba(255,230,190,.13)');q.addColorStop(.7,'rgba(0,0,0,.02)');q.addColorStop(1,'rgba(0,0,0,.62)');g.fillStyle=q;g.fillRect(0,0,w,h);
    g.fillStyle='#e0b762';[14,20,52,58,h-66,h-60,h-22,h-16].forEach((y,k)=>g.fillRect(6,y,w-12,k%2?1.5:3));
    const st=b.eff==='Quick'?1:b.eff==='Medium'?2:3;g.font='17px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('✦'.repeat(st),w/2,h-41);
    g.save();g.translate(w/2,(h-10)/2);g.rotate(Math.PI/2);const L=h-146;let ls=[b.title],fs=46;const fit=()=>{g.font=fs+(/\d/.test(b.title)?'px "EB Garamond",Georgia':'px "IM Fell English",Georgia');return ls.every(l=>g.measureText(l).width<L)};
    while(!fit()&&fs>34)fs--;if(!fit()){const ws=b.title.split(' ');let k=1,best=1e9;for(let j=1;j<ws.length;j++){const d=Math.abs(ws.slice(0,j).join(' ').length-ws.slice(j).join(' ').length);if(d<best){best=d;k=j}}ls=[ws.slice(0,k).join(' '),ws.slice(k).join(' ')];fs=38;while(!fit()&&fs>15)fs--}
    g.fillStyle='#f6dc9a';g.shadowColor='#000';g.shadowBlur=3;ls.forEach((l,j)=>g.fillText(l,0,(j-(ls.length-1)/2)*fs*1.0));g.restore()});
  for(let t=0;t<N;t++){const g=new T.Group;g.rotation.y=-t*TAU/N;sc.add(g);cases.push(g);
    box(g,4.7,5.6,.1,0,3.2,Z-.5,mBack);[-1,1].forEach(s=>{box(g,.3,8.9,1.15,s*2.42,4.45,Z,mWood);box(g,.4,.35,1.3,s*2.42,.18,Z,mDark);box(g,.42,.2,1.32,s*2.42,5.75,Z,mDark);const c=new T.Mesh(new T.CylinderGeometry(.05,.05,5.1,10),mBrass);c.position.set(s*2.42,3.1,Z+.62);g.add(c)});
    box(g,4.6,1.05,1.1,0,.53,Z,mDark);[-1.12,1.12].forEach(x=>{box(g,1.95,.72,.05,x,.55,Z+.57,mWood);const k=new T.Mesh(new T.SphereGeometry(.05,12,8),mBrass);k.position.set(x*.25,.6,Z+.64);g.add(k)});
    SH.forEach(y=>box(g,4.6,.09,1.02,0,y-.05,Z,mWood));box(g,4.6,.12,1.05,0,5.5,Z,mWood);box(g,5.25,.24,1.4,0,8.95,Z,mDark);
    {const sh=new T.Shape;sh.moveTo(-2.3,0);sh.lineTo(2.3,0);sh.lineTo(2.3,-.75);sh.quadraticCurveTo(2.24,-.1,1.35,-.07);sh.lineTo(-1.35,-.07);sh.quadraticCurveTo(-2.24,-.1,-2.3,-.75);sh.closePath();const am=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:3,curveSegments:16}),mArch);am.position.set(0,5.46,Z+.4);g.add(am)}
    const pl=new T.Mesh(new T.PlaneGeometry(4.1,.56),M({transparent:true,alphaTest:.4,metalness:.35,roughness:.4,emissive:'#5c3f14',emissiveIntensity:.55,map:tex(1024,140,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,'#a87f38');q.addColorStop(.5,'#e3c27c');q.addColorStop(1,'#96702f');const rr=(a,e)=>{c.beginPath();c.moveTo(a+e,a);c.arcTo(w-a,a,w-a,h-a,e);c.arcTo(w-a,h-a,a,h-a,e);c.arcTo(a,h-a,a,a,e);c.arcTo(a,a,w-a,a,e);c.closePath()};rr(1,58);c.fillStyle=q;c.fill();rr(12,48);c.strokeStyle='#4a300c';c.lineWidth=4;c.stroke();c.fillStyle='#2a1805';c.textAlign='center';c.textBaseline='middle';let f=74;do{c.font=f--+'px "IM Fell Double Pica",Georgia'}while(c.measureText(D.threads[t].name).width>w-90);c.fillText(D.threads[t].name,w/2,h/2+4)})}));pl.position.set(0,5.88,Z+.72);g.add(pl);
    const ph=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({color:'#e8c79a',roughness:.9}));ph.position.set(0,7.46,Z+.66);g.add(ph);
    lg.load(IMG(P[t][0]),x=>{x.encoding=T.sRGBEncoding;const a=x.image.width/x.image.height,h=Math.min(2.15,3.7/a),w=h*a;ph.scale.set(w,h,1);ph.material.map=x;ph.material.emissive=new T.Color('#8a7050');ph.material.emissiveMap=x;ph.material.emissiveIntensity=.42;ph.material.needsUpdate=true;
      [[w+.34,.17,0,h/2+.08],[w+.34,.17,0,-h/2-.08],[.17,h+.34,w/2+.08,0],[.17,h+.34,-w/2-.08,0]].forEach(([p,q,x0,y0])=>box(g,p,q,.16,x0,7.46+y0,Z+.68,mBrass,.075))});
    const ids=B.map((b,i)=>i).filter(i=>B[i].t===t),n=ids.length,per=[0,1,2].map(s=>Math.floor(n/3)+(s<n%3));let k=0;
    SH.forEach((y,s)=>{const its=ids.slice(k,k+per[s]);k+=per[s];const tw=its.map(i=>({Quick:.36,Medium:.43,Heavy:.52})[B[i].eff]),sum=tw.reduce((a,b)=>a+b+.035,0);let x=-2.2;const free=4.4-sum-.1;let lead=free*(.18+rnd()*.5);
      const fill=(to)=>{while(x<to-.1){const w=Math.min(to-x,.1+rnd()*.13),h=.78+rnd()*.32;filler.push([t,x+w/2,y+h/2,w*.94,h]);x+=w}};
      fill(-2.2+lead);x+=.03;const x0=x;
      its.forEach((i,j)=>{const w=tw[j],h=1.08+((i*37)%7)*.022,hue='#'+col.set(LEA[t]).offsetHSL(((i*29)%9-4)*.006,((i*13)%5-2)*.03,((i*17)%7-3)*.018).getHexString();
        const sm=new T.MeshStandardMaterial({map:spine(B[i],hue,Math.round(w*250),560),roughness:.93,emissive:'#ffffff',emissiveIntensity:.16});sm.emissiveMap=sm.map;const lm=M({color:'#'+new T.Color(hue).multiplyScalar(.6).getHexString(),roughness:.7});
        const m=new T.Mesh(soft(w,h,.82,Math.min(.13,w*.3),4),[lm,lm,mPage,mPage,sm,lm]);m.position.set(x+w/2,y+h/2,Z+.05);m.userData={i,z:Z+.05,out:0,sm,h,t};g.add(m);mesh[i]=m;
        const c=candle(g,x+w/2,y,front+.07,.52);c.visible=false;m.userData.c=c;pts.push([t,x+w/2,y+.022,front+.035]);x+=w+.035});
      pts.push([t,x+.05,y+.02,front+.05],[t,x+.09,y-.05,front+.08]);if(s<2){const q=SH[s+1];for(let e=x-.3;e>-2.1;e-=.45)pts.push([t,e,y-.05-Math.sin(e*7)*.012,front+.08]);pts.push([t,-2.2,y-.12,front+.08],[t,-2.21,(y+q)/2,front+.08],[t,-2.2,q+.1,front+.07],[t,-2.1,q+.02,front+.05])}
      fill(2.2)});
    if(t<N-1)pts.push([t,2.15,1.17,front+.09],[t,2.42,1.32,front+.29],[t,2.42,2.6,front+.3],[t,2.42,3.86,front+.3],[t+1,-2.42,4.05,front+.3],[t+1,-2.1,4.04,front+.06])}
  /* unnamed old books */
  {const im=new T.InstancedMesh(soft(.17,.95,.7,.05),M({roughness:.97}),filler.length),o=new T.Object3D,m4=new T.Matrix4;filler.forEach(([t,x,y,w,h],k)=>{o.position.set(x,y,Z-.06);o.scale.set(w/.17,h/.95,1);o.updateMatrix();cases[t].updateMatrix();m4.multiplyMatrices(cases[t].matrix,o.matrix);im.setMatrixAt(k,m4);im.setColorAt(k,col.set(['#41241a','#20382d','#33271f','#443218','#232a40','#431d24'][k%6]).convertSRGBToLinear())});sc.add(im)}
  /* the thread */
  const world=(t,x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),-t*TAU/N);
  const cv=new T.CatmullRomCurve3(pts.map(p=>world(...p)),false,'catmullrom',.3);cv.arcLengthDivisions=4000;
  sc.add(new T.Mesh(new T.TubeGeometry(cv,phone?2600:4200,.0135,5),new T.MeshBasicMaterial({color:new T.Color('#c3121f').convertSRGBToLinear(),toneMapped:false,fog:false})));
  const bead=[0,.33,.66].map(o=>{const s=glow(.42,.9);s.material.color.set('#ff6a5a');sc.add(s);return[s,o]});
  /* dust and moth */
  const dn=phone?160:380,dp=new Float32Array(dn*3);for(let i=0;i<dn;i++){const a=rnd()*TAU,r=2+rnd()*9;dp.set([Math.sin(a)*r,.5+rnd()*9,Math.cos(a)*r],i*3)}
  const dg=new T.BufferGeometry;dg.setAttribute('position',new T.BufferAttribute(dp,3));const dust=new T.Points(dg,new T.PointsMaterial({map:glowT,size:.075,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));sc.add(dust);
  const mo=new T.Group,wing=tex(128,128,(g)=>{g.fillStyle='#dcc592';g.beginPath();g.moveTo(2,60);g.bezierCurveTo(30,4,110,0,124,22);g.bezierCurveTo(120,60,80,70,60,72);g.bezierCurveTo(90,80,92,112,70,122);g.bezierCurveTo(30,118,8,90,2,66);g.fill();g.fillStyle='#6b3d20';[[86,30,11],[60,98,9]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.fillStyle='#f6e8bd';[[86,30,4],[60,98,3]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.strokeStyle='#8f6a3a';g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(2,63);g.lineTo(110-k*8,14+k*20);g.stroke()}});
  const wg=[1,-1].map(s=>{const p=new T.Group,q=new T.PlaneGeometry(.34,.34);q.translate(.17,0,0);const m=new T.Mesh(q,new T.MeshBasicMaterial({map:wing,transparent:true,side:T.DoubleSide,alphaTest:.3}));p.scale.x=s;p.add(m);mo.add(p);return p});
  const mg=glow(.95,.4);mo.add(mg);const mHit=new T.Mesh(new T.SphereGeometry(.34),new T.MeshBasicMaterial({visible:false}));mo.add(mHit);sc.add(mo);mo.position.set(0,3,-6);
  /* camera */
  const v={yaw:0,d:-6.4,h:3.5,p:.035},go={...v};let vel=0,near=false,asp=1,intro=calm?0:1;
  const far=()=>asp<.8?-6.2:-6.4,nearD=()=>{const f=Math.tan(cam.fov*Math.PI/360);return R-.5-Math.max(5.25,2.62/(f*asp))};
  const kOf=()=>((Math.round(go.yaw/(TAU/N))%N)+N)%N;
  const face=t=>{const a=t*TAU/N;go.yaw=a+Math.round((go.yaw-a)/TAU)*TAU};
  const size=()=>{const w=innerWidth,h=innerHeight;asp=w/h;cam.aspect=asp;cam.fov=asp<.8?62:52;cam.updateProjectionMatrix();ren.setSize(w,h,false);go.d=near?nearD():far()};
  const step=(t,on=true)=>{near=on;if(t!=null)face(t);go.d=on?nearD():far();go.h=on?(asp<.8?3.7:2.78):3.5;go.p=on?0:.035;vel=0;root.classList.toggle('near',on);caption()};
  const ray=new T.Raycaster,ptr=new T.Vector2(9,9);let hov=-1,down=null,moved=0,pinch=0;const pt=new Map,cvs=$('room');
  const hits=()=>{ray.setFromCamera(ptr,cam);if(ray.intersectObject(mHit)[0])return{i:moth};if(!near&&ray.intersectObject(armHit)[0])return{arm:1};const h=ray.intersectObjects(mesh)[0];if(h)return{i:h.object.userData.i,t:h.object.userData.t};
    const o=ray.ray.origin,q=ray.ray.direction,a=q.x*q.x+q.z*q.z,b=o.x*q.x+o.z*q.z,c=o.x*o.x+o.z*o.z-(R-.5)**2,s=(-b+Math.sqrt(b*b-a*c))/a;const y=o.y+q.y*s;if(y<0||y>9)return{};return{t:((Math.round(Math.atan2(o.x+q.x*s,-(o.z+q.z*s))/(TAU/N))%N)+N)%N}};
  const mv=e=>{ptr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)};
  cvs.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);mv(e);if(pt.size===1){moved=0;down=1;vel=0}pinch=0;try{cvs.setPointerCapture(e.pointerId)}catch{}});
  cvs.addEventListener('pointermove',e=>{mv(e);const o=pt.get(e.pointerId);if(!o){hover(e);return}const n=[e.clientX,e.clientY];pt.set(e.pointerId,n);
    if(pt.size===1){const dx=n[0]-o[0],dy=n[1]-o[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){const k=near?.0011:.0026*(phone?1.5:1);go.yaw-=dx*k;vel=-dx*k;go.p=clamp(go.p+dy*.0011,-.42,.5);cvs.style.cursor='grabbing';$('tip').style.visibility='hidden';caption()}}
    else{moved=99;const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)dolly((d-pinch)*.03);pinch=d}});
  const end=e=>{pt.delete(e.pointerId);pinch=0;cvs.style.cursor='';if(!pt.size&&near&&moved>6){face(kOf());caption()}};cvs.addEventListener('pointerup',end);cvs.addEventListener('pointercancel',end);
  cvs.addEventListener('pointerleave',()=>{ptr.set(9,9);tip(-1)});
  const dolly=x=>{const w=near;go.d=clamp(go.d+x,far(),R-3.6);near=go.d>1.5;if(near!==w){root.classList.toggle('near',near);if(near)face(kOf());else{go.p=.035;go.h=3.5}caption()}};
  cvs.addEventListener('wheel',e=>{e.preventDefault();const k=e.deltaMode?30:1;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){go.yaw+=e.deltaX*k*.0012;caption()}else dolly(clamp(-e.deltaY*k*.012,-1.6,1.6))},{passive:false});
  const hover=e=>{if(e.pointerType==='touch')return;const h=hits();hov=h.i??-1;cvs.style.cursor=h.i!=null||h.arm?'pointer':'';tip(hov,e.clientX,e.clientY,h.arm?'Open the star chart':'')};
  cvs.addEventListener('click',e=>{if(moved>6)return;mv(e);const h=hits();if(h.arm)return sky(true);if(h.i!=null&&(near||h.i===moth))return openB(h.i);if(h.t!=null)step(h.t)});
  const hp=new T.Vector3,mt=new T.Vector3;let last=0,fr=0,run=true,expo=1.2;
  const sync=()=>{for(let i=0;i<B.length;i++){const u=mesh[i].userData,r=stat(i)==='Read',on=isLit(i);u.c.visible=r;u.sm.emissiveIntensity=on?(lit?.42:.12):0;u.sm.color.setScalar(on?.6:.07)}lamp.intensity=2.9+nRead()*.02};
  const loop=now=>{requestAnimationFrame(loop);if(!run||document.hidden)return;const dt=Math.min(.05,(now-last)/1000||.016),t=now/1000;last=now;fr++;
    if(!pt.size&&Math.abs(vel)>1e-4&&!near){go.yaw+=vel;vel*=.94;if(fr%6===0)caption()}
    const e=calm?1:1-Math.exp(-dt*4.2);for(const k in v)v[k]+=(go[k]-v[k])*e;if(intro>0){intro=Math.max(0,intro-dt/2.6)}
    const px=ptr.x>2||calm?0:ptr.x,py=ptr.y>2||calm?0:ptr.y;
    cam.position.set(Math.sin(v.yaw)*v.d,v.h,-Math.cos(v.yaw)*v.d);cam.rotation.set(v.p+py*.022,-v.yaw-px*.035,0);expo+=((near?.98:1.2)-expo)*e;ren.toneMappingExposure=expo*(1-intro)**1.6+.02;
    if(ptr.x<2){ray.setFromCamera(ptr,cam);const o=ray.ray.origin,q=ray.ray.direction,a=q.x*q.x+q.z*q.z,b=o.x*q.x+o.z*q.z,c=o.x*o.x+o.z*o.z-(R-2.6)**2;const s=(-b+Math.sqrt(Math.max(0,b*b-a*c)))/a;hp.copy(o).addScaledVector(q,s);hp.y=clamp(hp.y,.6,9)}else hp.set(Math.sin(v.yaw)*(R-2.2),3.6,-Math.cos(v.yaw)*(R-2.2));
    hand.position.lerp(hp,calm?1:.14);if(!calm)hand.intensity=(near?.62:2.6)+Math.sin(t*11)*.05+Math.sin(t*23)*.04;
    for(let i=0;i<mesh.length;i++){const u=mesh[i].userData,w=i===cur?1.15:i===hov&&near?.24:i===hov?.14:0;if(Math.abs(u.out-w)>.002){u.out+=(w-u.out)*(calm?1:Math.min(1,dt*7));mesh[i].position.z=u.z+u.out;mesh[i].rotation.y=i===cur?u.out*.5:u.out*.12;mesh[i].rotation.x=u.out*.05}}
    if(!calm){for(const[f,w,k,o]of flames){const q=1+Math.sin(t*9+o)*.07+Math.sin(t*17+o*3)*.05;f.scale.y=.22*k*q;w.material.opacity=.55*q}
      arm.rotation.y=t*.16;arm.children.forEach((c,k)=>{if(k<4)c.rotation.z=t*(.05+k*.06)});dust.rotation.y=t*.012;dust.position.y=Math.sin(t*.2)*.3;
      bead.forEach(([s,o])=>s.position.copy(cv.getPointAt((t*.006+o)%1)))}
    if(moth>=0){const u=mesh[moth].userData;mt.set(mesh[moth].position.x+Math.sin(t*1.3)*.22,mesh[moth].position.y+.24+Math.sin(t*2.1)*.12,Z+1.15+Math.cos(t*1.7)*.18).applyAxisAngle(cam.up,-u.t*TAU/N);mo.position.lerp(mt,calm?1:dt*1.6);mo.quaternion.copy(cam.quaternion);mo.rotation.z+=Math.sin(t)*.3;wg.forEach((w,k)=>w.rotation.y=(k?1:-1)*(calm?.4:.55+Math.sin(t*(Math.sin(t*.7)>0?17:5))*.55))}
    ren.render(sc,cam)};
  size();addEventListener('resize',size);v.d=go.d-(calm?0:3);requestAnimationFrame(loop);
  return{sync,step,face,kOf,isNear:()=>near,pause:x=>{run=!x},turn:n=>{const k=(kOf()+n+N)%N;go.yaw=Math.round(go.yaw/(TAU/N))*(TAU/N)+n*TAU/N;caption();return k},toBook:i=>{if(B[i].t!==kOf()||!near)step(B[i].t)}};
}

/* ---------- the star chart ---------- */
const Q=(()=>{const c=$('sky'),g=c.getContext('2d'),R0=560,R1=1780;let W=0,H=0,pos=[],cam={x:0,y:0,s:0},hov=-1,bg=[],raf=0,anim=0,drawn=0;
  const fit=()=>Math.min(W/4300,(H-185)/4300);
  const lay=()=>{pos=B.map((b,i)=>{const n=B.filter(x=>x.t===b.t).length,f=n>1?(b.n-1)/(n-1):0,k=b.t%2?1-f:f,r=R0+(R1-R0)*k,a=(b.t+.5+Math.sin(b.n*1.9+b.t)*.2)*TAU/N-Math.PI/2;return{x:Math.cos(a)*r,y:Math.sin(a)*r}});seed=99;bg=[...Array(700)].map(()=>[(rnd()-.5)*7000,(rnd()-.5)*7000,rnd()**3*3.4+.7,rnd()*TAU])};
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;c._d=d;if(cam.s<fit()*1.1)cam={x:0,y:0,s:fit()}};
  const arcText=(s,a,r,f)=>{g.font=f+'px "IM Fell Double Pica",Georgia';const flip=Math.sin(a)>.15,ws=[...s].map(ch=>g.measureText(ch).width),tot=ws.reduce((x,y)=>x+y,0);let q=a+(flip?1:-1)*tot/2/r;g.textAlign='center';g.textBaseline='middle';[...s].forEach((ch,k)=>{q+=(flip?-1:1)*ws[k]/2/r;g.save();g.translate(Math.cos(q)*r,Math.sin(q)*r);g.rotate(q+(flip?-1:1)*Math.PI/2);g.fillText(ch,0,0);g.restore();q+=(flip?-1:1)*ws[k]/2/r})};
  const draw=now=>{const t=calm?1:now/1000,d=c._d,s=cam.s;g.setTransform(d,0,0,d,0,0);const q=g.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.75);q.addColorStop(0,'#173543');q.addColorStop(1,'#070f12');g.fillStyle=q;g.fillRect(0,0,W,H);
    g.translate(W/2,(H-165)/2);g.scale(s,s);g.translate(-cam.x,-cam.y);
    for(const[x,y,r,o]of bg){g.globalAlpha=.25+.2*Math.sin(t*1.4+o);g.fillStyle='#e9dcb8';g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}g.globalAlpha=1;
    g.strokeStyle='#c9a45c';g.lineWidth=1.6/Math.max(s,.25)*.6;for(const r of[420,440,1890,1905,2110,2125]){g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}
    g.globalAlpha=.32;for(let k=0;k<N;k++){const a=k*TAU/N-Math.PI/2;g.beginPath();g.moveTo(Math.cos(a)*440,Math.sin(a)*440);g.lineTo(Math.cos(a)*2110,Math.sin(a)*2110);g.stroke()}
    for(let k=0;k<168;k++){const a=k*TAU/168+t*.004;g.beginPath();g.moveTo(Math.cos(a)*1890,Math.sin(a)*1890);g.lineTo(Math.cos(a)*(k%6?1874:1855),Math.sin(a)*(k%6?1874:1855));g.stroke()}
    g.setLineDash([3,11]);[860,1170,1480].forEach(r=>{g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()});g.setLineDash([]);g.globalAlpha=1;
    /* sun */
    g.save();g.rotate(t*.02);g.fillStyle='#c9a45c';for(let k=0;k<28;k++){g.rotate(TAU/28);g.beginPath();g.moveTo(-13,-215);g.lineTo(k%2?0:14,k%2?-385:-330);g.lineTo(13,-215);g.fill()}g.restore();
    g.fillStyle='#122a33';g.beginPath();g.arc(0,0,208,0,TAU);g.fill();g.strokeStyle='#c9a45c';g.lineWidth=4;g.stroke();g.fillStyle='#eadfc4';g.textAlign='center';g.textBaseline='middle';g.font='84px "EB Garamond",Georgia';g.fillText(nRead()+' of '+B.length,0,-16);g.font='italic 46px "IM Fell English",Georgia';g.fillText('read',0,54);
    /* bridges */
    D.bridges.forEach(([a,b])=>{const on=a===hov||b===hov,A=pos[a],Z=pos[b];g.globalAlpha=on?1:.55;g.strokeStyle=on?'#ffe9b0':'#9fc3d6';g.lineWidth=on?5:Math.max(2.4,.9/s);g.setLineDash(on?[]:[9,10]);g.beginPath();g.moveTo(A.x,A.y);g.quadraticCurveTo((A.x+Z.x)*.24,(A.y+Z.y)*.24,Z.x,Z.y);g.stroke()});g.setLineDash([]);g.globalAlpha=1;
    /* thread, drawn as you arrive */
    const upto=calm?B.length:Math.min(B.length,(now-drawn)/14);g.strokeStyle='#c4202f';g.lineWidth=Math.max(5,2.2/s);g.lineJoin='round';g.beginPath();pos.forEach((p,i)=>{if(i<=upto)i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y)});g.stroke();
    pos.forEach((p,i)=>{if(i>upto)return;const rd=stat(i)==='Read',on=isLit(i),r=({Quick:11,Medium:15,Heavy:20})[B[i].eff]*(i===hov?1.5:1);g.globalAlpha=on?1:.15;
      if(rd||i===hov||i===moth){const q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5);q.addColorStop(0,rd?'rgba(255,176,64,.85)':'rgba(190,225,240,.6)');q.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=q;g.beginPath();g.arc(p.x,p.y,r*5*(1+.08*Math.sin(t*5+i)),0,TAU);g.fill()}
      g.fillStyle=rd?'#ffd27a':'#efe5c8';g.beginPath();for(let k=0;k<16;k++){const a=k*TAU/16,z=k%4===0?r*1.75:k%2?r*.55:r*.95;g.lineTo(p.x+Math.cos(a)*z,p.y+Math.sin(a)*z)}g.closePath();g.fill();
      if(s>.42){g.globalAlpha*=clamp((s-.42)*6,0,1);g.fillStyle='#eadfc4';g.font='26px "EB Garamond",Georgia';const l=Math.cos((B[i].t+.5)*TAU/N-Math.PI/2+Math.sin(B[i].n*1.9+B[i].t)*.0)<0?-1:1;g.textAlign=l<0?'right':'left';g.textBaseline='middle';const w=B[i].title.split(' ');let a='',z='';w.forEach(x=>{(z||(a+x).length>21)?z+=x+' ':a+=x+' '});if(z.length>26)z=z.slice(0,24)+'…';g.fillText(a,p.x+l*36,p.y-(z?14:0));if(z)g.fillText(z,p.x+l*36,p.y+14)}g.globalAlpha=1});
    g.fillStyle='#eadfc4';D.threads.forEach((h,k)=>arcText(h.name,(k+.5)*TAU/N-Math.PI/2,2010,h.name.length>22?62:74));
    raf=requestAnimationFrame(draw)};
  const w2=(x,y)=>[(x-W/2)/cam.s+cam.x,(y-(H-165)/2)/cam.s+cam.y];
  const hit=(x,y)=>{const[a,b]=w2(x,y);let m=Math.max(34,22/cam.s),h=-1;pos.forEach((p,i)=>{const d=Math.hypot(p.x-a,p.y-b);if(d<m){m=d;h=i}});return h};
  const zoom=(f,x=W/2,y=(H-165)/2)=>{const[a,b]=w2(x,y);cam.s=clamp(cam.s*f,fit()*.9,1.8);const[p,q]=w2(x,y);cam.x+=a-p;cam.y+=b-q;lim()};const lim=()=>{cam.x=clamp(cam.x,-2100,2100);cam.y=clamp(cam.y,-2100,2100)};
  const fly=(x,y,s)=>{cancelAnimationFrame(anim);const a={...cam},t0=performance.now(),f=n=>{const k=calm?1:clamp((n-t0)/900,0,1),e=k*k*(3-2*k);cam={x:a.x+(x-a.x)*e,y:a.y+(y-a.y)*e,s:a.s*(s/a.s)**e};if(k<1)anim=requestAnimationFrame(f)};f(t0)};
  const pt=new Map;let mvd=0,pin=0;
  c.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)mvd=0;pin=0;try{c.setPointerCapture(e.pointerId)}catch{}});
  c.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o){if(e.pointerType!=='touch'){hov=hit(e.clientX,e.clientY);c.style.cursor=hov>=0?'pointer':'';tip(hov,e.clientX,e.clientY)}return}const n=[e.clientX,e.clientY];pt.set(e.pointerId,n);if(pt.size===1){mvd+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);if(mvd>6){cam.x-=(n[0]-o[0])/cam.s;cam.y-=(n[1]-o[1])/cam.s;lim();tip(-1)}}else{mvd=99;const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)zoom(d/pin,(a[0]+b[0])/2,(a[1]+b[1])/2);pin=d}});
  const up=e=>{pt.delete(e.pointerId);pin=0};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('click',e=>{if(mvd>6)return;const h=hit(e.clientX,e.clientY);if(h>=0&&(cam.s>fit()*1.6||e.pointerType==='mouse'))return openB(h);const[a,b]=w2(e.clientX,e.clientY),r=Math.hypot(a,b);if(r>440&&r<2300)goT(((Math.floor((Math.atan2(b,a)+Math.PI/2)/(TAU/N))%N)+N)%N)});
  c.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?30:1),-120,120)*.0022),e.clientX,e.clientY)},{passive:false});
  const goT=k=>{const a=(k+.5)*TAU/N-Math.PI/2,r=1190;tcur=k;fly(Math.cos(a)*r,Math.sin(a)*r,Math.min(1,Math.max(.47,Math.min(W,H)/1500)));caption()};let tcur=-1;
  return{start(){lay();size();cancelAnimationFrame(raf);drawn=performance.now();raf=requestAnimationFrame(draw)},stop(){cancelAnimationFrame(raf)},size,home(){tcur=-1;fly(0,0,fit());caption()},goT,t:()=>tcur,book(i){tcur=B[i].t;fly(pos[i].x,pos[i].y,Math.max(cam.s,.6));caption()},draw}})();

/* ---------- shared interface ---------- */
let tipI=-2;const tip=(i,x,y,txt='')=>{const e=$('tip');if(i<0&&!txt){e.style.visibility='hidden';tipI=-2;return}if(tipI!==i||txt){e.innerHTML=txt?`<b>${txt}</b>`:`<b>${esc(B[i].title)}</b><span>${esc(B[i].author)}${stat(i)==='Read'?', read':i===moth?', the moth suggests this next':''}</span>`;tipI=i}e.style.left=Math.min(innerWidth-285,x+18)+'px';e.style.top=Math.max(8,Math.min(innerHeight-90,y+18))+'px';e.style.visibility='visible'};
let capT=-9;function caption(force){if(!D)return;const t=chart?Q.t():R3?R3.kOf():0;if(t===capT&&!force)return;capT=t;if(t<0){$('cn').textContent='The whole list as a sky';$('cq').textContent='The red line is the thread. Dotted arcs join books that speak to each other.';return}const T=D.threads[t];$('cn').textContent=T.name;$('cq').textContent=T.q+' '+nRead(t)+' of '+B.filter(b=>b.t===t).length+' read.'}
function sky(on){if(on===chart)return;chart=on;tip(-1);root.classList.toggle('chart',on);$('bSky').setAttribute('aria-pressed',on);$('bSky').textContent=on?'Back to the room':'Star chart';$('bRoom').textContent=on?'Whole sky':'Whole room';if(on){Q.start();setTimeout(()=>chart&&R3?.pause(true),900)}else{R3?.pause(false);setTimeout(()=>chart||Q.stop(),900)}capT=-9;caption()}
const row=(i,x='')=>`<button class="go${stat(i)==='Read'?' done':''}" data-go="${i}"><b>${esc(B[i].title)}</b><span>${esc(x||B[i].author)}</span></button>`;
const stairs=i=>`<div class="st">${[i,...[...B[i].pre].reverse()].map((j,k,a)=>`<button class="go${stat(j)==='Read'?' done':''}" data-go="${j}" style="margin-left:${(a.length-1-k)*24}px;width:calc(100% - ${(a.length-1-k)*24}px)"><b>${esc(B[j].title)}</b><span>${k?esc(B[j].author)+', '+esc(B[j].eff.toLowerCase()):'the top step'}</span></button>`).join('')}</div>`;
function panel(h,b){root.classList.add('panel');$('sh').innerHTML=h;$('sb').innerHTML=b;$('sb').scrollTop=0;$('side').classList.add('open')}
const shut=()=>{$('side').classList.remove('open');root.classList.remove('panel')};
const allT=()=>D.threads.map((t,k)=>`<h3>${esc(t.name)}</h3>${B.map((b,i)=>b.t===k?row(i):'').join('')}`).join('');
function saving(){panel('<h2>Saving</h2><p>Every change is kept in this browser at once. Connect it to GitHub to carry your reading status between devices.</p>',`<p id="syn" role="status" class="syn">${esc(Sync.status())}</p>
${Sync.on()?`<div class="chips"><button id="sy1">Sync now</button><button id="sy2">Disconnect this browser</button></div>`:`<h3><label for="tok">Connect this browser</label></h3><p>Make a <a href="${Sync.tokenURL()}" target="_blank" rel="noopener">fine-grained token</a> that can reach only the ${esc(Sync.repo())} repository, with Contents set to read and write. Paste it here.</p><form id="tf1"><input id="tok" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_"><div class="chips"><button>Connect</button></div></form><p>The token stays in this browser. Connect only on your own devices.</p>`}
<h3>What goes where</h3><p>Reading status goes to progress.json in the repository, which anyone can see. Margin notes never leave this browser unless you save a copy.</p><div class="chips"><button id="bk1">Save a copy</button><button id="bk2">Load a copy</button></div><input id="bkf" type="file" accept=".json,application/json" hidden aria-label="Progress file"><p id="bkm" role="status" class="syn"></p>`)}
document.addEventListener('submit',async e=>{if(e.target.id!=='tf1')return;e.preventDefault();const v=$('tok').value.trim();if(!v)return;if(await Sync.connect(v))saving()});
function cat(){panel('<h2>Catalogue</h2><p>Every card in the drawer. Search it, or light up one kind of book in the room.</p>',`<input id="find" type="search" placeholder="Title, author or subject" aria-label="Search the catalogue" autocomplete="off"><h3>Light up</h3><div class="chips">${Object.keys(LIT).map(k=>`<button data-lit="${k}" aria-pressed="${k===lit}">${k}</button>`).join('')}</div><div id="res">${allT()}</div>
<div class="cr"><h3>Pictures</h3><p>From Wikimedia Commons, all cropped and tinted. Public domain or CC0 except where noted.</p><ul>${P.map(p=>`<li><a href="${W0+encodeURI(p[3]).replace(/'/g,'%27')}">${esc(p[1])}</a>. ${p[0]==='patiala'?'Photo by Journojp, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>':esc(p[2])}.</li>`).join('')}</ul></div>`)}
function next(){panel('<h2>Read next</h2><p>Fifteen books that move between threads and mix heavy with light. The moth waits by the first one you have not started.</p>',D.next.map(([i,w])=>row(i,w)).join(''))}
function steps(){panel('<h2>Staircases</h2><p>The dense books, with easier ones as steps up to them. Start each climb at the bottom.</p>',B.map((b,i)=>i).filter(i=>B[i].pre.length).sort((a,b)=>B[b].pre.length-B[a].pre.length).map(i=>`<div style="margin:0 0 26px">${stairs(i)}</div>`).join(''))}
const SEAL='<svg viewBox="0 0 100 100" aria-label="Read"><path d="M50 4c10 0 13 6 21 8s16 2 20 11 1 14 4 23 1 17-5 23-5 14-14 19-15 2-24 7-17 1-24-4-15-3-21-11-2-14-4-23S1 40 7 32s6-15 15-20S38 4 50 4Z" fill="#8c1622"/><circle cx="50" cy="50" r="31" fill="#7a101b" stroke="#b2303c" stroke-width="3"/><path d="M50 30v42M50 32c-8-6-18-6-23-3v36c6-3 16-3 23 5 7-8 17-8 23-5V29c-5-3-15-3-23 3Z" fill="none" stroke="#d8606a" stroke-width="3.4" stroke-linejoin="round"/></svg>';
function segs(st){document.querySelectorAll('.seg button').forEach(e=>e.setAttribute('aria-pressed',e.textContent===stat(cur)));$('seal').innerHTML=stat(cur)==='Read'?SEAL:'';$('seal').className=st?'stamp':'';const n=$('note');if(n&&document.activeElement!==n)n.value=note(cur)}
function openB(i){const was=cur,dir=i-was;cur=i;shut();tip(-1);const b=B[i],br=D.bridges.filter(x=>x[0]===i||x[1]===i),opens=B.map((x,j)=>j).filter(j=>B[j].pre.includes(i)),p=P[b.t];
  if(chart)Q.book(i);else R3?.toBook(i);
  const fillIn=()=>{$('tome').style.setProperty('--lea',LEA[b.t]);
    $('pl').innerHTML=`<img class="eng" src="${IMG(p[0])}" alt="${esc(p[1])}"><p class="figc">${esc(p[1])}</p><h2>${num(b.title)}</h2><p class="au">${esc(b.author)}</p><p class="me">${esc(b.form)}, ${esc(b.year)}. ${({Quick:'A quick read',Medium:'A medium read',Heavy:'A heavy read'})[b.eff]}.<br>Book ${b.n} in ${esc(D.threads[b.t].name)}.</p><div class="seg" role="group" aria-label="Reading status"><button>To read</button><button>Reading</button><button>Read</button></div><div id="seal"></div><div id="msg" role="status"></div>`;
    $('pr').innerHTML=`<h3>What it covers</h3><p>${esc(b.what)}</p><h3>Why it's here</h3><p>${esc(b.why)}</p>${b.pre.length?`<h3>If it feels dense, climb up to it</h3>${stairs(i)}`:''}${opens.length?`<h3>It gets you ready for</h3>${opens.map(j=>row(j)).join('')}`:''}<h3>Where the thread goes</h3><p>${esc(b.link)}</p>${br.length?`<h3>Books it speaks to</h3>${br.map(x=>row(x[0]===i?x[1]:x[0],x[2])).join('')}`:''}<h3><label for="note">In the margin</label></h3><textarea id="note" placeholder="Your notes on this book"></textarea>`;
    $('tb').textContent=i?'‹ '+B[i-1].title:'';$('tb').disabled=!i;$('tf').textContent=i<B.length-1?B[i+1].title+' ›':'';$('tf').disabled=i>=B.length-1;$('pl').scrollTop=$('pr').scrollTop=$('bk').scrollTop=0;segs()};
  if(was>=0&&root.classList.contains('open-book')&&!calm){const l=document.createElement('div');l.className='leaf '+(dir>=0?'f':'b');$('bk').append(l);setTimeout(fillIn,300);setTimeout(()=>l.remove(),650)}
  else{fillIn();$('pl').classList.remove('op');void $('pl').offsetWidth;$('pl').classList.add('op');const wait=calm||chart||!R3?0:R3.isNear()?380:650;setTimeout(()=>{if(cur===i){root.classList.add('open-book');$('bx').focus({preventScroll:true})}},wait)}}
const closeB=()=>{root.classList.remove('open-book');cur=-1};
$('bx').onclick=$('veil').onclick=closeB;$('sx').onclick=shut;$('tb').onclick=()=>cur>0&&openB(cur-1);$('tf').onclick=()=>cur<B.length-1&&openB(cur+1);
document.addEventListener('click',e=>{const b=e.target.closest('#side button,#tome button');if(!b)return;const d=b.dataset;if(d.go!=null)openB(+d.go);
  else if(b.id==='bk1'){const o={};B.forEach((x,i)=>o[x.id]={status:stat(i),note:note(i),at:S[x.id]?.at||0});const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='reading-thread-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  else if(b.id==='bk2')$('bkf').click();
  else if(b.id==='sy1')Sync.now(true);
  else if(b.id==='sy2'){Sync.off();saving()}
  else if(d.lit!=null){lit=lit===d.lit?'':d.lit;R3?.sync();b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lit===lit))}
  else if(b.parentNode.className==='seg'){const s=b.textContent,w=stat(cur);change(cur,{status:s});paint();segs(s==='Read'&&w!=='Read')}});
document.addEventListener('change',async e=>{if(e.target.id!=='bkf'||!e.target.files[0])return;try{const o=JSON.parse(await e.target.files[0].text());let n=0;for(const x of B){const v=o[x.id];if(v&&['To read','Reading','Read'].includes(v.status)){S[x.id]={status:v.status,note:String(v.note||''),at:Number(v.at)||0};n++}}if(!n)throw 0;localStorage.setItem(LS,JSON.stringify(S));paint();$('bkm').textContent='Loaded '+n+' books.'}catch{$('bkm').textContent='That file is not a saved copy from this page.'}e.target.value=''});
let nt=0;document.addEventListener('input',e=>{if(e.target.id==='note'){const i=cur,v=e.target.value;clearTimeout(nt);S[B[i].id]={...S[B[i].id],status:stat(i),note:v};nt=setTimeout(()=>change(i,{note:v}),600)}
  else if(e.target.id==='find'){const q=e.target.value.trim().toLowerCase();if(!q){$('res').innerHTML=allT();return}const has=(i,k)=>B[i][k].toLowerCase().includes(q),r=B.map((b,i)=>i).filter(i=>has(i,'title')||has(i,'author')||has(i,'what')).sort((a,b)=>has(b,'title')-has(a,'title'));$('res').innerHTML=`<h3>${r.length} found</h3>`+(r.map(i=>row(i,B[i].author+', in '+D.threads[B[i].t].name)).join('')||'<p>No card matches. Try a surname, or a subject such as famine or bhakti.</p>')}});
$('bRoom').onclick=()=>{shut();chart?Q.home():R3?.step(null,false)};$('bSky').onclick=()=>{shut();if(R3||!chart)sky(!chart)};$('bCat').onclick=$('prog').onclick=cat;$('bNext').onclick=next;$('bSt').onclick=steps;$('bSv').onclick=saving;$('bMoth').onclick=()=>{if(moth>=0)openB(moth)};
const turn=n=>{if(chart)Q.goT(((Q.t()<0?(n>0?-1:0):Q.t())+n+N)%N);else R3?.turn(n)};$('pv').onclick=()=>turn(-1);$('nx').onclick=()=>turn(1);$('capb').onclick=()=>{if(!chart&&R3)R3.step(R3.kOf(),!R3.isNear())};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)){if(e.key==='Escape')e.target.blur();return}const o=root.classList.contains('open-book'),n=({ArrowRight:1,ArrowLeft:-1})[e.key];
  if(e.key==='Escape'){if(o)closeB();else if($('side').classList.contains('open'))shut();else $('bRoom').click()}else if(n){if(o){if(B[cur+n])openB(cur+n)}else turn(n)}else if(!o&&!chart&&e.key==='ArrowUp')R3?.step(R3.kOf());else if(!o&&!chart&&e.key==='ArrowDown')R3?.step(null,false)});
addEventListener('resize',()=>{if(chart)Q.size()});
const start=async()=>{try{const r=await fetch('data/books.json');if(!r.ok)throw 0;D=await r.json()}catch{$('prog').textContent='The books did not load. Reload the page.';return}
  B=D.books;try{await Promise.race([Promise.all(['46px "IM Fell English"','46px "IM Fell Double Pica"','20px "EB Garamond"'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,3000))])}catch{}
  try{R3=window.THREE?room():null}catch(e){console.warn(e);R3=null}
  if(!R3)sky(true);store()};
start();
}
