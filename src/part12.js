// ===== Update 12b =====
(function(){const E=E3D;
// absolute height + facing + climb poses for the toilet wall-climb
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(opt.y3!=null)o.position.y=opt.y3;
  if(opt.rotY!=null)o.rotation.y=opt.rotY;
  if(opt.pose==='climb'&&P.armL){const k=Math.sin(state.t*12);P.armL.rotation.set(-2.7+k*0.35,0,0.25);P.armR.rotation.set(-2.7-k*0.35,0,-0.25);P.legL&&P.legL.rotation.set(-0.7-k*0.5,0,0);P.legR&&P.legR.rotation.set(-0.7+k*0.5,0,0);}
  if(opt.pose==='straddle'&&P.armL){P.armL.rotation.set(-0.3,0,0.9);P.armR.rotation.set(-0.3,0,-0.9);P.legL&&P.legL.rotation.set(-1.3,0,0.2);P.legR&&P.legR.rotation.set(1.1,0,-0.2);}
  if(opt.pose==='drop'&&P.armL){P.armL.rotation.set(-2.9,0,0.5);P.armR.rotation.set(-2.9,0,-0.5);P.legL&&P.legL.rotation.set(-0.3,0,0.15);P.legR&&P.legR.rotation.set(0.2,0,-0.15);}
  return o;};
})();
// real crying (ElevenLabs, Trieu Duong voice) replaces the synth sob in game 2
(function(){const SEGS=[[0.0,0.8],[2.3,2.97],[4.2,4.85],[5.68,6.2],[7.2,7.95],[9.17,9.6],[11.25,11.76]];
  let buf=null,loading=false,busyTo=0,last=-1;const _sob=SFX.sob;
  function load(){const a=audio();if(!a||buf||loading||!SFX_DATA.sob)return;loading=true;
    fetch(SFX_DATA.sob).then(r=>r.arrayBuffer()).then(b=>a.decodeAudioData(b)).then(d=>{buf=d;}).catch(()=>{loading=false;});}
  window.SOB={load,ready:()=>!!buf};
  SFX.sob=function(){const a=audio();if(!a||state.muted)return;load();if(!buf)return _sob();
    if(a.currentTime<busyTo)return;
    let i;do{i=Math.floor(Math.random()*SEGS.length);}while(i===last&&SEGS.length>1);last=i;const [s0,s1]=SEGS[i];
    const sc=state.scene==='mg2'&&scenes.mg2?scenes.mg2:null;const inten=sc?sc.inten||0:0.6;
    const src=a.createBufferSource();src.buffer=buf;src.playbackRate.value=0.96+Math.random()*0.08;
    const g=a.createGain();const v=0.55+0.75*inten,t=a.currentTime,d=(s1-s0)/src.playbackRate.value;
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+0.03);g.gain.setValueAtTime(v,t+d-0.08);g.gain.linearRampToValueAtTime(0.0001,t+d);
    src.connect(g).connect(window.MIX&&MIX.ok?MIX.sfx:a.destination);src.start(t,s0,s1-s0);busyTo=t+d-0.05;};
})();
{const _e=scenes.mg2.enter;scenes.mg2.enter=function(...a){const r=_e.apply(this,a);try{SOB.load();}catch(e){}return r;};}
// ===== Roblox-style variety: skins, hair colours, hats, shades, ears, chains, backpacks =====
(function(){const E=E3D;let T;const HR=0.31,HH=0.56;
const M=(col,o={})=>E.mat(col,Object.assign({roughness:0.62},o));
function mesh(g,m){const x=new T.Mesh(g,m);x.castShadow=true;x.receiveShadow=true;return x;}
const _look=E.look.bind(E);
E.look=function(kind,m={}){const l=_look(kind,m);if(m&&m.style)Object.assign(l,m.style);
  if(kind==='marketer')Object.assign(l,{shadesUp:'#ff6b9a',chain:true});
  if(kind==='dev')Object.assign(l,{beanie:'#2b2b30'});
  return l;};
const SKIN=0xf2c9a0;
const _mk=E.makeChar.bind(E);
E.makeChar=function(kind,lk){T=E.T;const g=_mk(kind,lk);const P=g.userData.P,head=P.head;
  if(lk.skin){const sm=M(lk.skin,{roughness:0.5});g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===SKIN&&o!==P.face)o.material=sm;});}
  const add=(m,par=head)=>{par.add(m);return m;};
  if(lk.afro){const a=add(mesh(new T.SphereGeometry(0.43,20,16),M(lk.hc||'#2a1a12',{roughness:0.95})));a.position.set(0,0.2,-0.05);a.scale.set(1,0.9,0.95);}
  if(lk.twin){for(const s of [-1,1]){const b=add(mesh(new T.SphereGeometry(0.13,14,12),M(lk.hc)));b.position.set(s*0.33,0.24,-0.05);}}
  if(lk.shades){const sm=M('#111118',{roughness:0.15,metalness:0.6});const b=add(mesh(new T.BoxGeometry(0.52,0.035,0.04),sm));b.position.set(0,0.05,HR+0.03);
    for(const s of [-1,1]){const l=add(mesh(new T.BoxGeometry(0.21,0.13,0.035),M(lk.shades===true?'#111118':lk.shades,{roughness:0.1,metalness:0.5})));l.position.set(s*0.13,0.0,HR+0.035);}}
  if(lk.shadesUp){for(const s of [-1,1]){const l=add(mesh(new T.BoxGeometry(0.2,0.1,0.03),M(lk.shadesUp,{roughness:0.1,metalness:0.4})));l.position.set(s*0.12,0.27,HR-0.02);l.rotation.x=-0.5;}}
  if(lk.mask){const k=add(mesh(new T.BoxGeometry(0.42,0.17,0.05),M(lk.mask)));k.position.set(0,-0.13,HR+0.01);}
  if(lk.beanie){const c=add(mesh(new T.SphereGeometry(HR+0.06,24,12,0,Math.PI*2,0,Math.PI*0.52),M(lk.beanie,{roughness:0.9})));c.scale.y=0.85;c.position.y=HH/2-0.12;
    const rim=add(mesh(new T.TorusGeometry(HR+0.05,0.05,8,28),M(lk.beanie,{roughness:0.9})));rim.rotation.x=Math.PI/2;rim.position.y=HH/2-0.12;
    const pp=add(mesh(new T.SphereGeometry(0.08,12,10),M(lk.pom||'#ffffff',{roughness:1})));pp.position.y=HH/2+0.2;}
  if(lk.tophat){const hm=M(lk.tophat,{roughness:0.4});const b=add(mesh(new T.CylinderGeometry(0.4,0.4,0.03,28),hm));b.position.y=HH/2+0.02;const c=add(mesh(new T.CylinderGeometry(0.24,0.25,0.42,24),hm));c.position.y=HH/2+0.24;
    const band=add(mesh(new T.CylinderGeometry(0.255,0.255,0.07,24),M(lk.band||'#e0335a')));band.position.y=HH/2+0.08;}
  if(lk.crown){const gm=M('#ffd23f',{metalness:0.8,roughness:0.25,emissive:new T.Color('#5a4000'),emissiveIntensity:0.3});const r=add(mesh(new T.CylinderGeometry(0.24,0.22,0.1,20,1,true),gm));r.material.side=T.DoubleSide;r.position.y=HH/2+0.06;
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const sp=add(mesh(new T.ConeGeometry(0.05,0.14,6),gm));sp.position.set(Math.sin(a)*0.22,HH/2+0.17,Math.cos(a)*0.22);}
    const gem=add(mesh(new T.SphereGeometry(0.04,10,8),M('#ff3d6e',{emissive:new T.Color('#ff3d6e'),emissiveIntensity:0.6})));gem.position.set(0,HH/2+0.06,0.24);}
  if(lk.ears){for(const s of [-1,1]){const e=add(mesh(new T.ConeGeometry(0.1,0.2,4),M(lk.ears)));e.position.set(s*0.19,HH/2+0.1,0);e.rotation.z=-s*0.35;
      const i2=add(mesh(new T.ConeGeometry(0.05,0.12,4),M(lk.earIn||'#ffc2dc')));i2.position.set(s*0.19,HH/2+0.08,0.05);i2.rotation.z=-s*0.35;}}
  if(lk.horns){for(const s of [-1,1]){const e=add(mesh(new T.ConeGeometry(0.06,0.2,10),M('#c41f3d',{emissive:new T.Color('#5a0010'),emissiveIntensity:0.4})));e.position.set(s*0.16,HH/2+0.06,0.05);e.rotation.z=-s*0.4;}}
  if(lk.bow){for(const s of [-1,1]){const w=add(mesh(new T.ConeGeometry(0.09,0.16,4),M(lk.bow)));w.position.set(0.16+s*0.08,HH/2+0.02,0.1);w.rotation.z=s*Math.PI/2;}const k=add(mesh(new T.SphereGeometry(0.04,8,8),M(lk.bow)));k.position.set(0.16,HH/2+0.02,0.1);}
  if(lk.headband){const h=add(mesh(new T.TorusGeometry(HR+0.025,0.035,8,28),M(lk.headband)));h.rotation.x=Math.PI/2;h.position.y=0.17;}
  if(lk.halo){const h=add(mesh(new T.TorusGeometry(0.26,0.03,8,28),new T.MeshBasicMaterial({color:new T.Color(lk.halo),toneMapped:false})));h.rotation.x=Math.PI/2;h.position.y=HH/2+0.22;}
  if(lk.chain){const gm=M('#ffd23f',{metalness:0.85,roughness:0.2});const c=mesh(new T.TorusGeometry(0.2,0.022,8,24),gm);c.rotation.x=Math.PI/2+0.35;c.position.set(0,1.2,0.06);g.add(c);const pd=mesh(new T.CylinderGeometry(0.06,0.06,0.02,12),gm);pd.rotation.x=Math.PI/2;pd.position.set(0,1.05,0.16);g.add(pd);}
  if(lk.backpack){const b=mesh(new T.BoxGeometry(0.42,0.46,0.18),M(lk.backpack));b.position.set(0,0.98,-0.22);g.add(b);}
  if(lk.scarf){const s=mesh(new T.TorusGeometry(0.2,0.07,8,20),M(lk.scarf,{roughness:0.9}));s.rotation.x=Math.PI/2;s.position.set(0,1.27,0);s.scale.set(1.2,1.2,1);g.add(s);}
  return g;};
})();
// ---- each teammate gets a distinct Roblox look ----
const MATE_STYLES=[
 {top:'blazer',col:'#1f2233',inner:'#ffffff',hair:'swept',hc:'#f2d16b',shades:true,chain:true,pants:'#1f2233',shoe:'#111'},
 {top:'hoodie',col:'#ff8ac6',hair:'short',hc:'#2a1a12',beanie:'#ffd23f',pom:'#ff6b9a',pants:'#3a5a9a',denim:true},
 {top:'blazer',col:'#2f6fe0',inner:'#fff',hair:'spiky',hc:'#1a1a2a',headband:'#ff3d6e',chain:true,pants:'#2b2b30'},
 {top:'tee',col:'#ffffff',hair:'long',hc:'#ff8ac6',ears:'#ff8ac6',bow:'#ff3d9a',skirt:true,pants:'#ff8ac6',shoe:'#ffffff'},
 {top:'jacket',pat:'plaid',col:'#c8323c',col2:'#2b2b30',hair:'spiky',hc:'#e8e8ee',ears:'#9aa0ad',earIn:'#5a5f6d',shades:'#ff3d3d',pants:'#2b2b30'},
 {top:'tee',col:'#2b7bd6',skin:'#f5d33b',hair:'bald',pants:'#7fbf3f',shoe:'#7fbf3f'},
 {top:'hoodie',col:'#18181f',hair:'long',hc:'#111',phones:'#ff3d6e',mask:'#111118',pants:'#2b2b30',shoe:'#e8e8e8'},
 {top:'blazer',col:'#1f7a55',inner:'#f3efe4',hair:'short',hc:'#3a2a1a',tophat:'#22222a',band:'#ffd23f',glasses:true,chain:true,pants:'#22222a'},
 {top:'hoodie',col:'#c48bff',hair:'pony',hc:'#7a4ad6',beanie:'#4dd4c6',backpack:'#ffd23f',pants:'#3a5a9a',denim:true},
 {top:'tee',col:'#ffd23f',hair:'short',hc:'#1a120c',afro:true,skin:'#b9804f',shades:'#3de0ff',pants:'#4a3b2e'},
 {top:'tee',col:'#ff8a3d',hair:'bun',hc:'#ff6b4a',twin:true,bow:'#ffffff',skirt:true,pants:'#2b2b30',skin:'#f3d2b3'},
 {top:'hoodie',col:'#8a8f9c',hair:'cap',hc:'#1a1a1a',capc:'#15151c',backpack:'#e0335a',pants:'#2b2b30'},
 {top:'jacket',pat:'plaid',col:'#ff9ec4',col2:'#ffffff',hair:'bun',hc:'#2a1a12',bow:'#ff3d9a',skin:'#d9a27a',pants:'#3a5a9a',denim:true},
 {top:'tee',col:'#3fbf8f',hair:'spiky',hc:'#c8a060',headband:'#ffffff',glasses:true,pants:'#2b3a6b',scarf:'#ffd23f'}];
