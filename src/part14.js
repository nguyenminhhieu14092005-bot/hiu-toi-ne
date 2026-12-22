// ===== Update 15: signature items replace the challenge shards =====
(function(){
const ITEMS=[
  {name:'Bút Chất Riêng',col:'#3fcf6a'},
  {name:'Thẻ Intern Thép',col:'#ff4f6e'},
  {name:'Cúp Cốt Iu',col:'#ffc21a'},
  {name:'Token Tiết Kiệm',col:'#2fd6ff'},
];
window.ITEMS=ITEMS;FRAGS.forEach((f,i)=>f.item=ITEMS[i].name);
const G='#5b6088',GD='#3d4166';
function shine(x,y,w,h){ctx.fillStyle='rgba(255,255,255,0.45)';rr(x,y,w,h,Math.min(w,h)/2);ctx.fill();}
// all items are drawn centred on (0,0), about 2.6r tall, Roblox-chunky with ink outlines
const DRAW=[
  // 0 golden-nib fountain pen (copywriting in your own voice)
  (r,on)=>{ctx.save();ctx.rotate(-0.62);const L=r*2.5,Wd=r*0.62;
    rr(-Wd/2,-L/2,Wd,L*0.62,Wd/2);ink(on?'#2fbf5c':G,3);
    rr(-Wd/2,-L/2+L*0.62-2,Wd,L*0.12,3);ink(on?'#ffd23f':GD,3);
    ctx.beginPath();ctx.moveTo(-Wd/2,-L/2+L*0.74);ctx.lineTo(Wd/2,-L/2+L*0.74);ctx.lineTo(0,L/2);ctx.closePath();ink(on?'#ffe27a':GD,3);
    ctx.beginPath();ctx.moveTo(0,-L/2+L*0.8);ctx.lineTo(0,L/2-6);ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke();ell(0,-L/2+L*0.8,2.6,2.6);ctx.fillStyle=C.ink;ctx.fill();
    rr(Wd/2-2,-L/2+6,Wd*0.28,L*0.42,3);ink(on?'#ffd23f':GD,2.5);
    if(on)shine(-Wd/2+4,-L/2+6,Wd*0.22,L*0.4);ctx.restore();},
  // 1 intern badge on a lanyard (survived the internship)
  (r,on)=>{const w=r*1.55,h=r*1.95,top=-h/2+r*0.2;
    ctx.beginPath();ctx.moveTo(-w*0.28,top);ctx.lineTo(-w*0.42,-r*1.45);ctx.lineTo(w*0.42,-r*1.45);ctx.lineTo(w*0.28,top);ctx.lineWidth=Math.max(4,r*0.2);ctx.strokeStyle=C.ink;ctx.stroke();ctx.lineWidth=Math.max(2,r*0.12);ctx.strokeStyle=on?'#ff4f6e':G;ctx.stroke();
    rr(-r*0.18,top-r*0.2,r*0.36,r*0.3,3);ink(on?'#c9cde6':GD,2.5);
    rr(-w/2,top,w,h,r*0.18);ink(on?'#ffffff':'#8a8fb3',3);
    ctx.save();rr(-w/2,top,w,h,r*0.18);ctx.clip();ctx.fillStyle=on?'#ff4f6e':GD;ctx.fillRect(-w/2,top,w,h*0.26);ctx.restore();rr(-w/2,top,w,h,r*0.18);ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
    ell(0,top+h*0.48,r*0.3,r*0.3);ink(on?'#f6c9a0':GD,2.5);
    if(r>=20){ctx.fillStyle=on?C.ink:GD;for(let k=0;k<9;k++)ctx.fillRect(w*0.24+k*w*0.025,top+h*0.32,k%3?1.5:3,h*0.12);}if(r>=14)txt('INTERN',0,top+h*0.86,Math.max(8,r*0.34),on?C.ink:GD,'center',900);else{ctx.fillStyle=on?C.ink:GD;ctx.fillRect(-w*0.3,top+h*0.78,w*0.6,Math.max(2,r*0.12));}},
  // 2 trophy (the best teammates)
  (r,on)=>{const gc=on?'#ffc21a':G,gd=on?'#e0a000':GD;
    ctx.lineWidth=Math.max(5,r*0.28);ctx.strokeStyle=C.ink;for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*r*0.78,-r*0.6,r*0.38,s>0?-Math.PI/2:Math.PI/2,s>0?Math.PI/2:Math.PI*1.5);ctx.stroke();}
    ctx.lineWidth=Math.max(2.5,r*0.14);ctx.strokeStyle=gc;for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*r*0.78,-r*0.6,r*0.38,s>0?-Math.PI/2:Math.PI/2,s>0?Math.PI/2:Math.PI*1.5);ctx.stroke();}
    ctx.beginPath();ctx.moveTo(-r*0.85,-r*1.2);ctx.lineTo(r*0.85,-r*1.2);ctx.quadraticCurveTo(r*0.85,r*0.15,0,r*0.2);ctx.quadraticCurveTo(-r*0.85,r*0.15,-r*0.85,-r*1.2);ctx.closePath();ink(gc,3);
    rr(-r*0.16,r*0.15,r*0.32,r*0.42,2);ink(gd,3);rr(-r*0.42,r*0.5,r*0.84,r*0.16,r*0.06);ink(gc,2.5);rr(-r*0.72,r*0.64,r*1.44,r*0.5,r*0.08);ink(on?'#7a4a2a':GD,3);rr(-r*0.4,r*0.74,r*0.8,r*0.28,r*0.05);ink(on?'#ffd86b':G,2);
    if(on){ctx.save();ctx.translate(0,-r*0.55);ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr2=k%2?r*0.16:r*0.36;ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}ctx.closePath();ink('#fff4c2',2);ctx.restore();shine(-r*0.66,-r*1.1,r*0.18,r*0.75);}},
  // 3 AI token coin (ask short, save tokens)
  (r,on)=>{const R1=r*1.15;ell(0,r*0.2,R1,R1);ink(on?'#0f6f8f':GD,3);ell(0,0,R1,R1);ink(on?'#2fd6ff':G,3);if(r>=12){ctx.save();ctx.strokeStyle=on?'rgba(10,40,70,0.55)':'rgba(0,0,0,0.25)';ctx.lineWidth=1.5;for(let k=0;k<36;k++){const a=k/36*Math.PI*2;ctx.beginPath();ctx.moveTo(Math.cos(a)*R1*0.88,Math.sin(a)*R1*0.88);ctx.lineTo(Math.cos(a)*R1*0.97,Math.sin(a)*R1*0.97);ctx.stroke();}ctx.restore();}
    ell(0,0,R1*0.74,R1*0.74);ctx.lineWidth=3;ctx.strokeStyle=on?'#c9f6ff':GD;ctx.stroke();
    txtS('AI',0,R1*0.3,Math.max(9,R1*0.82),on?'#ffffff':'#8a8fb3','center',900,'alphabetic',0.22);
    if(on){ctx.save();ctx.beginPath();ctx.arc(0,0,R1,0,7);ctx.clip();ctx.fillStyle='rgba(255,255,255,0.35)';ctx.beginPath();ctx.ellipse(-R1*0.35,-R1*0.5,R1*0.22,R1*0.5,-0.6,0,7);ctx.fill();ctx.restore();}},
];
function sigItem(i,x,y,r,lit){ctx.save();ctx.translate(x,y);if(lit){ctx.shadowColor=ITEMS[i].col;ctx.shadowBlur=18;}
  ctx.lineJoin='round';DRAW[i](r,!!lit);ctx.restore();
  if(lit&&r>=16){const t=state.t*3+i;for(let k=0;k<3;k++){const a=t+k*2.1,d=r*1.6;const sx=x+Math.cos(a)*d,sy=y+Math.sin(a*1.3)*d*0.8,s=2+Math.max(0,Math.sin(t*2+k))*3;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(sx,sy-s*2);ctx.lineTo(sx+s*0.6,sy);ctx.lineTo(sx,sy+s*2);ctx.lineTo(sx-s*0.6,sy);ctx.closePath();ctx.fill();}}}
