// ===== Update 11: Roblox 2017-2018 avatar style for every 3D character (soft blocks, C-hands, layered hair,
// jackets/hoodies/sneakers), AI logos as the deities' faces, smoother motion, Hiếu looks at the mouse. =====
(function(){
const E=E3D,T=E.T||window.THREE;const GC={};
// ---------- geometry helpers ----------
function rbox(w,h,d,r){const k=[w,h,d,r].map(v=>v.toFixed(3)).join();if(GC[k])return GC[k];r=Math.min(r,w/2-0.002,h/2-0.002,d/2-0.002);
  const s=new T.Shape();const x=-w/2+r,y=-h/2+r,ww=w-2*r,hh=h-2*r,c=r*0.0001;s.moveTo(x,y-0);s.lineTo(x+ww,y);s.lineTo(x+ww,y+hh);s.lineTo(x,y+hh);s.lineTo(x,y);
  const g=new T.ExtrudeGeometry(s,{depth:Math.max(0.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:4,curveSegments:4});g.center();g.computeVertexNormals();return GC[k]=g;}
function headGeo(R,h,r){const k='hd'+R+h+r;if(GC[k])return GC[k];const pts=[new T.Vector2(0,-h/2)];
  for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;pts.push(new T.Vector2(R-r+Math.cos(a)*r,-h/2+r+Math.sin(a)*r));}
  for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;pts.push(new T.Vector2(R-r+Math.cos(a)*r,h/2-r+Math.sin(a)*r));}pts.push(new T.Vector2(0,h/2));
  return GC[k]=new T.LatheGeometry(pts,40);}
const M=(col,o={})=>E.mat(col,Object.assign({roughness:0.62},o));
function mesh(g,m){const x=new T.Mesh(g,m);x.castShadow=true;x.receiveShadow=true;return x;}
// ---------- cloth textures ----------
const TX={};
function cloth(kind,a,b){const k=kind+a+b;if(TX[k])return TX[k];const t=E.tex(128,128,(w,h)=>{const c=ctx;c.fillStyle=a;c.fillRect(0,0,w,h);
    if(kind==='plaid'){c.fillStyle=b;c.globalAlpha=0.55;for(let i=0;i<4;i++){c.fillRect(i*32+4,0,16,h);c.fillRect(0,i*32+4,w,16);}c.globalAlpha=0.35;for(let i=0;i<4;i++){c.fillRect(i*32+4,0,16,h);c.fillRect(0,i*32+4,w,16);}
      c.globalAlpha=0.12;c.fillStyle='#000';for(let i=0;i<64;i++)c.fillRect(i*2,0,1,h);c.globalAlpha=1;}
    else if(kind==='knit'){c.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<64;i++)c.fillRect(0,i*2,w,1);c.fillStyle='rgba(0,0,0,0.06)';for(let i=0;i<32;i++)c.fillRect(i*4,0,1,h);}
    else if(kind==='denim'){c.fillStyle='rgba(255,255,255,0.07)';for(let i=-128;i<128;i+=3){c.save();c.translate(i,0);c.rotate(0.6);c.fillRect(0,0,1,300);c.restore();}}
  });t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(kind==='plaid'?1.6:2,kind==='plaid'?1.6:2);return TX[k]=t;}
const CM={};function clothMat(kind,a,b){const k=kind+a+b;return CM[k]||(CM[k]=new T.MeshStandardMaterial({map:cloth(kind,a,b||a),roughness:0.85}));}