GOODS.forEach((m,i)=>{m.style=MATE_STYLES[i%MATE_STYLES.length];});
const BAD_STYLES=[
 {top:'hoodie',col:'#9aa0b8',hair:'short',hc:'#555',pants:'#555a70'},
 {top:'tee',col:'#7a7f9a',hair:'swept',hc:'#2a2a38',pants:'#333'},
 {top:'tee',col:'#8fa8ff',hair:'long',hc:'#2a2a38',beanie:'#5b6bd6',pom:'#ffffff',pants:'#5b6bd6'},
 {top:'hoodie',col:'#3a3d58',hair:'short',hc:'#111',shades:true,phones:'#3de0ff',pants:'#222'},
 {top:'hoodie',col:'#2b2b30',hair:'cap',hc:'#111',capc:'#2b2b30',pants:'#222'},
 {top:'jacket',pat:'plaid',col:'#8a2030',col2:'#2b2b30',hair:'spiky',hc:'#2a0a10',horns:true,pants:'#222'},
 {top:'hoodie',col:'#5b6378',hair:'pony',hc:'#2a2a38',phones:'#ff8ac6',pants:'#3a5a9a',denim:true},
 {top:'blazer',col:'#4a4e6e',inner:'#fff',hair:'bun',hc:'#2a2a38',pants:'#333'}];
