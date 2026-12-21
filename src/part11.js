// ===== Update 12: one Roblox look everywhere. A 3D "stage" set for the dark story beats (no more flat 2D figures),
// a pointing pose, and realistic stall jumps in Trauma 2. =====
(function(){
const E=E3D,T=E.T||window.THREE;
// Roblox-style studded baseplate texture
function studs(base,n=8){return E.tex(256,256,(w,h)=>{const c=ctx;c.fillStyle=base;c.fillRect(0,0,w,h);const s=w/n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=i*s+s/2,y=j*s+s/2;c.fillStyle='rgba(0,0,0,0.22)';c.beginPath();c.arc(x+2,y+3,s*0.3,0,7);c.fill();c.fillStyle='rgba(255,255,255,0.16)';c.beginPath();c.arc(x,y,s*0.3,0,7);c.fill();}
  c.strokeStyle='rgba(0,0,0,0.12)';c.lineWidth=2;for(let i=0;i<=n;i++){c.beginPath();c.moveTo(i*s,0);c.lineTo(i*s,h);c.stroke();c.beginPath();c.moveTo(0,i*s);c.lineTo(w,i*s);c.stroke();}});}
E.mk_stage=function(){const g=new T.Group();
  const ft=studs('#3a3f5c');ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(10,6);
  const fl=new T.Mesh(new T.PlaneGeometry(60,36),new T.MeshStandardMaterial({map:ft,roughness:0.45,metalness:0.05}));fl.rotation.x=-Math.PI/2;fl.position.z=-4;fl.receiveShadow=true;g.add(fl);
  // raised stage with a glossy edge
  const st=this.box(22,0.35,7,'#2a2f4a',{roughness:0.3});st.position.set(0,-0.17,-1.5);g.add(st);const lip=this.box(22,0.08,0.12,'#ffd23f',{emissive:new T.Color('#ffb400'),emissiveIntensity:0.5});lip.position.set(0,0.01,2.0);g.add(lip);
  // back wall of panels, curtains and LED strips
  const wall=this.box(40,14,0.4,'#1c1838');wall.position.set(0,7,-6);g.add(wall);
  for(let i=-5;i<=5;i++){const p=this.box(3.1,9,0.2,i%2?'#3a2a6b':'#2e2358');p.position.set(i*3.3,4.5,-5.7);g.add(p);
    const led=new T.Mesh(new T.BoxGeometry(0.08,8.6,0.05),new T.MeshBasicMaterial({color:new T.Color(['#3de0ff','#ff5fa2','#ffd23f'][(i+6)%3]),toneMapped:false}));led.position.set(i*3.3+1.6,4.5,-5.55);g.add(led);}
  const cur=(x)=>{const c=new T.Mesh(new T.CylinderGeometry(0.9,1.3,10,14,1,true),this.mat('#8a1f3a',{side:T.DoubleSide,roughness:0.9}));c.position.set(x,5,-4.6);g.add(c);};cur(-10);cur(10);
  // three spot cones
  const beams=[];for(const x of [-5,0,5]){const b=new T.Mesh(new T.ConeGeometry(2.2,11,24,1,true),new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0.08,depthWrite:false,side:T.DoubleSide,toneMapped:false}));b.position.set(x,5.4,-1.2);g.add(b);beams.push(b);
    const sp=new T.SpotLight(0xfff0d0,40,24,0.42,0.5,1.2);sp.position.set(x,11,1);sp.target.position.set(x,0,-1);g.add(sp);g.add(sp.target);}
  g.userData.tick=(t)=>{beams.forEach((b,i)=>{b.rotation.z=Math.sin(t*0.6+i*2)*0.12;b.material.opacity=0.07+0.03*Math.sin(t*2+i);});};
  return g;};
// helper the slides use: 3D stage when 3D is on, flat colour otherwise
window.bg3=function(col){if(E.want()){E.env('stage',{storm:1});E.hemi.intensity=0.7;}else{ctx.fillStyle=col;ctx.fillRect(0,0,W,H);}};
// pointing straight at the player
const _char=E.char;E.char=function(kind,x,y,s,mood,opt={},m={}){const o=_char.call(this,kind,x,y,s,mood,opt,m);const P=o.userData.P;
  if(opt.lift){o.position.y+=opt.lift;}
  if(opt.floor){o.position.y=0;}
  if(opt.dz){o.position.z+=opt.dz;}
  if(opt.point&&P.armR){P.armR.rotation.set(-1.5,0,0.15);P.armL&&P.armL.rotation.set(0,0,0.15);}
  if(opt.climb&&P.armL){P.armL.rotation.set(-2.6,0,0.3);P.armR.rotation.set(-2.6,0,-0.3);P.legL&&(P.legL.rotation.x=-0.9);P.legR&&(P.legR.rotation.x=0.3);}
  return o;};
})();
