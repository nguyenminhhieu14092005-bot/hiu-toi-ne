// ===== Update 9b: Roblox-style look (Rô Tới Chơi): R6 proportions, big readable faces, seats, crisp item textures =====
(function(){
const E=E3D;
// ---------- faces: 320x256 texture wrapped on the front of the head ----------
function rbxFace(mood,glasses,robot){const k='rf'+mood+(glasses?'g':'')+(robot?'r':'');if(E.faces[k])return E.faces[k];
  const t=E.tex(320,256,(w,h)=>{const c=ctx;const L=110,R=210,EY=112;c.lineCap='round';c.lineJoin='round';
    const ink='#141020';const st=(lw,col=ink)=>{c.lineWidth=lw;c.strokeStyle=col;c.stroke();};const fi=(col=ink)=>{c.fillStyle=col;c.fill();};
    const oval=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);};
    const line=(a,b,cc,d,lw)=>{c.beginPath();c.moveTo(a,b);c.lineTo(cc,d);st(lw);};
    const eye=(x,y,rx=15,ry=22)=>{oval(x,y,rx,ry);fi();oval(x-5,y-8,5.5,6.5);fi('#fff');};
    if(robot){c.beginPath();c.roundRect(28,40,264,176,34);fi('#0f2238');c.lineWidth=8;c.strokeStyle='#5d6a86';c.stroke();
      c.shadowColor='#3de0ff';c.shadowBlur=18;c.strokeStyle='#3de0ff';c.fillStyle='#3de0ff';
      if(mood==='cry'){line(90,105,130,125,12);line(230,105,190,125,12);c.beginPath();c.moveTo(120,182);c.quadraticCurveTo(160,160,200,182);st(10,'#3de0ff');
        c.shadowBlur=0;c.beginPath();c.roundRect(222,58,44,22,5);st(4,'#ff5b6e');c.fillStyle='#ff5b6e';c.fillRect(227,63,8,12);}
      else if(mood==='happy'){c.beginPath();c.arc(L,EY+18,22,Math.PI*1.1,Math.PI*1.9);st(12,'#3de0ff');c.beginPath();c.arc(R,EY+18,22,Math.PI*1.1,Math.PI*1.9);st(12,'#3de0ff');c.beginPath();c.arc(160,150,34,0.2*Math.PI,0.8*Math.PI);st(11,'#3de0ff');}
      else{oval(L,EY+5,16,22);fi('#3de0ff');oval(R,EY+5,16,22);fi('#3de0ff');line(130,175,190,175,10);}
      c.shadowBlur=0;return;}
    // blush
    c.fillStyle='rgba(255,92,122,0.42)';oval(70,160,26,15);c.fill();oval(250,160,26,15);c.fill();
    if(mood==='happy'){
      c.beginPath();c.arc(L,EY+12,22,Math.PI*1.08,Math.PI*1.92);st(12);c.beginPath();c.arc(R,EY+12,22,Math.PI*1.08,Math.PI*1.92);st(12);
      c.beginPath();c.arc(L,64,26,Math.PI*1.2,Math.PI*1.8);st(9);c.beginPath();c.arc(R,64,26,Math.PI*1.2,Math.PI*1.8);st(9);
      c.beginPath();c.moveTo(108,150);c.lineTo(212,150);c.quadraticCurveTo(212,222,160,222);c.quadraticCurveTo(108,222,108,150);c.closePath();fi('#3b0a16');
      c.save();c.clip();c.fillStyle='#fff';c.fillRect(100,148,120,16);oval(160,214,34,20);fi('#ff6f8e');c.restore();
      c.beginPath();c.moveTo(108,150);c.lineTo(212,150);c.quadraticCurveTo(212,222,160,222);c.quadraticCurveTo(108,222,108,150);c.closePath();st(7);
    }else if(mood==='cry'){
      line(84,80,134,64,10);line(236,80,186,64,10);
      c.beginPath();c.arc(L,EY+2,18,0.15*Math.PI,0.85*Math.PI);st(10);c.beginPath();c.arc(R,EY+2,18,0.15*Math.PI,0.85*Math.PI);st(10);
      c.fillStyle='rgba(80,190,255,0.92)';c.fillRect(L-13,EY+14,26,142);c.fillRect(R-13,EY+14,26,142);c.fillStyle='rgba(255,255,255,0.6)';c.fillRect(L-8,EY+20,6,120);c.fillRect(R-8,EY+20,6,120);
      c.beginPath();c.moveTo(126,200);c.quadraticCurveTo(136,168,160,168);c.quadraticCurveTo(184,168,194,200);c.quadraticCurveTo(160,190,126,200);c.closePath();fi('#3b0a16');st(6);
    }else if(mood==='angry'){
      line(80,60,142,90,15);line(240,60,178,90,15);
      eye(L+2,EY+10,13,16);eye(R-2,EY+10,13,16);
      c.beginPath();c.roundRect(116,160,88,38,8);fi('#fff');st(7);line(116,179,204,179,4);for(let i=1;i<4;i++)line(116+i*22,160,116+i*22,198,4);
      c.strokeStyle='#e0283c';c.lineWidth=7;[[262,40,1],[282,58,-1]].forEach(([x,y])=>{c.beginPath();c.moveTo(x-12,y);c.quadraticCurveTo(x,y-4,x,y-12);c.moveTo(x+12,y);c.quadraticCurveTo(x,y+4,x,y+12);c.stroke();});
    }else if(mood==='confused'){
      line(86,82,132,80,10);c.beginPath();c.arc(R,62,26,Math.PI*1.15,Math.PI*1.85);st(10);
      eye(L,EY+6,11,15);eye(R,EY+2,17,24);
      c.beginPath();c.moveTo(126,182);c.quadraticCurveTo(140,168,154,182);c.quadraticCurveTo(168,196,182,180);c.quadraticCurveTo(190,172,196,178);st(9);
      c.beginPath();c.moveTo(262,40);c.quadraticCurveTo(278,66,270,78);c.quadraticCurveTo(256,82,254,68);c.closePath();fi('#5cc8ff');
    }else if(mood==='wise'){
      c.beginPath();c.arc(L,EY-6,20,0.15*Math.PI,0.85*Math.PI);st(10);c.beginPath();c.arc(R,EY-6,20,0.15*Math.PI,0.85*Math.PI);st(10);
      line(88,72,132,70,9);line(232,72,188,70,9);
      c.beginPath();c.moveTo(126,176);c.quadraticCurveTo(164,196,198,166);st(9);
    }else if(mood==='tired'){
      oval(L,EY+8,15,18);fi();oval(R,EY+8,15,18);fi();c.fillStyle='#f2c9a5';c.fillRect(L-20,EY-14,40,22);c.fillRect(R-20,EY-14,40,22);line(L-18,EY+8,L+18,EY+8,8);line(R-18,EY+8,R+18,EY+8,8);
      c.beginPath();c.arc(L,EY+24,16,0.2*Math.PI,0.8*Math.PI);st(5,'rgba(110,70,150,0.7)');c.beginPath();c.arc(R,EY+24,16,0.2*Math.PI,0.8*Math.PI);st(5,'rgba(110,70,150,0.7)');
      c.beginPath();c.moveTo(130,186);c.quadraticCurveTo(145,178,160,186);c.quadraticCurveTo(175,194,190,186);st(8);
    }else{
      line(88,74,132,70,10);line(232,74,188,70,10);eye(L,EY+6);eye(R,EY+6);
      c.beginPath();c.arc(160,150,36,0.22*Math.PI,0.78*Math.PI);st(9);
    }
    if(glasses){c.beginPath();c.roundRect(L-36,EY-26,72,62,14);c.roundRect(R-36,EY-26,72,62,14);c.fillStyle='rgba(170,220,255,0.18)';c.fill();st(9);line(L+36,EY,R-36,EY,8);}
  });
  return E.faces[k]=new E.T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false});}