// ---------- faces (Roblox classic: black oval eyes, thin brows, open grin) ----------
function face2(mood,glasses){const k='f2'+mood+(glasses?'g':'');if(E.faces[k])return E.faces[k];
  const t=E.tex(320,256,(w,h)=>{const c=ctx;const L=122,R=198,EY=104;c.lineCap='round';c.lineJoin='round';const ink='#16121c';
    const st=(lw,col=ink)=>{c.lineWidth=lw;c.strokeStyle=col;c.stroke();};const fi=(col=ink)=>{c.fillStyle=col;c.fill();};const ov=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);};
    const eye=(x,y,rx=13,ry=21)=>{ov(x,y,rx,ry);fi();ov(x-4,y-8,4,5);fi('#fff');};
    const brow=(x,y,tilt,lw=7)=>{c.beginPath();c.moveTo(x-20,y+tilt);c.quadraticCurveTo(x,y-8,x+20,y-tilt);st(lw);};
    const grin=(big)=>{c.beginPath();c.moveTo(118,150);c.quadraticCurveTo(160,158,202,150);c.quadraticCurveTo(198,big?214:196,160,big?216:198);c.quadraticCurveTo(122,big?214:196,118,150);c.closePath();fi('#4a0d16');
      c.save();c.clip();c.fillStyle='#fff';c.fillRect(110,146,100,17);ov(160,big?214:198,30,16);fi('#e0606e');c.restore();};
    if(mood==='happy'){brow(L,66,4);brow(R,62,-6);eye(L,EY);eye(R,EY);grin(true);}
    else if(mood==='blink'){brow(L,70,2);brow(R,68,-2);c.beginPath();c.moveTo(L-14,EY+4);c.quadraticCurveTo(L,EY+12,L+14,EY+4);st(7);c.beginPath();c.moveTo(R-14,EY+4);c.quadraticCurveTo(R,EY+12,R+14,EY+4);st(7);c.beginPath();c.arc(160,140,30,0.25*Math.PI,0.75*Math.PI);st(7);}
    else if(mood==='cry'){c.beginPath();c.moveTo(L-20,74);c.lineTo(L+18,62);st(7);c.beginPath();c.moveTo(R+20,74);c.lineTo(R-18,62);st(7);
      c.beginPath();c.arc(L,EY+2,14,0.1*Math.PI,0.9*Math.PI);st(7);c.beginPath();c.arc(R,EY+2,14,0.1*Math.PI,0.9*Math.PI);st(7);
      c.fillStyle='rgba(90,195,255,0.9)';c.fillRect(L-9,EY+12,18,150);c.fillRect(R-9,EY+12,18,150);
      c.beginPath();c.moveTo(132,196);c.quadraticCurveTo(160,160,188,196);c.quadraticCurveTo(160,186,132,196);c.closePath();fi('#4a0d16');}
    else if(mood==='angry'){c.beginPath();c.moveTo(L-22,56);c.lineTo(L+16,80);st(10);c.beginPath();c.moveTo(R+22,56);c.lineTo(R-16,80);st(10);
      eye(L+2,EY+6,12,15);eye(R-2,EY+6,12,15);c.beginPath();c.roundRect(126,156,68,30,7);fi('#fff');st(6);c.beginPath();c.moveTo(126,171);c.lineTo(194,171);st(3);}
    else if(mood==='confused'){c.beginPath();c.moveTo(L-18,74);c.lineTo(L+18,72);st(7);brow(R,54,-8);eye(L,EY+4,10,15);eye(R,EY,14,22);
      c.beginPath();c.moveTo(134,174);c.quadraticCurveTo(146,164,158,174);c.quadraticCurveTo(170,184,184,170);st(7);}
    else if(mood==='wise'){brow(L,66,2);brow(R,66,-2);c.beginPath();c.arc(L,EY-4,14,0.15*Math.PI,0.85*Math.PI);st(7);c.beginPath();c.arc(R,EY-4,14,0.15*Math.PI,0.85*Math.PI);st(7);c.beginPath();c.moveTo(134,166);c.quadraticCurveTo(164,184,190,158);st(7);}
    else if(mood==='tired'){brow(L,72,0);brow(R,72,0);ov(L,EY+8,12,14);fi();ov(R,EY+8,12,14);fi();c.fillStyle='#f3cfa9';c.fillRect(L-16,EY-14,32,20);c.fillRect(R-16,EY-14,32,20);
      c.beginPath();c.moveTo(L-14,EY+6);c.lineTo(L+14,EY+6);st(6);c.beginPath();c.moveTo(R-14,EY+6);c.lineTo(R+14,EY+6);st(6);c.beginPath();c.moveTo(138,176);c.quadraticCurveTo(160,168,182,176);st(7);}
    else{brow(L,68,3);brow(R,66,-3);eye(L,EY);eye(R,EY);grin(false);}
    if(glasses){c.beginPath();c.roundRect(L-32,EY-26,64,54,12);c.roundRect(R-32,EY-26,64,54,12);c.fillStyle='rgba(170,220,255,0.15)';c.fill();st(7);c.beginPath();c.moveTo(L+32,EY);c.lineTo(R-32,EY);st(6);}
  });return E.faces[k]=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false});}
