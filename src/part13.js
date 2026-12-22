// ===== Update 13: Roblox-style polish + realism fixes =====
(function(){const E=E3D;
// foot snag on the stall wall: trailing leg catches, body lurches, arms grab for balance
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(opt.snag>0&&P.legR){const k=opt.snag,j=Math.sin(state.t*34)*0.18*k;
    P.legR.rotation.set(1.1+0.55*k+j,0,-0.2);P.legL.rotation.set(-1.3+0.25*k,0,0.2);
    P.armL.rotation.set(-1.6*k-0.3,0,0.9+0.5*k);P.armR.rotation.set(-0.3,0,-0.9-0.6*k);
    o.rotation.z=(opt.dir||1)*0.16*k;o.position.y+=-0.06*k;}
  return o;};
})();
// seated scenes look natural: sit BEHIND the desk facing the camera (desk hides the legs, chair behind),
// with a real 3D laptop turned toward Hiếu; outdoors he sits on a park bench instead of an office chair
(function(){const E=E3D;
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){
  let o2=opt;if(opt.sit&&opt.desk&&E.lastZ!=null)o2=Object.assign({},opt,{atZ:E.lastZ-0.78});
  const o=_char.call(this,kind,x,y,s,mood,o2,m);const P=o.userData.P;
  if(P.chair){P.chair.visible=!!opt.sit&&(o2.atZ==null||!!opt.desk)&&!!P.legL;P.chair.scale.set(opt.bench?2.6:1,1,1);
    if(!P.benchMat){P.benchMat=E.mat('#a8743f');P.chairMat=P.chair.children[0].material;}
    P.chair.children.forEach((c,i)=>{if(i<2)c.material=opt.bench?P.benchMat:P.chairMat;});}
  if(opt.desk&&E.lastDesk){const d=E.lastDesk,ht=o.scale.y*1.02;d.userData.top.position.y=ht;d.userData.legs.forEach(lg=>{lg.scale.y=ht;lg.position.y=ht/2;});E.lastDeskTop=ht;
    d.userData.top.scale.z=1.4;d.position.z=E.lastZ+0.1;if(P.legL){P.legL.rotation.x=-1.1;P.legR.rotation.x=-1.1;}
    if(P.armL&&opt.sit){const tb=(typeof state!=='undefined'?state.t:0)*9;P.armL.rotation.set(-1.15+Math.sin(tb)*0.05,0,0.1);P.armR.rotation.set(-1.15+Math.sin(tb+1.7)*0.05,0,-0.1);}
    if(!d.userData.panel){const pn=E.box(1,1,0.05,'#8a5a32');d.add(pn);d.userData.panel=pn;}const pn=d.userData.panel;pn.visible=true;pn.scale.set(d.userData.top.scale.x*0.94,ht*0.62,1);pn.position.set(0,ht*0.62,0.66);}
  if(opt.desk==='laptop'&&E.lastDeskTop!=null){const lp=E.take('lap3d',()=>{const g=new E.T.Group();const sil='#c9cde6';
      const base=E.box(0.62,0.04,0.42,sil);g.add(base);const lid=E.box(0.62,0.42,0.03,sil);lid.position.set(0,0.21,0.2);lid.rotation.x=0.18;g.add(lid);
      const scr=new E.T.Mesh(new E.T.PlaneGeometry(0.54,0.34),new E.T.MeshBasicMaterial({color:0x3de0ff,toneMapped:false}));scr.position.set(0,0.21,0.18);scr.rotation.set(0.18,Math.PI,0);g.add(scr);
      const logo=new E.T.Mesh(new E.T.CircleGeometry(0.05,20),new E.T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));logo.position.set(0,0.23,0.222);logo.rotation.x=0.18;g.add(logo);
      g.traverse(n=>{if(n.isMesh)n.castShadow=true;});return g;});
    lp.scale.setScalar(Math.max(0.8,Math.min(1.6,o.scale.y)));lp.position.set(o.position.x,E.lastDeskTop+0.04,E.lastZ+0.1);}
  return o;};
const _desk=E.deskAt;E.deskAt=function(x,y,w){_desk.call(this,x,y,w);const pd=this.pool.desk;E.lastDesk=pd?pd[(this.used.desk||1)-1]:null;if(E.lastDesk&&E.lastDesk.userData.panel)E.lastDesk.userData.panel.visible=false;
  // remember the desk top height for the laptop
  const a=this.scr(x,y),fl=this.scr(x,y+(H-y)*0.5);const p=this.onGround(a.x,fl.y);if(p){const l=this.onZ(a.x,a.y,p.z);E.lastDeskTop=Math.max(0.3,l.y);}};
})();
// crying scene: Hiếu sits on a real toilet inside a stall, not standing in an empty tiled room
(function(){const E=E3D;
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(opt.toilet){if(P.chair)P.chair.visible=false;const k=o.scale.y;if(P.legL){P.legL.rotation.x=-1.05;P.legR.rotation.x=-1.05;}
    const t=E.take('toilet13',()=>{const G=new E.T.Group();const bw=new E.T.Mesh(new E.T.CylinderGeometry(0.34,0.27,0.52,18),E.mat('#ffffff',{roughness:0.2}));bw.position.y=0.26;G.add(bw);
      const seat=new E.T.Mesh(new E.T.TorusGeometry(0.27,0.05,8,24),E.mat('#f1f4f8',{roughness:0.3}));seat.rotation.x=Math.PI/2;seat.position.y=0.54;G.add(seat);
      const tk=E.box(0.62,0.72,0.26,'#ffffff');tk.position.set(0,0.78,-0.36);G.add(tk);const btn=E.box(0.12,0.03,0.08,'#c9d3de');btn.position.set(0,1.15,-0.36);G.add(btn);
      G.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});return G;});
    t.scale.setScalar(k);t.position.set(o.position.x,0,o.position.z-0.12*k);o.position.y=Math.max(o.position.y,0.56*k-0.6*k+0.0);}
  return o;};
})();

// ---------- Update 14: Roblox-style motion polish (idle arm sway, walk bounce, landing squash) ----------
(function(){if(typeof E==='undefined'||!E.char)return;const _c=E.char;
  E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_c.call(this,kind,x,y,s,mood,opt,m);if(!o||!o.userData)return o;const P=o.userData.P;if(!P)return o;
    const t=state.t,ph=(x*0.031)%6.28;
    if(opt.walk){o.position.y+=Math.abs(Math.sin(t*9+ph))*0.05*o.scale.y;if(P.torso)P.torso.rotation.y=Math.sin(t*9+ph)*0.06;}
    else if(!opt.sit&&!opt.pose&&!(opt.snag>0)&&!opt.toilet){
      // Roblox idle: arms breathe a little forward/back, never in sync
      for(const [n,d] of [['armL',1],['armR',-1]]){const a=P[n];if(a&&Math.abs(a.rotation.z)<0.5&&Math.abs(a.rotation.x)<0.5)a.rotation.x+=Math.sin(t*1.7+ph+d)*0.05;}}
    return o;};
})();
