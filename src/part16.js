// Update 16: props rebuilt after Roblox Creator Store references (office chair, desk with drawers,
// laptop with keyboard, office set dressing, crystal ball stand). Our own blocky models, not imported assets.
(function(){const E=E3D;if(!E)return;
const _mk=E.makeChar;E.makeChar=function(kind,lk){const g=_mk.apply(this,arguments);const P=g.userData&&g.userData.P;
  if(P&&P.chair&&!P.chair.userData.off){const T=E.T,ch=P.chair,blk=E.mat('#2b2e3a',{roughness:0.55}),met=E.mat('#9aa0b4',{roughness:0.3,metalness:0.6});
    ch.children[0].material=blk;ch.children[1].material=blk;ch.children[1].scale.y=1.25;ch.children[1].position.y=1.02;
    const off=new T.Group();const lift=new T.Mesh(new T.CylinderGeometry(0.045,0.045,0.42,10),met);lift.position.set(0,0.36,0.1);off.add(lift);
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const sp=E.box(0.06,0.05,0.34,'#2b2e3a');sp.position.set(Math.sin(a)*0.17,0.1,0.1+Math.cos(a)*0.17);sp.rotation.y=a;off.add(sp);
      const cs=new T.Mesh(new T.SphereGeometry(0.045,8,6),blk);cs.position.set(Math.sin(a)*0.33,0.045,0.1+Math.cos(a)*0.33);off.add(cs);}
    for(const sx of[-1,1]){const ar=E.box(0.06,0.05,0.4,'#2b2e3a');ar.position.set(sx*0.34,0.84,0.12);off.add(ar);const po=E.box(0.04,0.22,0.04,'#9aa0b4');po.position.set(sx*0.34,0.72,0.12);off.add(po);}
    off.traverse(n=>{if(n.isMesh)n.castShadow=true;});ch.add(off);ch.userData.off=off;}
  return g;};
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.apply(this,arguments);const P=o.userData.P;
  if(P&&P.chair&&P.chair.userData.off){const bench=!!opt.bench;P.chair.userData.off.visible=!bench;P.chair.children.forEach((c,i)=>{if(i>=2&&i<6)c.visible=bench;});
    P.chair.children[1].scale.y=bench?1:1.25;P.chair.children[1].position.y=bench?0.95:1.02;}
  if(P&&P.armL&&opt.sit&&opt.desk==='laptop'&&E.lastDeskTop!=null){const T=E.T;
    // straight Roblox arms have no elbow: angle them so the hands rest ON the keyboard, then slide the laptop under the hands
    if(P.armLen==null){o.updateMatrixWorld(true);const inv=new T.Matrix4().copy(P.armL.matrixWorld).invert(),bb=new T.Box3(),m4=new T.Matrix4();let mn=0;
      P.armL.traverse(n=>{if(n.isMesh&&n.geometry){n.geometry.computeBoundingBox();bb.copy(n.geometry.boundingBox).applyMatrix4(m4.multiplyMatrices(inv,n.matrixWorld));mn=Math.min(mn,bb.min.y);}});P.armLen=-mn||0.6;}
    P.armL.rotation.set(0,0,0);P.armR.rotation.set(0,0,0);o.updateMatrixWorld(true);
    const sh=P.armL.getWorldPosition(new T.Vector3()),L=P.armLen*o.scale.y,top=E.lastDeskTop+0.05*o.scale.y;
    const th=Math.acos(Math.max(0.05,Math.min(0.95,(sh.y-top)/L)));const tb=(typeof state!=='undefined'?state.t:0)*9;
    P.armL.rotation.set(-th+Math.sin(tb)*0.04,0,0.16);P.armR.rotation.set(-th+Math.sin(tb+1.7)*0.04,0,-0.16);
    const lps=E.pool.lap3d||[],lp=lps[(E.used.lap3d||1)-1];if(lp){const hz=sh.z+Math.sin(th)*L*0.97;lp.position.z=hz-0.02;}}
  return o;};
// desk: drawer pedestal + darker edge; laptop: keyboard deck, trackpad, bezel
let kbTex=null;const kb=()=>kbTex||(kbTex=E.tex(256,170,(w,h)=>{ctx.fillStyle='#2b2e3a';ctx.fillRect(0,0,w,h);ctx.fillStyle='#4a4f66';
  for(let r=0;r<5;r++)for(let c=0;c<13;c++)ctx.fillRect(8+c*18.8,8+r*20,15,16);ctx.fillRect(60,108,136,16);ctx.fillStyle='#8a90a8';ctx.fillRect(88,132,80,32);}));