E.face=function(mood,glasses){return rbxFace(mood,glasses,false);};

// ---------- body: R6 proportions, curved face, seat, deity heads ----------
const _make=E.makeChar.bind(E);
E.makeChar=function(kind,lk){const T=this.T;const dei=lk.deity;const lk2=Object.assign({},lk);if(dei){lk2.deity=null;lk2.noHead=false;}
  const g=_make(kind,lk2);const P=g.userData.P;
  if(P.torso){P.torso.scale.set(0.56/0.52,0.6/0.58,1);P.torso.position.y=0.96;}
  for(const [a,s] of [[P.armL,-1],[P.armR,1]])if(a){a.scale.set(0.25/0.18,1,0.26/0.2);a.position.set(s*0.405,1.26,0);}
  for(const [l,s] of [[P.legL,-1],[P.legR,1]])if(l){l.scale.set(0.27/0.22,1,1.1);l.position.x=s*0.14;}
  if(P.head){P.head.scale.setScalar(1.14);P.head.position.y=1.26+0.25*1.14;}
  if(P.face){if(lk.robot){P.face.geometry=new T.PlaneGeometry(0.58,0.46);P.face.material=rbxFace('happy',false,true);}
    else{P.face.geometry=new T.CylinderGeometry(0.304,0.304,0.46,24,1,true,-0.95,1.9);P.face.position.set(0,-0.02,0);}P.face.castShadow=false;P.face.renderOrder=2;}
  if(dei){const col=dei==='astra'?'#9ff5e0':'#ffd0a8';
    const halo=new T.Mesh(new T.TorusGeometry(0.34,0.035,8,32),new T.MeshBasicMaterial({color:new T.Color(col),toneMapped:false}));halo.position.y=0.5;P.head.add(halo);P.halo=halo;
    const em=dei==='astra'?new T.Mesh(new T.OctahedronGeometry(0.13),this.mat('#c9fff1',{emissive:new T.Color('#7ff0d8'),emissiveIntensity:0.8})):new T.Mesh(new T.SphereGeometry(0.1,14,10),this.mat('#ffe6cc',{emissive:new T.Color('#ff9a5a'),emissiveIntensity:0.6}));
    em.position.y=0.72;P.head.add(em);P.spin=em;
    const glow=new T.PointLight(dei==='astra'?0x7ff0d8:0xffb070,5,6);glow.position.y=1.2;g.add(glow);}
  // a simple chair, shown only for seated poses
  const ch=new T.Group();const wood=lk.robot?'#5d6a86':'#3a4a7a';
  const seat=this.box(0.62,0.08,0.56,wood);seat.position.set(0,0.6,0.1);ch.add(seat);
  const back=this.box(0.62,0.62,0.08,wood);back.position.set(0,0.95,-0.2);ch.add(back);
  for(const [x,z] of [[-0.26,-0.14],[0.26,-0.14],[-0.26,0.34],[0.26,0.34]]){const l=this.box(0.06,0.6,0.06,'#22263a');l.position.set(x,0.3,z);ch.add(l);}
  ch.visible=false;g.add(ch);P.chair=ch;
  g.traverse(o=>{if(o.isMesh&&o!==P.face)o.castShadow=true;});return g;};