// AI marks drawn in the same flat style (simplified, not the official artwork)
function logoFace(which){const k='logo'+which;if(E.faces[k])return E.faces[k];
  const t=E.tex(320,256,(w,h)=>{const c=ctx;c.save();c.translate(160,128);c.scale(1.18,1.18);
    if(which==='claude'){c.fillStyle='#d97757';for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6+(i%2?0.08:0));const l=i%3===0?92:i%3===1?78:84;c.beginPath();c.moveTo(-9,-8);c.quadraticCurveTo(-6,-l*0.6,-3,-l);c.quadraticCurveTo(0,-l-6,3,-l);c.quadraticCurveTo(6,-l*0.6,9,-8);c.closePath();c.fill();c.restore();}
      c.beginPath();c.arc(0,0,20,0,7);c.fill();}
    else{c.strokeStyle='#111';c.lineWidth=15;c.lineCap='round';c.lineJoin='round';
      for(let i=0;i<6;i++){c.save();c.rotate(i*Math.PI/3);c.beginPath();c.moveTo(-30,-52);c.quadraticCurveTo(-46,-86,-6,-92);c.quadraticCurveTo(30,-94,40,-62);c.lineTo(26,-14);c.stroke();c.restore();}}
    c.restore();});
  return E.faces[k]=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false});}
E.face=function(mood,glasses){return face2(mood,glasses);};

// ---------- looks ----------
const HAIRS=['swept','short','long','spiky','bun','pony','cap'];
const _look=E.look.bind(E);
E.look=function(kind,m={}){switch(kind){
  case 'hieu':return{top:'jacket',pat:'plaid',col:'#5aa6c2',col2:'#f3efe4',inner:'#fbfbfb',hood:'#f4f4f4',pants:'#2b2b30',shoe:'#f1efe8',hair:'swept',hc:'#6b3d22',phones:'#8fd8f2'};
  case 'boss':return{top:'blazer',col:'#e0335a',inner:'#fff6f8',pants:'#2a1530',skirt:true,shoe:'#c41f4d',hair:'bun',hc:'#24131f',held:'folder'};
  case 'marketer':return{top:'hoodie',col:'#3fbf8f',pants:'#3a5a9a',denim:true,shoe:'#ffffff',hair:'pony',hc:'#7a4424',held:'phone'};
  case 'dev':return{top:'hoodie',col:'#5b6378',pants:'#1f2747',shoe:'#e8e8e8',hair:'short',hc:'#241b22',glasses:true,phones:'#ff3d6e',held:'laptop'};
  case 'fortune':return{top:'robe',col:'#8a5a2b',robe:true,hair:'bald',hat:'#e8c36a',beard:true,glasses:true,held:'ball'};
  case 'robot':return{robot:true,col:'#c9d3e6',pants:'#8a94ad',shoe:'#4a5060'};
  case 'astra':return{top:'robe',col:'#10a37f',float:true,deity:'astra',hair:'none',headCol:'#f7f7f7'};
  case 'fable':return{top:'robe',col:'#e8875a',float:true,deity:'fable',hair:'none',headCol:'#f5efe3',held:'book'};
  default:{const i=(m.hair||0);const tops=['jacket','hoodie','tee','hoodie','jacket','tee','tee'];const tp=tops[i%tops.length];
    return{top:tp,pat:tp==='jacket'?'plaid':'',col:m.shirt||'#5b8cff',col2:'#f3efe4',inner:'#fbfbfb',pants:['#2b3a6b','#2b2b30','#3a5a9a','#4a3b2e'][i%4],denim:i%2===0,shoe:['#f1efe8','#2b2b30','#e8604c'][i%3],hair:HAIRS[i%HAIRS.length],hc:m.hc||'#2b1d14',capc:m.shirt};}}};