window.sigItem=sigItem;
const _shard=shard;
shard=function(x,y,r,col,lit){const i=FRAGS.findIndex(f=>f.col===col);if(i<0)return _shard(x,y,r,col,lit);sigItem(i,x,y,r,lit);};
// result screen: name the item you just earned
const RS=scenes.result,_rd=RS.draw;RS.draw=function(){_rd.call(this);const i=this.r.i,k=ease(clamp((this.t-0.4)*2,0,1));if(k<=0)return;ctx.globalAlpha=k;
  chip('Nhận item: '+ITEMS[i].name,640,100,'#ffffff',tint(ITEMS[i].col,-0.35),18);ctx.globalAlpha=1;};
// challenge card in the cut scenes: show the reward
const _cc=challengeCard;challengeCard=function(p,i,lines){_cc(p,i,lines);const k=popIn(p,0.2,0.4);if(k<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,k);
  font(17,800);const lab='Phần thưởng: '+ITEMS[i].name,w=ctx.measureText(lab).width+70;rr(640-w/2,384,w,38,19);ctx.fillStyle='rgba(10,12,30,0.8)';ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=ITEMS[i].col;ctx.stroke();
  sigItem(i,640-w/2+26,403,9,true);txtS(lab,640+14,409,17,'#ffffff','center',800);ctx.restore();};
})();