function dress(){const D=E.pool.desk||[];for(const d of D){if(!d.visible)continue;const u=d.userData;
    if(!u.ped){const T=E.T,G=new T.Group();const body=E.box(1,1,1,'#8a5a32');G.add(body);u.fr=[];
      for(let k=0;k<3;k++){const f=E.box(0.86,0.28,0.04,'#b07a44');f.position.set(0,0.33-k*0.32,0.51);G.add(f);const hd=E.box(0.3,0.04,0.04,'#e8e2d4');hd.position.set(0,0.33-k*0.32,0.55);G.add(hd);}
      G.traverse(n=>{if(n.isMesh)n.castShadow=true;});d.add(G);u.ped=G;
      const eg=E.box(1,0.03,1,'#6a4424');d.add(eg);u.edge=eg;}
    const ww=u.top.scale.x,hh=u.top.position.y,dz=u.top.scale.z;const pw=Math.min(0.5,ww*0.22);
    u.ped.scale.set(pw,Math.max(0.2,hh-0.06),Math.min(0.9,dz*0.8));u.ped.position.set(ww*0.5-pw*0.5-0.04,(hh-0.06)/2,0);u.ped.visible=ww>1.1&&!(u.panel&&u.panel.visible);
    u.edge.scale.set(ww*1.002,1,dz*1.002);u.edge.position.y=hh-0.045;}
  for(const lp of E.pool.lap3d||[]){if(lp.userData.kb)continue;const T=E.T;
    const k=new T.Mesh(new T.PlaneGeometry(0.56,0.36),new T.MeshStandardMaterial({map:kb(),roughness:0.7}));k.rotation.x=-Math.PI/2;k.position.set(0,0.022,0);lp.add(k);
    const bz=new T.Mesh(new T.PlaneGeometry(0.6,0.4),new T.MeshStandardMaterial({color:0x1d2030}));bz.position.set(0,0.21,0.181);bz.rotation.set(0.18,Math.PI,0);lp.add(bz);
    lp.children.forEach(c=>{if(c.geometry&&c.geometry.type==='PlaneGeometry'&&c!==bz&&c!==k)c.position.z=0.176;});lp.userData.kb=true;}}
const _fl=E.flush;E.flush=function(){if(this.ok&&this.on)dress();return _fl.apply(this,arguments);};
// office set dressing under the windows: plant, filing cabinet, water cooler, bookshelf
const _off=E.mk_office;E.mk_office=function(){const g=_off.call(this),T=this.T,z=-2.6;
  const plant=new T.Group();const pot=new T.Mesh(new T.CylinderGeometry(0.34,0.27,0.62,14),this.mat('#f4f4f6'));pot.position.y=0.31;plant.add(pot);
  const soil=new T.Mesh(new T.CylinderGeometry(0.31,0.31,0.04,14),this.mat('#4a2f1c'));soil.position.y=0.6;plant.add(soil);
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2,lf=this.box(0.16,0.95,0.05,k%2?'#2f8f4a':'#3fae5c');lf.position.set(Math.cos(a)*0.16,1.05,Math.sin(a)*0.16);lf.rotation.set(Math.sin(a)*0.45,a,-Math.cos(a)*0.45);plant.add(lf);}
  plant.position.set(-10.6,0,z+0.2);g.add(plant);
  const cab=new T.Group();const cb=this.box(0.9,1.5,0.8,'#7d8396');cb.position.y=0.75;cab.add(cb);for(let k=0;k<3;k++){const dr=this.box(0.78,0.4,0.04,'#9aa0b4');dr.position.set(0,1.25-k*0.47,0.42);cab.add(dr);const hd=this.box(0.24,0.05,0.05,'#d8dce6');hd.position.set(0,1.32-k*0.47,0.46);cab.add(hd);}
  cab.position.set(-5.0,0,z+0.1);g.add(cab);
  const wc=new T.Group();const bd=this.box(0.6,1.15,0.55,'#e8ecf2');bd.position.y=0.575;wc.add(bd);const tap=this.box(0.36,0.2,0.08,'#3a3f55');tap.position.set(0,0.95,0.3);wc.add(tap);
  for(const [x,c] of [[-0.09,'#e84c4c'],[0.09,'#3d8bff']]){const t=this.box(0.06,0.08,0.06,c);t.position.set(x,0.88,0.36);wc.add(t);}
  const bt=new T.Mesh(new T.CylinderGeometry(0.24,0.24,0.6,16),new T.MeshStandardMaterial({color:0x6fc8ff,transparent:true,opacity:0.7,roughness:0.1}));bt.position.y=1.45;wc.add(bt);
  wc.position.set(5.0,0,z+0.1);g.add(wc);
  const sh=new T.Group();const fr=this.box(1.8,2.2,0.5,'#7a4a2a');fr.position.y=1.1;sh.add(fr);const back=this.box(1.62,2.02,0.04,'#5a3418');back.position.set(0,1.1,0.2);sh.add(back);
  const bc=['#e84c4c','#3d8bff','#ffd23f','#3fae5c','#a46bff','#ff8a3d'];for(let r=0;r<3;r++){const pl=this.box(1.62,0.05,0.44,'#8a5a32');pl.position.set(0,0.2+r*0.66,0.02);sh.add(pl);
    let x=-0.74;while(x<0.68){const bw=0.08+((x*97+r*13)%1+1)%1*0.06,bh=0.38+((x*53+r)%1+1)%1*0.16;const bk=this.box(bw,bh,0.3,bc[Math.floor(((x+1)*7+r*3))%bc.length]);bk.position.set(x+bw/2,0.23+r*0.66+bh/2,0.05);sh.add(bk);x+=bw+0.015;}}
  sh.position.set(10.4,0,z+0.15);g.add(sh);
  [plant,cab,wc,sh].forEach(o=>o.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}}));return g;};
})();