// ---------- the avatar ----------
E.makeChar=function(kind,lk){const g=new T.Group(),P={};const skin='#f2c9a0',SK=M(skin,{roughness:0.5});
  const topMat=lk.pat==='plaid'?clothMat('plaid',lk.col,lk.col2):clothMat('knit',lk.col);
  const cuff=M(lk.top==='jacket'?'#f3efe4':lk.col);
  // legs + sneakers (or robe / skirt)
  if(lk.float||lk.robe){const r=mesh(new T.CylinderGeometry(lk.float?0.3:0.32,lk.float?0.52:0.46,lk.float?1.3:1.2,20,1,lk.float),M(lk.col,lk.float?{side:T.DoubleSide,emissive:new T.Color(lk.col),emissiveIntensity:0.18}:{}));r.position.y=lk.float?0.62:0.6;g.add(r);
    const belt=mesh(new T.TorusGeometry(0.31,0.035,8,24),M('#f3d36b'));belt.rotation.x=Math.PI/2;belt.position.y=1.0;g.add(belt);}
  else{const pm=lk.denim?clothMat('denim',lk.pants):M(lk.pants);
    for(const s of [-1,1]){const leg=new T.Group();leg.position.set(s*0.14,0.66,0);
      const th=mesh(rbox(0.27,0.56,0.27,0.05),lk.skirt?SK:pm);th.position.y=-0.3;leg.add(th);
      const sh=mesh(rbox(0.29,0.13,0.36,0.05),M(lk.shoe||'#f1efe8',{roughness:0.5}));sh.position.set(0,-0.6,0.04);leg.add(sh);
      const sole=mesh(rbox(0.3,0.04,0.37,0.015),M('#fafafa'));sole.position.set(0,-0.665,0.04);leg.add(sole);
      if(!lk.skirt){const lace=mesh(new T.BoxGeometry(0.16,0.02,0.1),M('#d8d4c8'));lace.position.set(0,-0.535,0.12);leg.add(lace);}
      g.add(leg);P[s<0?'legL':'legR']=leg;}
    if(lk.skirt){const sk=mesh(new T.CylinderGeometry(0.29,0.36,0.34,20),M(lk.pants));sk.position.y=0.62;g.add(sk);}}
  // torso: inner shirt + top layer
  if(!lk.float&&!lk.robe){
    const tor=mesh(rbox(0.56,0.62,0.28,0.07),lk.robot?M(lk.col,{metalness:0.4,roughness:0.35}):(lk.top==='jacket'||lk.top==='blazer')?M(lk.inner):topMat);tor.position.y=0.96;g.add(tor);P.torso=tor;
    if(lk.top==='jacket'||lk.top==='blazer'){const jm=lk.top==='blazer'?M(lk.col):topMat;
      for(const s of [-1,1]){const pn=mesh(rbox(0.2,0.6,0.07,0.03),jm);pn.position.set(s*0.19,0.96,0.12);g.add(pn);const sd=mesh(rbox(0.07,0.6,0.27,0.03),jm);sd.position.set(s*0.255,0.96,0);g.add(sd);}
      const bk=mesh(rbox(0.56,0.6,0.07,0.03),jm);bk.position.set(0,0.96,-0.12);g.add(bk);
      const hem=mesh(rbox(0.58,0.07,0.3,0.03),M(lk.top==='blazer'?lk.col:'#f3efe4'));hem.position.y=0.67;g.add(hem);}
    if(lk.hood||lk.top==='hoodie'){const hc=lk.hood||lk.col;const hd=mesh(new T.TorusGeometry(0.2,0.075,10,24),M(hc));hd.rotation.x=Math.PI/2;hd.position.set(0,1.27,-0.02);hd.scale.set(1.15,1,1);g.add(hd);
      for(const s of [-1,1]){const dr=mesh(new T.CylinderGeometry(0.012,0.012,0.22,6),M('#e8e8e8'));dr.position.set(s*0.06,1.12,0.155);g.add(dr);}}
    if(lk.top==='hoodie'){const pk=mesh(rbox(0.34,0.14,0.04,0.02),topMat);pk.position.set(0,0.78,0.15);g.add(pk);}}
  else if(!lk.robot){const tor=mesh(rbox(0.5,0.5,0.28,0.08),M(lk.col));tor.position.y=1.06;g.add(tor);P.torso=tor;}
  // arms with C-shaped hands
  for(const s of [-1,1]){const arm=new T.Group();arm.position.set(s*0.405,1.25,0);
    const sl=mesh(rbox(0.25,0.5,0.26,0.07),lk.robot?M(lk.col,{metalness:0.4,roughness:0.35}):(lk.top==='tee'?SK:(lk.top==='blazer'||lk.robe||lk.float?M(lk.col):topMat)));sl.position.y=-0.24;arm.add(sl);
    if(lk.top==='tee'){const sv=mesh(rbox(0.27,0.2,0.28,0.06),topMat);sv.position.y=-0.08;arm.add(sv);}
    else if(!lk.robot){const cf=mesh(new T.CylinderGeometry(0.12,0.12,0.06,16),cuff);cf.position.y=-0.49;arm.add(cf);}
    const hand=mesh(new T.TorusGeometry(0.06,0.042,10,16,Math.PI*1.45),lk.robot?M('#8a94ad'):SK);hand.position.set(0,-0.59,0.02);hand.rotation.set(0,Math.PI/2,Math.PI*0.5+0.4);arm.add(hand);
    g.add(arm);P[s<0?'armL':'armR']=arm;}
  // head
  const head=new T.Group();head.position.y=1.545;g.add(head);P.head=head;
  const HR=0.31,HH=0.56;
  if(lk.robot){const hb=mesh(rbox(0.66,0.54,0.58,0.09),M('#c9d3e6',{metalness:0.45,roughness:0.3}));head.add(hb);
    const fc=new T.Mesh(new T.PlaneGeometry(0.56,0.44),E.face('happy'));fc.position.set(0,0,0.295);fc.renderOrder=2;head.add(fc);P.face=fc;
    const ant=mesh(new T.CylinderGeometry(0.02,0.02,0.3,8),M('#8a94ad'));ant.position.y=0.42;head.add(ant);const tip=mesh(new T.SphereGeometry(0.07,12,10),M('#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:1}));tip.position.y=0.6;head.add(tip);}
  else{const hd=mesh(headGeo(HR,HH,0.11),M(lk.headCol||skin,{roughness:0.5}));head.add(hd);
    const fc=new T.Mesh(new T.CylinderGeometry(HR+0.004,HR+0.004,HH-0.16,32,1,true,-0.95,1.9),lk.deity?logoFace(lk.deity==='fable'?'claude':'chatgpt'):E.face('neutral',lk.glasses));fc.renderOrder=2;head.add(fc);P.face=fc;P.logo=!!lk.deity;}
  // hair
  const hm=M(lk.hc||'#2b1d14',{roughness:0.75});
  const cap=()=>{const c=mesh(new T.SphereGeometry(HR+0.035,28,14,0,Math.PI*2,0,Math.PI*0.55),hm);c.scale.y=0.62;c.position.y=HH/2-0.1;head.add(c);
    const back=mesh(new T.CylinderGeometry(HR+0.03,HR+0.03,0.3,28,1,true,Math.PI*0.62,Math.PI*0.76*1.0),hm);back.material=hm;back.position.y=0.06;head.add(back);return c;};
  const tuft=(x,y,z,rx,rz,len=0.3,wd=0.1)=>{const t=mesh(new T.ConeGeometry(wd,len,6),hm);t.scale.z=0.55;t.position.set(x,y,z);t.rotation.set(rx,0,rz);head.add(t);};
  switch(lk.hair){
    case 'swept':{const c=cap();c.scale.set(1.08,0.78,1.08);
      const petal=(x,y,z,rx,ry,rz,sx=0.13,sy=0.06,sz=0.3)=>{const p=mesh(new T.SphereGeometry(1,14,10),hm);p.scale.set(sx,sy,sz);p.position.set(x,y,z);p.rotation.set(rx,ry,rz);head.add(p);};
      // top layers swept to Hiếu's right, like the reference avatar
      [[-0.16,0.36,0.08,-0.35,0.5,0.35],[-0.02,0.4,0.1,-0.45,0.4,0.15],[0.12,0.39,0.06,-0.4,0.3,-0.1],[0.24,0.33,0.02,-0.2,0.2,-0.45],[-0.26,0.3,-0.02,-0.1,0.6,0.7],
       [0.0,0.38,-0.12,0.35,0.2,0.1],[-0.18,0.32,-0.18,0.5,0.5,0.4],[0.18,0.32,-0.18,0.5,-0.3,-0.4],[0.3,0.2,-0.08,0.1,0.1,-1.0],[-0.31,0.2,-0.08,0.1,-0.1,1.0]].forEach(a=>petal(...a));
      // fringe over the forehead
      [[-0.16,0.22,0.27,1.15,0.4,0.55,0.1,0.05,0.19],[-0.03,0.24,0.29,1.2,0.3,0.3,0.1,0.05,0.2],[0.11,0.23,0.28,1.2,0.2,0.05,0.1,0.05,0.18],[0.23,0.2,0.23,1.1,-0.2,-0.3,0.09,0.05,0.15]].forEach(a=>petal(...a));
      // a couple of loose spikes on top
      tuft(-0.05,0.47,0.0,-0.5,0.3,0.2,0.06);tuft(0.1,0.46,-0.04,-0.4,-0.2,0.18,0.055);break;}
    case 'spiky':cap();for(let i=0;i<7;i++)tuft(-0.24+i*0.08,0.36,0.03-(i%2)*0.08,-0.15,(i-3)*0.22,0.3,0.08);break;
    case 'short':cap();[[-0.12,0.2,0.27,1.85,0.3],[0.06,0.21,0.28,1.9,-0.2]].forEach(([x,y,z,rx,rz])=>tuft(x,y,z,rx,rz,0.16,0.09));break;
    case 'pony':cap();{const p=mesh(new T.CapsuleGeometry(0.08,0.32,6,10),hm);p.position.set(0,0.0,-0.36);p.rotation.x=0.35;head.add(p);}break;
    case 'bun':cap();{const b=mesh(new T.SphereGeometry(0.14,16,12),hm);b.position.set(0,0.42,-0.1);head.add(b);}break;
    case 'long':cap();{const b=mesh(rbox(0.62,0.6,0.14,0.06),hm);b.position.set(0,-0.08,-0.26);head.add(b);for(const s of [-1,1]){const l=mesh(rbox(0.1,0.46,0.16,0.04),hm);l.position.set(s*0.31,-0.08,0.04);head.add(l);}}break;
    case 'cap':{cap();const c=mesh(new T.SphereGeometry(HR+0.05,24,12,0,Math.PI*2,0,Math.PI*0.5),M(lk.capc||'#e8604c'));c.scale.y=0.7;c.position.y=HH/2-0.08;head.add(c);const v=mesh(rbox(0.36,0.035,0.22,0.015),M(lk.capc||'#e8604c'));v.position.set(0,HH/2-0.07,0.36);head.add(v);}break;
  }
  if(lk.phones){const band=mesh(new T.TorusGeometry(HR+0.07,0.035,8,28,Math.PI),M(lk.phones));band.position.y=0.06;head.add(band);for(const s of [-1,1]){const e=mesh(new T.CylinderGeometry(0.11,0.11,0.09,20),M(lk.phones));e.rotation.z=Math.PI/2;e.position.set(s*(HR+0.04),0.0,0);head.add(e);const pad=mesh(new T.CylinderGeometry(0.085,0.085,0.03,20),M('#f4f4f4'));pad.rotation.z=Math.PI/2;pad.position.set(s*(HR+0.095),0,0);head.add(pad);}}
  if(lk.hat){const h=mesh(new T.ConeGeometry(0.62,0.42,24),M(lk.hat));h.position.y=0.46;head.add(h);}
  if(lk.beard){const b=mesh(new T.ConeGeometry(0.16,0.4,10),M('#f2f2f2'));b.rotation.x=Math.PI;b.position.set(0,-0.4,0.25);head.add(b);}
  if(lk.held){const h=lk.held;let m;
    if(h==='phone'){m=mesh(rbox(0.1,0.18,0.03,0.012),M('#15112b'));m.position.set(0,-0.62,0.1);P.armR.add(m);}
    if(h==='folder'){m=mesh(rbox(0.26,0.34,0.04,0.01),M('#ffd23f'));m.position.set(0.05,-0.62,0.14);P.armR.add(m);}
    if(h==='laptop'){m=new T.Group();m.add(mesh(rbox(0.6,0.04,0.4,0.015),M('#c9cde6')));const sc=mesh(rbox(0.6,0.4,0.03,0.015),M('#c9cde6'));sc.position.set(0,0.2,-0.2);m.add(sc);const scr=new T.Mesh(new T.PlaneGeometry(0.52,0.32),M('#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:0.6}));scr.position.set(0,0.2,-0.18);m.add(scr);m.position.set(0,0.95,0.38);g.add(m);}
    if(h==='ball'){m=new T.Mesh(new T.SphereGeometry(0.2,20,16),new T.MeshStandardMaterial({color:0x8fe8ff,emissive:0x3d9bff,emissiveIntensity:0.6,roughness:0.1,transparent:true,opacity:0.85}));m.position.set(0,0.78,0.42);g.add(m);}
    if(h==='book'){m=mesh(rbox(0.5,0.06,0.34,0.02),M('#fff4dc'));m.position.set(0,1.0,0.38);m.rotation.x=-0.5;g.add(m);}}
  if(lk.deity){const col=lk.deity==='astra'?'#9ff5e0':'#ffd0a8';const halo=new T.Mesh(new T.TorusGeometry(0.34,0.03,8,32),new T.MeshBasicMaterial({color:new T.Color(col),toneMapped:false}));halo.position.y=0.5;head.add(halo);P.halo=halo;
    const glow=new T.PointLight(lk.deity==='astra'?0x7ff0d8:0xffb070,5,6);glow.position.y=1.2;g.add(glow);}
  // chair (seated poses)
  const ch=new T.Group();const wd=M('#3a4a7a');const seat=mesh(rbox(0.62,0.08,0.56,0.03),wd);seat.position.set(0,0.6,0.1);ch.add(seat);const bk=mesh(rbox(0.62,0.62,0.08,0.03),wd);bk.position.set(0,0.95,-0.2);ch.add(bk);
  for(const [x,z] of [[-0.26,-0.14],[0.26,-0.14],[-0.26,0.34],[0.26,0.34]]){const l=mesh(new T.BoxGeometry(0.06,0.6,0.06),M('#22263a'));l.position.set(x,0.3,z);ch.add(l);}ch.visible=false;g.add(ch);P.chair=ch;
  P.face&&(P.face.castShadow=false);
  g.userData={P,kind,lk};return g;};

// ---------- motion: smoothing, blink, idle, look at the mouse ----------
const _char=E.char;
E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P,u=o.userData;
  if(P.logo&&P.face)P.face.material=logoFace(o.userData.lk.deity==='fable'?'claude':'chatgpt');
  const t=state.t,dt=u.lt!=null?Math.min(0.1,Math.max(0,t-u.lt)):1;u.lt=t;const k=1-Math.exp(-dt*14);
  // hover on Hiếu: look at the cursor, wave when the pointer is near him (not during mini-games / films)
  if(kind==='hieu'&&P.head){const hs=new T.Vector3();P.head.getWorldPosition(hs);hs.project(this.cam);const hx=(hs.x+1)/2*W,hy=(1-hs.y)/2*H;
    const mx=mouse.x,my=mouse.y,on=mx>-50;const dx=on?clamp((mx-hx)/520,-1,1):0,dy=on?clamp((my-hy)/520,-1,1):0;
    P.head.rotation.y=dx*0.65-o.rotation.y*0.5;P.head.rotation.x=dy*0.3;
    const calm=!/^mg|intro|cut/.test(state.scene);const near=on&&Math.abs(mx-hx)<90&&my>hy-80&&my<hy+260;
    if(calm&&near&&!opt.sit){P.armR.rotation.set(0,0,2.5+Math.sin(t*10)*0.35);if(P.face&&mood!=='cry')P.face.material=E.face('happy');u.hop=(u.hop||0)+dt;o.position.y+=Math.abs(Math.sin(u.hop*7))*0.06*o.scale.y;}
    else u.hop=0;}
  else if(P.head&&!P.logo){P.head.rotation.y=Math.sin(t*0.7+x)*0.08;}
  // blink every few seconds
  if(P.face&&!P.logo&&u.kind!=='robot'&&(mood==='neutral'||mood==='confused'||mood==='angry'||!mood)){const ph=(t+((x*13)%3))%3.6;if(ph<0.12)P.face.material=E.face('blink');}
  // smooth the limbs toward their target pose
  for(const n of ['armL','armR','legL','legR','head']){const p=P[n];if(!p)continue;const r=p.rotation;const pv=u['p_'+n];
    if(pv&&dt<0.1){r.x=pv.x+(r.x-pv.x)*k;r.y=pv.y+(r.y-pv.y)*k;r.z=pv.z+(r.z-pv.z)*k;}u['p_'+n]={x:r.x,y:r.y,z:r.z};}
  const ry=o.rotation.y;if(u.pry!=null&&dt<0.1)o.rotation.y=u.pry+(ry-u.pry)*k;u.pry=o.rotation.y;
  // soft idle sway
  if(P.torso&&!opt.walk&&!opt.sit){o.rotation.z=Math.sin(t*1.6+x*0.02)*0.015;}
  return o;};
})();