const _look=E.look.bind(E);
E.look=function(kind,m){const l=_look(kind,m);if(kind==='astra')Object.assign(l,{noHead:false,hair:'long',hc:'#1d8f7a'});if(kind==='fable')Object.assign(l,{noHead:false,hair:'bun',hc:'#b4532a'});return l;};
const _char=E.char.bind(E);
E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char(kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(P.chair)P.chair.visible=!!opt.sit&&opt.atZ==null&&!!P.legL;
  if(P.legL&&opt.sit){P.legL.rotation.x=-1.45;P.legR.rotation.x=-1.45;}
  // idle breathing so the figures never look frozen
  if(P.torso&&!opt.walk){const b=Math.sin(state.t*2.4+x*0.01)*0.012;P.head.position.y=1.26+0.25*1.14+b;}
  return o;};
// robot screen face follows its mood
const _char2=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char2.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(o.userData.kind==='robot'&&P.face)P.face.material=rbxFace(mood==='cry'?'cry':mood==='happy'?'happy':'neutral',false,true);return o;};

// ---------- crisp items: unlit, untone-mapped textures at 3x ----------
E.ctex=function(key,w,h,fn){let t=this.texCache[key];if(t)return t;t=this.tex(Math.round(w*3),Math.round(h*3),()=>{ctx.scale(3,3);fn();});t.anisotropy=8;return this.texCache[key]=t;};
const _take=E.take.bind(E);
E.take=function(key,make){return _take(key,()=>{const o=make();o.traverse(n=>{if(!n.isMesh)return;const mt=n.material;
  if(/^card/.test(key)&&mt&&mt.isMeshStandardMaterial&&mt.transparent){n.material=new E.T.MeshBasicMaterial({transparent:true,toneMapped:false,side:E.T.FrontSide});}
  else if(mt&&mt.isMeshBasicMaterial&&mt.map)mt.toneMapped=false;});return o;});};
})();