BADS.forEach((m,i)=>{m.style=BAD_STYLES[m.kind%BAD_STYLES.length];});
// townsfolk: a dozen looks cycled through the crowd
const CROWD=[MATE_STYLES[1],MATE_STYLES[3],MATE_STYLES[5],MATE_STYLES[9],MATE_STYLES[11],MATE_STYLES[8],MATE_STYLES[12],MATE_STYLES[4],MATE_STYLES[6],MATE_STYLES[10],MATE_STYLES[13],MATE_STYLES[0],MATE_STYLES[2],MATE_STYLES[7]];
TOWNFOLK.forEach((p,i)=>{p.style=CROWD[i%CROWD.length];});
walker=function(p,t,opt={}){const x=((p.x+p.v*t)%1500+1500)%1500-110,sw=Math.sin(t*6+p.ph)*0.5;const bob=Math.abs(Math.sin(t*6+p.ph))*3;
  drawMate(x,p.y-bob,p.s,{shirt:p.shirt,hair:p.hair,hc:p.hc,style:p.style},opt.mood||'happy',{flip:p.v<0,armL:sw,armR:-sw,walk:true});
  if(opt.orbs!==false)orb(x+(p.v<0?-34:34)*p.s*2,p.y-150*p.s-14+Math.sin(t*2+p.ph)*5,6+p.s*6,p.oc,opt.dim?0.35:1,t);return x;};
