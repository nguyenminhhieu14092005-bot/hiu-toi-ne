// ==================== 3D ENGINE (Update 10) ====================
// A three.js world rendered on canvas#g, which sits behind the 2D canvas#c.
// Scenes listed in E3D.WL get a 3D backdrop and 3D blocky characters. Their 2D drawing calls
// (drawTown, drawHieu, drawMate, orb, desk, screenMonitor...) are routed here and placed by
// projecting the 2D screen position into the 3D world, so the old layouts and timings still hold.
// The 2D canvas stays on top for UI, captions, bubbles and effects.
const E3D={ok:false,on:false,WL:new Set(['title','map','intro','story','mg1','mg3','mg2','mg4','cut','result','finale','credits']),SENV:{mg1:'class',mg3:'study',mg2:'wc',mg4:'office'},hold:false,texCache:{},
  pool:{},used:{},lastZ:0,envName:null,mats:{},faces:{},T:null,
  init(){if(this.T!==null)return this.ok;this.T=window.THREE||false;if(!this.T)return false;const T=this.T;
    try{this.cv=document.getElementById('g');this.cv.width=W;this.cv.height=H;
      this.r=new T.WebGLRenderer({canvas:this.cv,antialias:true,preserveDrawingBuffer:true});this.r.setPixelRatio(1);this.r.setSize(W,H,false);
      this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;this.r.outputColorSpace=T.SRGBColorSpace;this.r.toneMapping=T.ACESFilmicToneMapping;this.r.toneMappingExposure=1.05;
    }catch(e){this.ok=false;return false;}
    this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(38,W/H,0.1,400);this.base={pos:new T.Vector3(0,2.3,16),look:new T.Vector3(0,2.75,0)};
    this.hemi=new T.HemisphereLight(0xcfe8ff,0x7a9a5a,1.15);this.scene.add(this.hemi);
    this.sun=new T.DirectionalLight(0xfff2d6,2.4);this.sun.position.set(-8,18,10);this.sun.castShadow=true;const sc=this.sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=16;sc.bottom=-12;sc.far=60;this.sun.shadow.mapSize.set(1024,1024);this.sun.shadow.bias=-0.0006;this.scene.add(this.sun);this.scene.add(this.sun.target);
    this.ray=new T.Raycaster();this.groundPlane=new T.Plane(new T.Vector3(0,1,0),0);
    this.envs={};this.ok=true;return true;},
  senv(){if(state.scene==='cut'){return ['town','office','town','office','town'][scenes.cut.fi]||'town';}return this.SENV[state.scene]||'town';},
  want(){return !this.hold&&this.init()&&this.WL.has(state.scene);},
  mat(col,o={}){const k=col+JSON.stringify(o);if(this.mats[k])return this.mats[k];const m=new this.T.MeshStandardMaterial(Object.assign({color:new this.T.Color(col),roughness:0.55,metalness:0.02},o));return this.mats[k]=m;},
  box(w,h,d,col,o){const m=new this.T.Mesh(new this.T.BoxGeometry(w,h,d),typeof col==='string'?this.mat(col,o):col);m.castShadow=true;m.receiveShadow=true;return m;},
  tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const sv=ctx;ctx=c.getContext('2d');try{fn(w,h);}finally{ctx=sv;}const t=new this.T.CanvasTexture(c);t.colorSpace=this.T.SRGBColorSpace;t.anisotropy=4;t._c=c;return t;},
  // ---------- frame ----------
  begin(){this.on=false;this.envName=null;for(const k in this.pool)for(const o of this.pool[k])o.visible=false;this.used={};this.lastZ=0;},
  take(key,make){const a=this.pool[key]||(this.pool[key]=[]);const i=this.used[key]||0;this.used[key]=i+1;if(!a[i]){const o=make();this.scene.add(o);a[i]=o;}a[i].visible=true;return a[i];},
  flush(){if(!this.ok)return;this.cv.style.visibility=this.on?'visible':'hidden';if(!this.on)return;
    for(const k in this.envs)this.envs[k].visible=k===this.envName;this.r.render(this.scene,this.cam);},
  // camera follows the current 2D transform (pan/zoom/shake) by cropping the 3D view
  frameCam(o={}){const m=ctx.getTransform();const sc=Math.hypot(m.a,m.b)||1;const c=this.cam;
    c.position.copy(o.pos||this.base.pos);c.lookAt(o.look||this.base.look);c.fov=o.fov||38;
    if(Math.abs(sc-1)<1e-4&&Math.abs(m.e)<0.01&&Math.abs(m.f)<0.01)c.clearViewOffset();else c.setViewOffset(W,H,-m.e/sc,-m.f/sc,W/sc,H/sc);
    c.updateProjectionMatrix();c.updateMatrixWorld();},
  scr(x,y){const m=ctx.getTransform();return{x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,s:Math.hypot(m.a,m.b)};},
  rayAt(sx,sy){this.ray.setFromCamera(new this.T.Vector2(sx/W*2-1,-(sy/H)*2+1),this.cam);return this.ray.ray;},
  onGround(sx,sy){const p=new this.T.Vector3();const r=this.rayAt(sx,sy);if(r.intersectPlane(this.groundPlane,p)&&p.z<this.cam.position.z-1.2)return p;return null;},
  onZ(sx,sy,z){const p=new this.T.Vector3();this.rayAt(sx,sy).intersectPlane(new this.T.Plane(new this.T.Vector3(0,0,1),-z),p);return p;},
  pxH(pos,h){const a=pos.clone().project(this.cam),b=pos.clone().add(new this.T.Vector3(0,h,0)).project(this.cam);return Math.abs(a.y-b.y)*H/2;},
  // ---------- environments ----------
  env(name,opt={}){this.on=true;this.envName=name;if(!this.envs[name]){this.envs[name]=this['mk_'+name]();this.scene.add(this.envs[name]);}
    const storm=!!opt.storm;this.scene.background=storm?this.stormBg():this.skyBg();this.scene.fog=new this.T.Fog(storm?0x1a1638:0xcfe9ff,30,110);
    this.hemi.intensity=storm?0.35:1.15;this.sun.intensity=storm?0.5:2.4;this.r.toneMappingExposure=storm?0.9:1.05;
    const e=this.envs[name];if(e.userData.tick)e.userData.tick(state.t,opt);this.frameCam(opt.cam||e.userData.cam||{});},
  skyBg(){return this._sky||(this._sky=this.tex(8,256,(w,h)=>{const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a86ff');g.addColorStop(0.55,'#79c2ff');g.addColorStop(1,'#d9f1ff');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}));},
  stormBg(){return this._storm||(this._storm=this.tex(8,256,(w,h)=>{const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#07061a');g.addColorStop(1,'#2e2558');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}));},
  facade(col){const k='f'+col;if(this.mats[k])return this.mats[k];const t=this.tex(128,256,(w,h)=>{ctx.fillStyle=col;ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(0,0,18,h);
      for(let y=18;y<h-60;y+=40)for(let x=14;x<w-20;x+=36){ctx.fillStyle='#fff';ctx.fillRect(x-3,y-3,26,32);const g=ctx.createLinearGradient(x,y,x+20,y+26);g.addColorStop(0,'#c8ecff');g.addColorStop(1,'#4f9ce0');ctx.fillStyle=g;ctx.fillRect(x,y,20,26);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillRect(x+3,y+3,5,12);}
      ctx.fillStyle='#7a4a2a';ctx.fillRect(w/2-14,h-52,28,52);ctx.fillStyle='rgba(0,0,0,0.15)';ctx.fillRect(0,h-6,w,6);});
    t.wrapS=this.T.RepeatWrapping;return this.mats[k]=new this.T.MeshStandardMaterial({map:t,roughness:0.75});},
  cloudMesh(){const g=new this.T.Group();const m=this.mat('#ffffff',{roughness:0.9,emissive:new this.T.Color('#e8f4ff'),emissiveIntensity:0.35});
    [[0,0,0,1.6],[1.5,0.3,0,1.3],[-1.5,0.2,0,1.2],[0.6,0.9,0.2,1.2],[-0.7,0.8,-0.2,1.0]].forEach(([x,y,z,r])=>{const s=new this.T.Mesh(new this.T.SphereGeometry(r,16,12),m);s.position.set(x,y,z);g.add(s);});return g;},
  mk_town(){const T=this.T,g=new T.Group();
    const grass=new T.Mesh(new T.PlaneGeometry(300,200),this.studs('#6fc458',500,333));grass.rotation.x=-Math.PI/2;grass.receiveShadow=true;g.add(grass);
    const road=new T.Mesh(new T.PlaneGeometry(300,7),this.mat('#5d6372',{roughness:0.95}));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,4.4);road.receiveShadow=true;g.add(road);
    for(let x=-60;x<60;x+=4){const d=new T.Mesh(new T.PlaneGeometry(1.8,0.16),this.mat('#ffffff'));d.rotation.x=-Math.PI/2;d.position.set(x,0.02,4.4);g.add(d);}
    const walk=this.box(300,0.14,5.2,'#dfe2e8');walk.material=this.studs('#d9dde6',600,10);walk.position.set(0,0.07,-1.6);g.add(walk);const curb=this.box(300,0.18,0.25,'#a9afb8');curb.position.set(0,0.09,1.0);g.add(curb);
    const walk2=this.box(300,0.14,2.2,'#dfe2e8');walk2.material=this.studs('#d9dde6',600,4);walk2.position.set(0,0.07,9.0);g.add(walk2);
    const r=mulberry32(42);let x=-34;while(x<34){const w=2.6+r()*2.6,h=3.2+r()*4.2,d=3+r()*2;const col=TOWN_COLS[Math.floor(r()*TOWN_COLS.length)];
      const fm=this.facade(col).clone();fm.map=fm.map.clone();fm.map.repeat.set(Math.max(1,Math.round(w/1.6)),1);fm.map.needsUpdate=true;
      const side=this.mat(lit(col,-0.12),{roughness:0.8});const b=new T.Mesh(new T.BoxGeometry(w-0.15,h,d),[side,side,this.mat(lit(col,-0.25)),side,fm,side]);b.position.set(x+w/2,h/2,-4.2-d/2);b.castShadow=b.receiveShadow=true;g.add(b);
      const roof=this.box(w+0.1,0.28,d+0.2,lit(col,-0.4));roof.position.set(x+w/2,h+0.14,-4.2-d/2);g.add(roof);
      if(r()<0.5){const aw=new T.Mesh(new T.BoxGeometry(w-0.5,0.12,1.0),new T.MeshStandardMaterial({map:this.stripe(r()<0.5?'#e8604c':'#2f8cff'),roughness:0.7}));aw.position.set(x+w/2,1.75,-3.75);aw.rotation.x=0.35;aw.castShadow=true;g.add(aw);}
      x+=w;}
    // back row, softer
    x=-60;while(x<60){const w=4+r()*5,h=8+r()*10;const b=this.box(w-0.3,h,4,lit(TOWN_COLS[Math.floor(r()*TOWN_COLS.length)],0.25));b.position.set(x+w/2,h/2,-20);b.castShadow=false;g.add(b);x+=w;}
    // trees + lamps on the sidewalk
    for(let tx=-30;tx<32;tx+=5.5+r()*2){const t=new T.Group();const tr=this.box(0.28,1.3,0.28,'#8a5a32');tr.position.y=0.65;t.add(tr);const c1=this.box(1.5,1.1,1.5,'#4cbf5a');c1.position.y=1.75;t.add(c1);const c2=this.box(1.0,0.7,1.0,'#62d46e');c2.position.y=2.55;t.add(c2);t.position.set(tx,0.14,-3.0);g.add(t);}
    for(let lx=-27;lx<30;lx+=9){const l=new T.Group();const p=this.box(0.12,3.2,0.12,'#4a5060');p.position.y=1.6;l.add(p);const a=this.box(0.7,0.1,0.1,'#4a5060');a.position.set(0.3,3.15,0);l.add(a);const h=this.box(0.3,0.16,0.3,'#f4f6fa');h.position.set(0.6,3.05,0);l.add(h);l.position.set(lx,0.14,0.6);g.add(l);}
    // hills + clouds + sun
    for(let i=0;i<6;i++){const h=new T.Mesh(new T.SphereGeometry(18+i*3,24,12),this.mat('#8fd17a',{roughness:1}));h.position.set(-70+i*28,-8,-60);g.add(h);}
    const clouds=[];for(let i=0;i<9;i++){const c=this.cloudMesh();c.position.set(-60+i*15,14+r()*10,-40-r()*20);c.scale.setScalar(1.2+r()*1.5);g.add(c);clouds.push(c);}
    const sun=new T.Mesh(new T.SphereGeometry(4,24,16),new T.MeshBasicMaterial({color:0xfff6c2,fog:false}));sun.position.set(45,40,-120);g.add(sun);
    g.userData.tick=(t)=>{clouds.forEach((c,i)=>{c.position.x=((-60+i*15+t*(0.6+i*0.1))%140+140)%140-70;});};
    return g;},
  studs(col,rx,ry){const k='st'+col+rx+'x'+ry;if(this.mats[k])return this.mats[k];const t=this.tex(64,64,(w,h)=>{ctx.fillStyle=col;ctx.fillRect(0,0,w,h);
      ctx.fillStyle='rgba(0,0,0,0.07)';ctx.fillRect(0,h-2,w,2);ctx.fillRect(w-2,0,2,h);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(0,0,w,2);ctx.fillRect(0,0,2,h);
      ctx.fillStyle='rgba(0,0,0,0.16)';ctx.beginPath();ctx.arc(w/2+2.5,h/2+3.5,17,0,7);ctx.fill();
      const g=ctx.createRadialGradient(w/2-6,h/2-7,2,w/2,h/2,18);g.addColorStop(0,tint(col,0.32));g.addColorStop(0.6,tint(col,0.08));g.addColorStop(1,tint(col,-0.06));ctx.fillStyle=g;ctx.beginPath();ctx.arc(w/2,h/2,17,0,7);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,0.12)';ctx.lineWidth=1.5;ctx.stroke();});
    t.wrapS=t.wrapT=this.T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return this.mats[k]=new this.T.MeshStandardMaterial({map:t,roughness:0.6,metalness:0.02});},
  stripe(col){return this.tex(64,16,(w,h)=>{for(let i=0;i<w;i+=8){ctx.fillStyle=(i/8)%2?'#ffffff':col;ctx.fillRect(i,0,8,h);}});},
  room(wall,floor,win){const T=this.T,g=new T.Group();
    const fl=new T.Mesh(new T.PlaneGeometry(40,30),new T.MeshStandardMaterial({map:this.wood(floor),roughness:0.8}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
    const back=this.box(40,12,0.3,wall);back.position.set(0,6,-3.2);back.castShadow=false;g.add(back);
    [-12,12].forEach(x=>{const s=this.box(0.3,12,20,lit(wall,-0.08));s.position.set(x,6,6);s.castShadow=false;g.add(s);});
    const view=this.tex(512,256,(w,h)=>{ctx.save();ctx.scale(w/W,h/360);brightSky(0,360);ctx.drawImage(townLayer(600),0,-260);ctx.restore();});
    win.forEach(([x,y,w,h])=>{const fr=this.box(w+0.3,h+0.3,0.2,'#ffffff');fr.position.set(x,y,-3.0);g.add(fr);const gl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:view,fog:false}));gl.position.set(x,y,-2.88);g.add(gl);
      const m1=this.box(0.08,h,0.06,'#ffffff');m1.position.set(x,y,-2.84);g.add(m1);const m2=this.box(w,0.08,0.06,'#ffffff');m2.position.set(x,y-h*0.08,-2.84);g.add(m2);});
    g.userData.cam={pos:new T.Vector3(0,2.6,11),look:new T.Vector3(0,2.0,0)};return g;},
  wood(col){return this.tex(256,256,(w,h)=>{ctx.fillStyle=col;ctx.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){ctx.fillStyle='rgba(0,0,0,0.12)';ctx.fillRect(0,y,w,2);for(let x=((y/32)%2)*64;x<w;x+=128)ctx.fillRect(x,y,2,32);}});},
  mk_office(){return this.room('#f3ead8','#c98d55',[[-7.5,4.6,3.6,4.2],[-2.5,4.6,3.6,4.2],[2.5,4.6,3.6,4.2],[7.5,4.6,3.6,4.2]]);},
  mk_room(){return this.room('#bfe8e0','#c98d55',[[7,6.2,4,2]]);},
  mk_tent(){const T=this.T,g=new T.Group();const fl=new T.Mesh(new T.CircleGeometry(16,32),this.mat('#8a3a6a',{roughness:1}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
    const rug=new T.Mesh(new T.CircleGeometry(4,32),this.mat('#e8c36a'));rug.rotation.x=-Math.PI/2;rug.position.set(0,0.01,2);rug.receiveShadow=true;g.add(rug);
    const wallT=this.tex(512,64,(w,h)=>{for(let i=0;i<w;i+=32){ctx.fillStyle=(i/32)%2?'#ff5fa2':'#c94bd8';ctx.fillRect(i,0,32,h);}});wallT.wrapS=T.RepeatWrapping;wallT.repeat.set(3,1);
    const wall=new T.Mesh(new T.CylinderGeometry(14,14,14,48,1,true),new T.MeshStandardMaterial({map:wallT,side:T.BackSide,roughness:0.9}));wall.position.set(0,7,2);g.add(wall);
    const stars=[];for(let i=0;i<30;i++){const s=new T.Mesh(new T.OctahedronGeometry(0.12),new T.MeshBasicMaterial({color:0xffe27a}));s.position.set(Math.cos(i)*9,2+((i*37)%60)/10,2+Math.sin(i)*9-6);g.add(s);stars.push(s);}
    g.userData.tick=t=>stars.forEach((s,i)=>{s.rotation.y=t*2+i;s.scale.setScalar(0.8+0.4*Math.sin(t*3+i));});
    g.userData.cam={pos:new T.Vector3(0,2.6,11),look:new T.Vector3(0,2.0,0)};return g;},
  // ---------- props placed from 2D coordinates ----------
  // a box whose front face covers screen rect (x,y,w,h) and stands on the ground at its bottom edge
  standBox(key,x,y,w,h,col,depth=1,front){const a=this.scr(x,y+h),b=this.scr(x+w,y);const p=this.onGround((a.x+b.x)/2,a.y);if(!p)return null;
    const l=this.onZ(a.x,a.y,p.z),r=this.onZ(b.x,b.y,p.z);const ww=Math.abs(r.x-l.x),hh=Math.max(0.05,r.y-l.y);
    const o=this.take(key,()=>{const m=front?[this.mat(col),this.mat(col),this.mat(lit(col,0.1)),this.mat(col),new this.T.MeshStandardMaterial({map:front(),roughness:0.7}),this.mat(col)]:this.mat(col);const bx=new this.T.Mesh(new this.T.BoxGeometry(1,1,1),m);bx.castShadow=bx.receiveShadow=true;return bx;});
    o.scale.set(ww,hh,depth);o.position.set((l.x+r.x)/2,hh/2,p.z-depth/2);this.lastZ=p.z;return o;},
  deskAt(x,y,w){const a=this.scr(x,y),b=this.scr(x+w,y);const fl=this.scr(x,y+(H-y)*0.5);const p=this.onGround((a.x+b.x)/2,fl.y);if(!p)return;
    const l=this.onZ(a.x,a.y,p.z),r=this.onZ(b.x,b.y,p.z);const ww=Math.abs(r.x-l.x),hh=Math.max(0.3,l.y);
    const o=this.take('desk',()=>{const g=new this.T.Group();const top=this.box(1,0.08,1,'#b07a44');g.add(top);const legs=[];for(const sx of[-0.46,0.46])for(const sz of[-0.4,0.4]){const lg=this.box(0.05,1,0.05,'#5a3a1f');lg.position.set(sx,0,sz);g.add(lg);legs.push(lg);}g.userData={top,legs};return g;});
    o.position.set((l.x+r.x)/2,0,p.z-0.5);o.userData.top.scale.set(ww,1,1.2);o.userData.top.position.y=hh;o.userData.legs.forEach(lg=>{lg.scale.y=hh;lg.position.y=hh/2;lg.position.x=Math.sign(lg.position.x)*ww*0.46;});this.lastZ=p.z-0.5;},
  // a flat screen/board at depth z, covering screen rect, its texture drawn by fn in 2D screen coordinates
  board(key,x,y,w,h,z,fn,frameCol='#1b1f33'){const a=this.scr(x,y),b=this.scr(x+w,y+h);const l=this.onZ(a.x,a.y,z),r=this.onZ(b.x,b.y,z);
    const o=this.take(key,()=>{const g=new this.T.Group();const t=this.tex(Math.min(1024,Math.round(w*1.5)),Math.min(1024,Math.round(h*1.5)),()=>{});
      const fr=this.box(1,1,0.12,frameCol);g.add(fr);const sc=new this.T.Mesh(new this.T.PlaneGeometry(1,1),new this.T.MeshBasicMaterial({map:t}));sc.position.z=0.065;g.add(sc);g.userData={t,fr,sc};
      const st=this.box(0.1,0.6,0.1,'#2a2f45');st.position.set(0,-0.8,-0.05);g.add(st);g.userData.st=st;return g;});
    const ww=Math.abs(r.x-l.x),hh=Math.abs(l.y-r.y);o.position.set((l.x+r.x)/2,(l.y+r.y)/2,z);o.userData.fr.scale.set(ww,hh,1);o.userData.sc.scale.set(ww*0.94,hh*0.92,1);o.userData.st.position.y=-hh/2-0.3;
    const t=o.userData.t,c=t._c,sv=ctx;ctx=c.getContext('2d');ctx.save();ctx.clearRect(0,0,c.width,c.height);ctx.scale(c.width/w,c.height/h);ctx.translate(-x,-y);try{fn();}catch(e){}ctx.restore();ctx=sv;t.needsUpdate=true;return o;},

  // ---------- screen-aligned 3D cards / tiles ----------
  onView(sx,sy,d){const r=this.rayAt(sx,sy);const f=new this.T.Vector3();this.cam.getWorldDirection(f);const k=d/r.direction.dot(f);return r.origin.clone().add(r.direction.clone().multiplyScalar(k));},
  ctex(key,w,h,fn){let t=this.texCache[key];if(t)return t;t=this.tex(Math.round(w*2),Math.round(h*2),()=>{ctx.scale(2,2);fn();});return this.texCache[key]=t;},
  card(i,x,y,w,h,rotY,frontKey,frontFn,backKey,backFn,o={}){const d=o.d||9;const q=this.scr(x+w/2,y+h/2);const c=this.onView(q.x,q.y,d);const l=this.onView(q.x-w*q.s/2,q.y,d),r=this.onView(q.x+w*q.s/2,q.y,d);const ww=l.distanceTo(r);const hh=ww*h/w;
    const g=this.take('card'+i,()=>{const G=new this.T.Group();const mk=()=>new this.T.Mesh(new this.T.PlaneGeometry(1,1),new this.T.MeshStandardMaterial({roughness:0.45,transparent:true}));const b=mk(),f=mk();f.rotation.y=Math.PI;f.position.z=-0.012;b.position.z=0.012;
      const edge=new this.T.Mesh(new this.T.BoxGeometry(0.96,0.96,0.02),this.mat('#f4efe2'));G.add(edge,b,f);G.userData={b,f,edge};return G;});
    const U=g.userData;const tb=this.ctex(backKey,w,h,backFn),tf=this.ctex(frontKey,w,h,frontFn);if(U.b.material.map!==tb){U.b.material.map=tb;U.b.material.needsUpdate=true;}if(U.f.material.map!==tf){U.f.material.map=tf;U.f.material.needsUpdate=true;}
    U.edge.visible=!o.noEdge;U.b.material.transparent=U.f.material.transparent=true;g.position.copy(c);g.quaternion.copy(this.cam.quaternion);if(o.roll)g.rotateZ(o.roll);g.rotateY(rotY);if(o.tilt)g.rotateX(o.tilt);g.scale.set(ww,hh,1);if(o.lift){const f=new this.T.Vector3();this.cam.getWorldDirection(f);g.position.addScaledVector(f,-o.lift);}
    g.children.forEach(m=>m.castShadow=false);return g;},
  mk_class(){const T=this.T,g=this.room('#f6e7c8','#c98d55',[[-8.5,5.6,3,3.4],[8.5,5.6,3,3.4]]);
    const board=new T.Mesh(new T.BoxGeometry(9,3.4,0.12),new T.MeshStandardMaterial({map:this.tex(512,192,(w,h)=>{ctx.fillStyle='#1f5a43';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#8a5a32';ctx.lineWidth=14;ctx.strokeRect(0,0,w,h);txt('Văn học Việt Nam',w/2,62,34,'#ffffff','center',800);txt('Ca dao · Tục ngữ · Thơ',w/2,112,28,'#ffe27a','center',700);txt('"Lời nói chẳng mất tiền mua..."',w/2,160,22,'#d8f5e6','center',600);}),roughness:0.9}));
    board.position.set(0,5.2,-3.0);g.add(board);
    const r=mulberry32(8);const shirts=['#e85d75','#5b8cff','#ffb84d','#7ed957','#c48bff','#4dd4c6'];
    for(let row=0;row<3;row++)for(let c=-3;c<=3;c++){if(c===0)continue;const z=1.5+row*2.4,x=c*2.6;const dk=this.box(1.8,0.08,0.9,'#b07a44');dk.position.set(x,1.0,z-0.5);g.add(dk);const lg=this.box(1.7,1.0,0.06,'#8a5a32');lg.position.set(x,0.5,z-0.9);g.add(lg);
      const st=this.makeChar('mate',this.look('mate',{shirt:shirts[Math.floor(r()*6)],hair:Math.floor(r()*7),hc:['#2b1d14','#111','#6b3b1f'][Math.floor(r()*3)]}));st.position.set(x,-0.05,z+0.05);st.rotation.y=Math.PI;const P=st.userData.P;if(P.legL){P.legL.rotation.x=P.legR.rotation.x=1.5;}P.armL.rotation.x=P.armR.rotation.x=1.2;st.position.y=-0.3;g.add(st);}
    g.userData.cam={pos:new T.Vector3(0,3.6,14),look:new T.Vector3(0,3.2,0)};return g;},
  mk_study(){const T=this.T,g=this.room('#e9dcc4','#a8713e',[[0,6.0,5,2.6]]);
    const books=this.tex(256,256,(w,h)=>{ctx.fillStyle='#6b4223';ctx.fillRect(0,0,w,h);const r=mulberry32(4);for(let y=0;y<h;y+=64){ctx.fillStyle='#4a2c16';ctx.fillRect(0,y+58,w,6);let x=4;while(x<w-10){const bw=8+r()*14;ctx.fillStyle=['#e8604c','#2f8cff','#f2c14e','#7fc8a9','#b5a3e8','#ef8fb0'][Math.floor(r()*6)];ctx.fillRect(x,y+10+r()*12,bw,48);x+=bw+2;}}});
    [-8,8].forEach(x=>{const sh=new T.Mesh(new T.BoxGeometry(5,6,1),[this.mat('#6b4223'),this.mat('#6b4223'),this.mat('#6b4223'),this.mat('#6b4223'),new T.MeshStandardMaterial({map:books}),this.mat('#6b4223')]);sh.position.set(x,3,-2.5);sh.castShadow=sh.receiveShadow=true;g.add(sh);});
    const lamp=new T.PointLight(0xffd9a0,8,14);lamp.position.set(0,5,2);g.add(lamp);
    g.userData.cam={pos:new T.Vector3(0,3.4,13),look:new T.Vector3(0,3.0,0)};return g;},

  // a box whose front face covers screen rect (x,y,w,h) at depth z and extends backwards by depth
  slab(key,x,y,w,h,z,depth,col,o={}){const a=this.scr(x,y),b=this.scr(x+w,y+h);const l=this.onZ(a.x,a.y,z),r=this.onZ(b.x,b.y,z);
    const m=this.take(key,()=>{const bx=new this.T.Mesh(new this.T.BoxGeometry(1,1,1),o.mat||this.mat(col,o.opacity!=null?{transparent:true,opacity:o.opacity}:{}));bx.castShadow=!o.opacity;bx.receiveShadow=true;return bx;});
    const ww=Math.max(0.02,Math.abs(r.x-l.x)),hh=Math.max(0.02,Math.abs(l.y-r.y));m.scale.set(ww,hh,depth);m.position.set((l.x+r.x)/2,(l.y+r.y)/2,z-depth/2);m.rotation.set(0,0,0);return m;},
  door(key,x,y,w,h,z,open,col,opacity){const a=this.scr(x,y),b=this.scr(x+w,y+h);const l=this.onZ(a.x,a.y,z),r=this.onZ(b.x,b.y,z);
    const g=this.take(key,()=>{const G=new this.T.Group();const d=new this.T.Mesh(new this.T.BoxGeometry(1,1,0.06),new this.T.MeshStandardMaterial({color:0x6aa9c9,transparent:true,opacity:0.4,roughness:0.4}));d.position.x=0.5;G.add(d);
      const kn=new this.T.Mesh(new this.T.SphereGeometry(0.06,10,8),this.mat('#ffd23f'));kn.position.set(0.88,0,0.06);G.add(kn);G.userData={d,kn};return G;});
    const ww=Math.abs(r.x-l.x),hh=Math.abs(l.y-r.y);g.position.set(l.x,(l.y+r.y)/2,z+0.04);g.userData.d.scale.set(1,hh,1);g.scale.x=ww;g.rotation.y=-open*1.5;
    const m=g.userData.d.material;m.color.set(col);m.opacity=opacity;m.depthWrite=opacity>0.9;return g;},
  mk_wc(){const T=this.T,g=new T.Group();const tiles=(c1,c2,n)=>{const t=this.tex(256,256,(w,h)=>{ctx.fillStyle=c1;ctx.fillRect(0,0,w,h);ctx.strokeStyle=c2;ctx.lineWidth=4;for(let i=0;i<=w;i+=w/n){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(w,i);ctx.stroke();}});t.wrapS=t.wrapT=T.RepeatWrapping;return t;};
    const ft=tiles('#8ea2c4','#6f84a8',4);ft.repeat.set(10,8);const fl=new T.Mesh(new T.PlaneGeometry(40,30),new T.MeshStandardMaterial({map:ft,roughness:0.35}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
    const wt=tiles('#d8ecf3','#a9c4cf',5);wt.repeat.set(12,4);const wall=new T.Mesh(new T.BoxGeometry(40,12,0.3),new T.MeshStandardMaterial({map:wt,roughness:0.4}));wall.position.set(0,6,-4.5);wall.receiveShadow=true;g.add(wall);
    const lamp=new T.PointLight(0xffffff,10,20);lamp.position.set(0,7,2);g.add(lamp);
    g.userData.cam={pos:new T.Vector3(0,3.0,13),look:new T.Vector3(0,2.6,0)};return g;},
  robot(x,y,s,mood){this.char('robot',x,y,s,mood==='tired'?'cry':'happy',{});},
  // ---------- characters ----------
  face(mood,glasses){const k=mood+(glasses?'g':'');if(this.faces[k])return this.faces[k];
    const t=this.tex(128,128,(w,h)=>{ctx.translate(64,60);ctx.scale(2.5,2.5);const hy=-134;ctx.translate(0,-(hy+4));
      ctx.fillStyle='rgba(255,120,120,0.35)';ell(-15,hy+9,5,3);ctx.fill();ell(15,hy+9,5,3);ctx.fill();face(mood,hy,{});
      if(glasses){ctx.fillStyle='rgba(20,17,43,0.92)';rr(-19,hy-5,15,11,3);ctx.fill();rr(4,hy-5,15,11,3);ctx.fill();ctx.fillRect(-4,hy-2,8,3);ctx.fillStyle='rgba(255,255,255,0.6)';ctx.fillRect(-16,hy-3,4,3);ctx.fillRect(7,hy-3,4,3);}});
    return this.faces[k]=new this.T.MeshBasicMaterial({map:t,transparent:true});},
  makeChar(kind,lk){const T=this.T,g=new T.Group(),P={};const skin=C.skin;
    const sh=lk.shirt,pa=lk.pants||'#2b3a6b',shoe=lk.shoe||'#2a2638';
    const limb=(w,h,d,top,bot,botH)=>{const p=new T.Group();const a=this.box(w,h-botH,d,top);a.position.y=-(h-botH)/2;p.add(a);if(botH>0){const b=this.box(w*0.98,botH,d*0.98,bot);b.position.y=-h+botH/2;p.add(b);}return p;};
    if(lk.robe){const r=new T.Mesh(new T.CylinderGeometry(0.3,0.46,1.2,12),this.mat(sh));r.position.y=0.6;r.castShadow=true;g.add(r);}
    else if(lk.float){const r=new T.Mesh(new T.ConeGeometry(0.55,1.4,16,1,true),this.mat(sh,{side:T.DoubleSide,emissive:new T.Color(sh),emissiveIntensity:0.25}));r.position.y=0.62;r.castShadow=true;g.add(r);}
    else{if(lk.skirt){const sk=new T.Mesh(new T.CylinderGeometry(0.26,0.34,0.36,12),this.mat(pa));sk.position.y=0.72;sk.castShadow=true;g.add(sk);}
      P.legL=limb(0.22,0.66,0.24,lk.skirt?skin:pa,lk.heels?'#c41f4d':shoe,0.1);P.legL.position.set(-0.12,0.66,0);g.add(P.legL);
      P.legR=limb(0.22,0.66,0.24,lk.skirt?skin:pa,lk.heels?'#c41f4d':shoe,0.1);P.legR.position.set(0.12,0.66,0);g.add(P.legR);}
    const torso=this.box(0.52,0.58,0.28,sh);torso.position.y=0.95;g.add(torso);P.torso=torso;
    P.armL=limb(0.18,0.6,0.2,sh,skin,0.16);P.armL.position.set(-0.36,1.22,0);g.add(P.armL);
    P.armR=limb(0.18,0.6,0.2,sh,skin,0.16);P.armR.position.set(0.36,1.22,0);g.add(P.armR);
    const head=new T.Group();head.position.y=1.52;g.add(head);P.head=head;
    if(!lk.noHead){const hd=lk.robot?this.box(0.62,0.52,0.56,'#c9d3e6',{metalness:0.5,roughness:0.3}):new T.Mesh(new T.CylinderGeometry(0.3,0.3,0.5,24),this.mat(skin,{roughness:0.5}));hd.castShadow=true;head.add(hd);
      if(!lk.robot){const top=new T.Mesh(new T.SphereGeometry(0.3,24,8,0,Math.PI*2,0,Math.PI/2),this.mat(skin,{roughness:0.5}));top.scale.y=0.25;top.position.y=0.25;head.add(top);}
      const fc=new T.Mesh(new T.PlaneGeometry(0.56,0.56),this.face('neutral',lk.glasses));fc.position.set(0,-0.02,lk.robot?0.285:0.305);head.add(fc);P.face=fc;}
    const hc=lk.hc||'#22203a';
    const cap=(h=0.16,extra=0.03)=>{const c=new T.Mesh(new T.CylinderGeometry(0.3+extra,0.3+extra,h,24,1,false,Math.PI*0.75,Math.PI*1.5),this.mat(hc));c.position.set(0,0.2,-0.0);head.add(c);const t=new T.Mesh(new T.CylinderGeometry(0.31,0.32,0.12,24),this.mat(hc));t.position.y=0.3;head.add(t);};
    switch(lk.hair){
      case 'spiky':cap();for(let i=0;i<6;i++){const s=new T.Mesh(new T.ConeGeometry(0.09,0.26,4),this.mat(hc));s.position.set(-0.22+i*0.09,0.42,0.05-((i%2)*0.08));s.rotation.z=(i-2.5)*0.15;head.add(s);}break;
      case 'pony':cap();{const p=this.box(0.16,0.42,0.14,hc);p.position.set(0,0.05,-0.34);p.rotation.x=0.3;head.add(p);}break;
      case 'bun':cap();{const b=new T.Mesh(new T.SphereGeometry(0.13,12,10),this.mat(hc));b.position.set(0,0.42,-0.12);head.add(b);}break;
      case 'long':cap();{const b=this.box(0.6,0.55,0.12,hc);b.position.set(0,-0.05,-0.26);head.add(b);}break;
      case 'cap':{const c=new T.Mesh(new T.CylinderGeometry(0.32,0.32,0.18,24),this.mat(lk.capc||'#e8604c'));c.position.y=0.3;head.add(c);const v=this.box(0.4,0.04,0.22,lk.capc||'#e8604c');v.position.set(0,0.23,0.36);head.add(v);}break;
      case 'bald':break;
      default:cap();
    }
    if(lk.robot){const ant=this.box(0.04,0.3,0.04,'#8a94ad');ant.position.y=0.45;head.add(ant);const tip=new T.Mesh(new T.SphereGeometry(0.07,10,8),this.mat('#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:1}));tip.position.y=0.62;head.add(tip);}
    if(lk.hood){const hb=this.box(0.66,0.5,0.24,lk.hood);hb.position.set(0,1.38,-0.2);g.add(hb);}
    if(lk.backpack){const bp=this.box(0.42,0.5,0.2,lk.backpack);bp.position.set(0,0.98,-0.24);g.add(bp);}
    if(lk.phones){const band=new T.Mesh(new T.TorusGeometry(0.33,0.035,8,24,Math.PI),this.mat('#15112b'));band.position.y=0.12;head.add(band);[-1,1].forEach(s=>{const e=this.box(0.1,0.2,0.18,'#ff3d6e');e.position.set(s*0.33,0.02,0);head.add(e);});}
    if(lk.hat){const h=new T.Mesh(new T.ConeGeometry(0.62,0.42,24),this.mat(lk.hat));h.position.y=0.42;h.castShadow=true;head.add(h);}
    if(lk.beard){const b=new T.Mesh(new T.ConeGeometry(0.16,0.38,8),this.mat('#f2f2f2'));b.rotation.x=Math.PI;b.position.set(0,-0.36,0.26);head.add(b);}
    if(lk.held){const h=lk.held;let m;
      if(h==='phone'){m=this.box(0.1,0.18,0.03,'#15112b');m.position.set(0,-0.62,0.08);P.armR.add(m);}
      if(h==='folder'){m=this.box(0.26,0.34,0.04,'#ffd23f');m.position.set(0.05,-0.6,0.12);P.armR.add(m);}
      if(h==='laptop'){m=new T.Group();const b=this.box(0.6,0.04,0.4,'#c9cde6');m.add(b);const s=this.box(0.6,0.4,0.03,'#c9cde6');s.position.set(0,0.2,-0.2);m.add(s);const sc=this.box(0.52,0.32,0.01,'#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:0.6});sc.position.set(0,0.2,-0.18);m.add(sc);m.position.set(0,0.95,0.36);g.add(m);}
      if(h==='ball'){m=new T.Mesh(new T.SphereGeometry(0.2,20,16),new T.MeshStandardMaterial({color:0x8fe8ff,emissive:0x3d9bff,emissiveIntensity:0.6,roughness:0.1,transparent:true,opacity:0.85}));m.position.set(0,0.75,0.4);g.add(m);}
      if(h==='book'){m=this.box(0.5,0.05,0.34,'#fff4dc');m.position.set(0,0.95,0.38);m.rotation.x=-0.5;g.add(m);}}
    if(lk.deity){const halo=new T.Mesh(new T.TorusGeometry(0.5,0.04,8,32),new T.MeshBasicMaterial({color:lk.deity==='astra'?0x9ff5e0:0xffd0a8}));halo.position.y=0.15;head.add(halo);P.halo=halo;
      if(lk.deity==='astra'){const s=new T.Mesh(new T.OctahedronGeometry(0.34),this.mat('#c9fff1',{emissive:new T.Color('#7ff0d8'),emissiveIntensity:0.6}));head.add(s);P.spin=s;
        const ring=new T.Group();for(let i=0;i<6;i++){const d=new T.Mesh(new T.SphereGeometry(0.06,8,8),this.mat('#2fd6b0',{emissive:new T.Color('#2fd6b0'),emissiveIntensity:0.8}));d.position.set(Math.cos(i*1.047)*0.55,0,Math.sin(i*1.047)*0.55);ring.add(d);}head.add(ring);P.ring=ring;}
      else{const s=new T.Mesh(new T.SphereGeometry(0.24,16,12),this.mat('#ffe6cc'));head.add(s);for(let i=0;i<8;i++){const p=new T.Mesh(new T.ConeGeometry(0.07,0.3,6),this.mat('#ffd0a8',{emissive:new T.Color('#ff9a5a'),emissiveIntensity:0.4}));const a=i*Math.PI/4;p.position.set(Math.cos(a)*0.36,Math.sin(a)*0.36,0);p.rotation.z=a-Math.PI/2;head.add(p);}P.spin=null;}
      const glow=new T.PointLight(lk.deity==='astra'?0x7ff0d8:0xffb070,6,6);glow.position.y=1.2;g.add(glow);}
    g.userData={P,kind};g.traverse(o=>{if(o.isMesh){o.castShadow=true;}});return g;},
  look(kind,m){switch(kind){
    case 'hieu':return{shirt:'#ff8a3d',pants:'#2b3a6b',shoe:'#f4f1ff',hair:'spiky',hc:'#22203a',hood:'#d9631f',backpack:'#3a5fcf'};
    case 'boss':return{shirt:'#ff3d6e',pants:'#2a1530',skirt:true,heels:true,hair:'bun',hc:'#2a1530',held:'folder'};
    case 'marketer':return{shirt:'#3fbf8f',pants:'#33406b',hair:'pony',hc:'#6b3a1f',held:'phone'};
    case 'dev':return{shirt:'#6b7394',pants:'#1f2747',hair:'short',hc:'#2a2030',glasses:true,phones:true,held:'laptop'};
    case 'fortune':return{shirt:'#8a5a2b',robe:true,hair:'bald',hat:'#e8c36a',beard:true,glasses:true,held:'ball'};
    case 'robot':return{shirt:'#c9d3e6',pants:'#8a94ad',shoe:'#4a5060',hair:'bald',robot:true};
    case 'astra':return{shirt:'#2fd6b0',float:true,noHead:true,deity:'astra'};
    case 'fable':return{shirt:'#e8875a',float:true,noHead:true,deity:'fable',held:'book'};
    default:{const hs=['short','long','spiky','bun','bald','long','cap'];return{shirt:m.shirt||'#5b8cff',pants:'#2b3a6b',hair:hs[(m.hair||0)%hs.length],hc:m.hc||'#2b1d14',capc:m.shirt};}}},
  // place a character whose feet are at 2D (x,y) and whose 2D height is 160*s px
  char(kind,x,y,s,mood,opt={},m={}){const lk=this.look(kind,m);const key=kind+'|'+JSON.stringify(lk);const o=this.take(key,()=>this.makeChar(kind,lk));
    const q=this.scr(x,y);const hpx=160*Math.abs(s)*q.s*(lk.float?1.25:1);let p=opt.atZ!=null?this.onZ(q.x,q.y,opt.atZ):(lk.float||opt.float?null:this.onGround(q.x,q.y));if(!p)p=this.onZ(q.x,q.y,opt.z??this.lastZ??0);
    o.position.copy(p);o.scale.setScalar(1);o.rotation.set(0,0,0);o.updateMatrixWorld();const h1=this.pxH(p,1.8);o.scale.setScalar(h1>0.01?hpx/h1:1);this.lastZ=p.z;
    const P=o.userData.P,t=state.t;const walk=!!opt.walk;
    o.rotation.y=walk?(opt.flip?-1.0:1.0):(opt.flip?0.35:-0.2)+(opt.turn||0);
    const pose=(arm,a,side)=>{if(!arm)return;if(walk||Math.abs(a)<0.45){arm.rotation.set(walk?a*1.3:0,0,-a*0.5);}else arm.rotation.set(0,0,-a);};
    pose(P.armL,opt.armL??0.12,-1);pose(P.armR,opt.armR??-0.12,1);
    if(P.legL){const sw=walk?(opt.armL||0)*1.1:0;P.legL.rotation.x=opt.sit?-1.5:sw;P.legR.rotation.x=opt.sit?-1.5:-sw;}
    if(P.face)P.face.material=this.face(mood||'neutral',lk.glasses);
    if(P.spin)P.spin.rotation.y=t*1.2;if(P.ring)P.ring.rotation.y=t;if(P.halo)P.halo.rotation.x=Math.PI/2+Math.sin(t)*0.1;
    return o;},
  orb(x,y,r,col,litv){const q=this.scr(x,y);const p=this.onZ(q.x,q.y,this.lastZ);const o=this.take('orb',()=>{const m=new this.T.Mesh(new this.T.IcosahedronGeometry(1,1),new this.T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0.9,roughness:0.2,flatShading:true}));return m;});
    const c=litv>0.05?col:'#5b6088';const mk='orb'+c;o.material=this.mats[mk]||(this.mats[mk]=new this.T.MeshStandardMaterial({color:new this.T.Color(c),emissive:new this.T.Color(c),emissiveIntensity:litv>0.05?0.9:0.1,roughness:0.2,flatShading:true}));
    o.position.copy(p);o.scale.setScalar(1);o.updateMatrixWorld();const h1=this.pxH(p,1);const s=h1>0.01?(r*2*q.s)/h1:0.1;o.scale.setScalar(s/2);o.rotation.set(state.t,state.t*0.7,0);return o;}
};

// ---------- route the 2D drawing calls into the 3D world for the listed scenes ----------
(function(){
  const _drawTown=drawTown,_drawSky=drawSky,_officeBg=officeBg,_brightRoom=brightRoom,_desk=desk,_screenMonitor=screenMonitor,_orb=orb;
  const _hieu=drawHieu,_boss=drawBoss,_mkt=drawMarketer,_dev=drawDev,_fort=drawFortune,_deity=drawDeity,_mate=drawMate;
  const EMPTY=document.createElement('canvas');EMPTY.width=EMPTY.height=1;
  drawTown=function(t,gy,orbs){if(!E3D.want())return _drawTown(t,gy,orbs);E3D.env('town');if(orbs!==false)for(const o of ORBS)orb(o.x+Math.sin(t*0.7+o.p)*20,o.y+Math.cos(t+o.p)*10,o.r,o.c,1,t);};
  drawSky=function(t,a,b){if(!E3D.want())return _drawSky(t,a,b);E3D.env(E3D.senv());};
  const _room=room;room=function(w,f,fy){if(!E3D.want())return _room(w,f,fy);const fi=state.scene==='cut'?scenes.cut.fi:-1;E3D.env(fi===1||fi===3?'office':fi===2?'study':'room');};
  const W3=()=>E3D.want()&&E3D.on;
  officeBg=function(){if(!E3D.want())return _officeBg();E3D.env('office');return EMPTY;};
  brightRoom=function(t,w){if(!E3D.want())return _brightRoom(t,w);E3D.env('room');};
  desk=function(x,y,w){if(!W3())return _desk(x,y,w);E3D.deskAt(x,y,w);};
  screenMonitor=function(x,y,w,h,fn){if(!W3())return _screenMonitor(x,y,w,h,fn);E3D.board('mon',x,y,w,h,(E3D.lastZ||0)-1.2,fn);};
  orb=function(x,y,r,col,lit=1,t){if(!W3())return _orb(x,y,r,col,lit,t);E3D.orb(x,y,r,col,lit);};
  drawHieu=function(x,y,s=1,mood='neutral',opt={}){if(!W3())return _hieu(x,y,s,mood,opt);E3D.char('hieu',x,y,s,mood,opt);};
  drawBoss=function(x,y,s=1,mood='angry',opt={}){if(!W3())return _boss(x,y,s,mood,opt);E3D.char('boss',x,y,s,mood,Object.assign({armR:-0.6},opt));};
  drawMarketer=function(x,y,s=1){if(!W3())return _mkt(x,y,s);E3D.char('marketer',x,y,s,'happy',{armR:-2.4,armL:0.2});};
  drawDev=function(x,y,s=1){if(!W3())return _dev(x,y,s);E3D.char('dev',x,y,s,'neutral',{armL:-0.5,armR:0.5});};
  drawFortune=function(x,y,s=1){if(!W3())return _fort(x,y,s);E3D.char('fortune',x,y,s,'wise',{armL:-0.6,armR:0.6});};
  drawDeity=function(x,y,s,kind,t=state.t){if(!W3())return _deity(x,y,s,kind,t);E3D.char(kind,x,y+Math.sin(t*1.6+(kind==='astra'?0:2))*6,s,'happy',{float:true,armL:1.0,armR:-1.0,z:-1});};
  const _robot=drawRobot;drawRobot=function(x,y,s=1,mood='happy',tok=1){if(!W3())return _robot(x,y,s,mood,tok);E3D.robot(x,y,s,mood);};
  drawMate=function(x,y,s,m,mood='happy',opt={}){if(!W3())return _mate(x,y,s,m,mood,opt);E3D.char('mate',x,y,s,mood,opt,m);};
})();
// hook the frame: start a 3D frame before the 2D render, draw it after
(function(){const _render=render;render=function(){if(E3D.init())E3D.begin();_render();if(E3D.ok)E3D.flush();};
  // intro transitions snapshot the previous shot: include the 3D layer in the snapshot
  const I=scenes.intro,_cap=I.capture;I.capture=function(){if(!E3D.want())return _cap.call(this);E3D.begin();_cap.call(this);E3D.flush();
    const comp=document.createElement('canvas');comp.width=W;comp.height=H;const c=comp.getContext('2d');if(E3D.on)c.drawImage(E3D.cv,0,0);c.drawImage(this.snap,0,0);this.snap=comp;E3D.begin();};
})();