// ===== Update 15: fashion pass on the 3D avatars (layered streetwear, chunky sneakers, accessories) =====
(function(){if(typeof E3D==='undefined'||!E3D.makeChar)return;const E=E3D,T=E.T||window.THREE;
const M=(c,o={})=>E.mat(c,Object.assign({roughness:0.6},o));
const box=(w,h,d,c,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?M(c,o):c);m.castShadow=true;m.receiveShadow=true;return m;};
const STY={
  hieu:{baggy:'#2e3138',cargo:true,chunky:'#5aa6c2',socks:'#ffffff',chain:'#d9dde6',bag:'#1c1c22',bagStrap:'#2a2a30',ring:true},
  boss:{chunky:null,pearls:true,handbag:'#2a1530',shades:'head',earrings:'#ffd23f'},
  marketer:{baggy:null,bucket:'#f3efe4',shades:'eyes',tote:'#ffd23f',earrings:'#ffd23f',chunky:'#ff8ac6',socks:'#ffffff'},
  dev:{beanie:'#2b2b30',baggy:'#3a3f52',cargo:true,chunky:'#ff3d6e',backpack:'#2a2f66',socks:'#e8e8e8'},
};
const CROWD=[{beanie:'#e8604c',chunky:'#ffd23f'},{bucket:'#3a5a9a',shades:'eyes',chain:'#ffd23f'},{baggy:'#2b2b30',cargo:true,chunky:'#3de0ff',socks:'#fff'},
  {backpack:'#3fbf8f',chunky:'#ff8ac6'},{shades:'head',chain:'#d9dde6',tote:'#c48bff'},{beanie:'#3fbf8f',baggy:'#4a3b2e',chunky:'#f1efe8',socks:'#fff'},{earrings:'#ffd23f',handbag:'#e8604c'}];
const HEADWEAR=['beanie','tophat','crown','afro','ears','horns','halo','bow','headband','hat'];
const _look=E.look.bind(E);E.look=function(kind,m={}){const lk=_look(kind,m);if(!lk||lk.robot||lk.float||lk.robe)return lk;
  let st=Object.assign({},STY[kind]||CROWD[(m.hair||0)%CROWD.length]);
  // a teammate who already has a designed look only gets the lower-body pieces, so nothing doubles up
  if(m&&m.style)st={baggy:st.baggy,cargo:st.cargo,chunky:st.chunky,socks:st.socks};
  // one item per slot: no hat on a hat, no second pair of shades, chain or backpack
  if(HEADWEAR.some(k=>lk[k])){delete st.beanie;delete st.bucket;}
  if(st.beanie||st.bucket){delete lk.shadesUp;if(st.shades==='head')st.shades='eyes';}
  if(lk.shades||lk.shadesUp||lk.glasses||lk.mask)delete st.shades;
  if(lk.chain)delete st.chain;if(lk.backpack)delete st.backpack;
  lk.sty=st;return lk;};
const _mk=E.makeChar.bind(E);
E.makeChar=function(kind,lk){const g=_mk(kind,lk);const s=lk&&lk.sty;if(!s)return g;const P=g.userData.P||{};const HR=0.31,HH=0.56,head=P.head;
  // wide-leg / cargo pants over the existing legs, chunky soles and socks
  for(const leg of [P.legL,P.legR]){if(!leg||lk.skirt)continue;const sx=leg===P.legL?-1:1;
    if(s.baggy){const fl=box(0.32,0.3,0.32,s.baggy);fl.position.y=-0.4;leg.add(fl);const up=box(0.3,0.28,0.3,s.baggy);up.position.y=-0.16;leg.add(up);
      if(s.cargo){const pk=box(0.05,0.13,0.15,lit(s.baggy,-0.15));pk.position.set(sx*0.165,-0.27,0.02);leg.add(pk);const fp=box(0.06,0.02,0.16,lit(s.baggy,0.15));fp.position.set(sx*0.17,-0.2,0.02);leg.add(fp);}}
    if(s.socks&&!s.baggy){const so=box(0.285,0.06,0.285,s.socks);so.position.y=-0.52;leg.add(so);}
    if(s.chunky){const so=box(0.33,0.075,0.43,'#fbfbfb');so.position.set(0,-0.685,0.05);leg.add(so);const st=box(0.335,0.035,0.2,s.chunky);st.position.set(0,-0.6,0.02);leg.add(st);
      const toe=box(0.3,0.05,0.08,s.chunky);toe.position.set(0,-0.57,0.19);leg.add(toe);}}
  // jewellery and bags on the body
  if(s.chain){const c=new T.Mesh(new T.TorusGeometry(0.14,0.014,6,24,Math.PI),M(s.chain,{metalness:0.8,roughness:0.25}));c.rotation.z=Math.PI;c.scale.y=1.25;c.position.set(0,1.25,0.165);g.add(c);
    const pd=box(0.05,0.06,0.02,M(s.chain,{metalness:0.8,roughness:0.25}));pd.position.set(0,1.05,0.17);g.add(pd);}
  if(s.pearls){for(let i=0;i<9;i++){const a=Math.PI*(0.15+0.7*i/8);const b=new T.Mesh(new T.SphereGeometry(0.022,8,6),M('#fbf6ea',{roughness:0.3}));b.position.set(Math.cos(a)*0.13,1.25-Math.sin(a)*0.12,0.16);g.add(b);}}
  if(s.bag){const st=box(0.035,0.82,0.02,s.bagStrap||s.bag);st.rotation.z=0.72;st.position.set(0.0,0.98,0.168);g.add(st);
    const bg=box(0.22,0.15,0.08,s.bag);bg.position.set(-0.2,0.72,0.16);g.add(bg);const zp=box(0.18,0.015,0.01,'#d9dde6');zp.position.set(-0.2,0.77,0.205);g.add(zp);}
  if(s.backpack){const bp=box(0.44,0.48,0.17,s.backpack);bp.position.set(0,0.98,-0.24);g.add(bp);const fp=box(0.3,0.18,0.05,lit(s.backpack,0.15));fp.position.set(0,0.86,-0.34);g.add(fp);
    for(const x of [-0.15,0.15]){const sp=box(0.06,0.5,0.02,lit(s.backpack,-0.2));sp.position.set(x,1.0,0.162);g.add(sp);}}
  if(s.tote&&P.armL){const t=box(0.26,0.26,0.06,s.tote);t.position.set(0,-0.58,0.12);P.armL.add(t);const h=new T.Mesh(new T.TorusGeometry(0.08,0.012,6,16,Math.PI),M(s.tote));h.position.set(0,-0.45,0.12);P.armL.add(h);}
  if(s.handbag&&P.armL){const t=box(0.22,0.16,0.09,s.handbag,{roughness:0.35});t.position.set(0,-0.62,0.12);P.armL.add(t);const h=new T.Mesh(new T.TorusGeometry(0.06,0.012,6,16,Math.PI),M('#ffd23f',{metalness:0.6}));h.position.set(0,-0.53,0.12);P.armL.add(h);}
  if(s.ring&&P.armR){const r=new T.Mesh(new T.TorusGeometry(0.045,0.012,6,14),M('#d9dde6',{metalness:0.8,roughness:0.25}));r.rotation.y=Math.PI/2;r.position.set(0,-0.47,0);P.armR.add(r);}
  // headwear and eyewear
  if(head){
    if(s.beanie||s.bucket){const hc=lk.hc&&new T.Color(lk.hc).getHex();head.children.forEach(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===hc&&o.position.y>0.15&&o.geometry.type!=='SphereGeometry'||(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===hc&&o.position.y>0.3))o.visible=false;});}
    if(s.beanie){const b=new T.Mesh(new T.SphereGeometry(HR+0.07,24,12,0,Math.PI*2,0,Math.PI*0.5),M(s.beanie,{roughness:0.9}));b.scale.y=0.78;b.position.y=HH/2-0.1;head.add(b);
      const fold=new T.Mesh(new T.CylinderGeometry(HR+0.08,HR+0.08,0.12,24),M(lit(s.beanie,-0.12),{roughness:0.9}));fold.position.y=HH/2-0.14;head.add(fold);}
    if(s.bucket){const top=new T.Mesh(new T.CylinderGeometry(HR-0.02,HR+0.05,0.2,24),M(s.bucket,{roughness:0.85}));top.position.y=HH/2+0.02;head.add(top);
      const brim=new T.Mesh(new T.CylinderGeometry(HR+0.07,HR+0.17,0.07,24),M(s.bucket,{roughness:0.85}));brim.position.y=HH/2-0.1;head.add(brim);}
    if(s.shades){const y=s.shades==='head'?HH/2-0.02:0.05,z=s.shades==='head'?0.14:HR+0.012;const fr=M('#15112b',{roughness:0.3});
      for(const x of [-0.12,0.12]){const l=box(0.17,0.1,0.02,fr);l.position.set(x,y,z);head.add(l);}const br=box(0.08,0.025,0.02,fr);br.position.set(0,y+0.02,z);head.add(br);
      if(s.shades==='head'){head.children.slice(-3).forEach(o=>{o.rotation.x=-0.5;});}}
    if(s.earrings){for(const x of [-1,1]){const e=new T.Mesh(new T.TorusGeometry(0.035,0.009,6,14),M(s.earrings,{metalness:0.8,roughness:0.25}));e.position.set(x*(HR+0.005),-0.12,0.02);e.rotation.y=Math.PI/2;head.add(e);}}}
  return g;};
})();