// ===== Game 3: 3D portrait cards (each teammate rendered as a Roblox avatar bust) =====
const PORT=(function(){const E=E3D;let R=null,S=null,cam=null;const cache={};const PW=220,PH=264;
  function init(){const T=E.T;R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(PW,PH,false);
    R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
    S=new T.Scene();S.add(new T.HemisphereLight(0xffffff,0x8a7a6a,1.6));const d=new T.DirectionalLight(0xffffff,2.2);d.position.set(2,4,5);S.add(d);const rim=new T.DirectionalLight(0xbfe6ff,1.2);rim.position.set(-3,2,-2);S.add(rim);
    cam=new T.PerspectiveCamera(28,PW/PH,0.1,50);cam.position.set(0.45,1.62,3.9);cam.lookAt(0,1.5,0);}
  const BADMOOD=['neutral','neutral','tired','neutral','neutral','angry','confused','tired'];
  function get(m){const key=m.bad?'b'+m.kind:'g'+m.name;if(cache[key])return cache[key];if(!E.T)return null;
    try{if(!R)init();const lk=E.look('mate',m);const o=E.makeChar('mate',lk);const P=o.userData.P;
      if(P.chair)P.chair.visible=false;o.rotation.y=-0.18;
      const mood=m.bad?BADMOOD[m.kind%8]:'happy';if(P.face&&!P.logo)P.face.material=E.face(mood,lk.glasses);
      if(m.bad&&m.kind===5){P.armL.rotation.set(0,0,0.5);P.armR.rotation.set(0,0,-0.5);}
      else if(!m.bad&&P.armR){P.armR.rotation.set(-0.5,0,0.35);}
      S.add(o);R.render(S,cam);S.remove(o);
      const c=document.createElement('canvas');c.width=PW;c.height=PH;c.getContext('2d').drawImage(R.domElement,0,0);return cache[key]=c;}catch(e){console.warn('portrait',e);return null;}}
  return {get,PW,PH};})();
{const _tp=teamPortrait;const BGS=['#ffe9b8','#d8ecff','#ffd9e6','#dff7e6','#efe0ff','#ffe2cc','#d6f5f5'];
teamPortrait=function(x,y,w,h,m,mono=false){const img=PORT.get(m);if(!img)return _tp(x,y,w,h,m,mono);
  ctx.save();rr(x,y,w,h,10);ctx.clip();
  const i=Math.max(0,GOODS.indexOf(m));const g=ctx.createLinearGradient(x,y,x,y+h);
  if(m.bad){g.addColorStop(0,'#5a5f82');g.addColorStop(1,'#2a2d45');}else{g.addColorStop(0,'#fffaf0');g.addColorStop(1,BGS[i%BGS.length]);}
  ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  // baseplate studs, like a Roblox backdrop
  ctx.fillStyle=m.bad?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.05)';const st=Math.max(10,w/6);for(let yy=y+st/2;yy<y+h;yy+=st)for(let xx=x+st/2;xx<x+w;xx+=st){ctx.beginPath();ctx.arc(xx,yy,st*0.22,0,7);ctx.fill();}
  const sc=Math.max(w/PORT.PW,h/PORT.PH);if(mono)ctx.filter='grayscale(1)';if(m.bad&&m.kind===0)ctx.globalAlpha=0.5;
  ctx.drawImage(img,x+(w-PORT.PW*sc)/2,y+(h-PORT.PH*sc)*0.3,PORT.PW*sc,PORT.PH*sc);ctx.globalAlpha=1;ctx.filter='none';
  if(m.bad){const s=Math.min(w,h)/100,rx=x+w-20*s,ty=y+18*s;
    if(m.kind===1){rr(x+w-46*s,y+h-36*s,40*s,28*s,4*s);ink('#fff',2);txt('BÌA',x+w-26*s,y+h-16*s,13*s,C.ink,'center',900);}
    if(m.kind===2)txtO('Zz',rx,ty+8*s,22*s,C.ai,'center',4);
    if(m.kind===4){rr(x+w-56*s,y+6*s,50*s,24*s,8*s);ink('#fff',2);txt('Seen',x+w-31*s,y+23*s,13*s,C.grey,'center',800);}
    if(m.kind===5){ctx.beginPath();ctx.moveTo(rx+4*s,ty-10*s);ctx.lineTo(rx-6*s,ty+10*s);ctx.lineTo(rx+6*s,ty+8*s);ctx.lineTo(rx-2*s,ty+30*s);ink(C.gold,2);}
    if(m.kind===6){rr(x+10*s,y+h-44*s,18*s,30*s,4*s);ink(C.ink,2);ctx.fillStyle=C.threat;ctx.fillRect(x+13*s,y+h-40*s,12*s,20*s);}
    if(m.kind===7){ell(rx,ty+4*s,14*s,14*s);ink('#fff',2.5);ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(rx,ty+4*s);ctx.lineTo(rx,ty-6*s);ctx.moveTo(rx,ty+4*s);ctx.lineTo(rx+7*s,ty+8*s);ctx.stroke();}}
  ctx.restore();};}
