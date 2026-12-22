window.TOUCH=(typeof matchMedia!=='undefined'&&matchMedia('(pointer: coarse)').matches)||(navigator.maxTouchPoints>0&&!matchMedia('(pointer: fine)').matches);
// ==================== CONFIG ====================
const CONFIG = {
  introSceneSec: {value: 5, min: 2, max: 10, step: 0.5},
  // Mảnh 1: ghép chữ
  mg1Rows:      {value: 6, min: 2, max: 6, step: 1},
  mg1Time:      {value: 190, min: 30, max: 400, step: 5},
  mg1Junk:      {value: 9, min: 0, max: 13, step: 1},
  mg1WrongCost: {value: 5, min: 0, max: 20, step: 1},
  // Mảnh 2: trốn sếp
  mg2Time:      {value: 210, min: 30, max: 300, step: 5},
  mg2CryRate:   {value: 4.5, min: 2, max: 15, step: 0.5},
  mg2SobRamp:   {value: 2.5, min: 0.5, max: 6, step: 0.1},
  mg2Quiet:     {value: 25, min: 5, max: 60, step: 1},
  mg2SusRate:   {value: 1.6, min: 0.3, max: 5, step: 0.1},
  mg2BossSpeed: {value: 0.2, min: 0.05, max: 0.5, step: 0.01},
  mg2VisitMin:  {value: 4, min: 2, max: 20, step: 0.5},
  mg2VisitMax:  {value: 8, min: 4, max: 30, step: 0.5},
  mg2OpenTelegraph:{value: 2.0, min: 0.4, max: 4, step: 0.1},
  mg2JumpTime:  {value: 1.6, min: 0.2, max: 2, step: 0.05},
  mg2JumpNoise: {value: 30, min: 0, max: 100, step: 1},
  mg2AmbushAt:  {value: 25, min: 0, max: 80, step: 1},
  mg2Flushes:   {value: 3, min: 0, max: 8, step: 1},
  // Mảnh 3: lật thẻ
  mg3Time:      {value: 120, min: 60, max: 300, step: 5},
  mg3ShuffleEvery:{value: 14, min: 8, max: 60, step: 1},
  mg3Energy:    {value: 100, min: 40, max: 200, step: 5},
  mg3BadCost:   {value: 7, min: 0, max: 25, step: 1},
  mg3MissCost:  {value: 2, min: 0, max: 10, step: 1},
  mg3Feedback:  {value: 2, min: 0, max: 5, step: 1},
  mg3PeekAll:   {value: 1, min: 0.5, max: 5, step: 0.25},
  mg3PeekArea:  {value: 2, min: 0.3, max: 3, step: 0.1},
  mg3PairDist:  {value: 2, min: 1, max: 10, step: 1},
  mg3MatchGain: {value: 3, min: 0, max: 10, step: 1},
  // Mảnh 4: chém token
  mg4Gravity:   {value: 720, min: 300, max: 1400, step: 20},
  mg4SpawnStart:{value: 1.0, min: 0.3, max: 2, step: 0.05},
  mg4SpawnEnd:  {value: 0.42, min: 0.15, max: 1.2, step: 0.01},
  mg4RampSec:   {value: 80, min: 10, max: 120, step: 5},
  mg4MissCost:  {value: 7, min: 0, max: 30, step: 1},
  mg4GoodCost:  {value: 14, min: 0, max: 40, step: 1},
  mg4SlashGain: {value: 2, min: 1, max: 10, step: 0.5},
  mg4GoodGain:  {value: 3.5, min: 0, max: 15, step: 1},
  mg4GoodChance:{value: 0.18, min: 0, max: 0.5, step: 0.01},
  mg4PowerChance:{value: 0.08, min: 0, max: 0.4, step: 0.01},
  mg4BossHP:    {value: 5, min: 1, max: 12, step: 1},
};
const V = k => CONFIG[k].value;

// ==================== CORE ====================
const W = 1280, H = 720, DT = 1/60;
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');
cv.width = W; cv.height = H;
const C = {
  ink:'#15112b', bg0:'#141836', bg1:'#1e2350', bg2:'#2a2f66', panel:'#232a5c', panel2:'#2e3672',
  hieu:'#ff8a3d', hieuD:'#d9631f', threat:'#ff3d6e', threatD:'#c41f4d', ai:'#3de0ff', aiD:'#1a9fc4',
  gold:'#ffd23f', goldD:'#e0a800', cream:'#fff4dc', creamD:'#ecd9b4', white:'#ffffff', grey:'#8a8fb3',
  greyD:'#5b6088', green:'#5be37d', greenD:'#2fae55', skin:'#f6c9a0', skinD:'#e0a77d', text:'#f4f1ff'
};
const FONT = '"Be Vietnam Pro","Segoe UI","Noto Sans",Arial,sans-serif';

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
let rng = mulberry32(14092005);
const R = (a,b)=>a+(b-a)*rng();
const RI = (a,b)=>Math.floor(R(a,b+1));
const pick = arr => arr[Math.floor(rng()*arr.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

const state = {
  scene:'title', t:0, paused:false, muted:false,
  frags:[false,false,false,false], skills:{}, current:0, lastResult:null,
};

// ----- draw helpers -----
let _rb={x:0,y:0,w:1,h:1,r:0};
function rr(x,y,w,h,r){_rb={x,y,w,h,r};ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
// lighten/darken any css hex
function tint(hex,k){if(hex[0]!=='#'||hex.length!==7)return hex;const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const f=c=>Math.round(k>0?c+(255-c)*k:c*(1+k));return `rgb(${f(r)},${f(g)},${f(b)})`;}
// cel-shaded pop panel on the current rr() path: hard drop shadow, vertical gradient, top shine, ink outline
function pop(col,lw=4,sh=6){const b=_rb;ctx.save();ctx.shadowColor='rgba(8,6,24,0.9)';ctx.shadowOffsetY=sh;ctx.fillStyle=col;ctx.fill();ctx.restore();
  if(col[0]==='#'){const g=ctx.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,tint(col,0.22));g.addColorStop(0.55,col);g.addColorStop(1,tint(col,-0.12));ctx.fillStyle=g;ctx.fill();}
  ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.18)';ctx.beginPath();ctx.roundRect(b.x+6,b.y+4,b.w-12,Math.min(10,b.h*0.18),5);ctx.fill();ctx.restore();
  ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,b.r);ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();}
// Roblox-style UI panel on current rr() path: royal-blue plastic, thick ink outline, white inner rim, soft drop
function pnl(lw=3,accent=null){const b=_rb;lw=Math.max(4,lw+1);ctx.save();ctx.shadowColor='rgba(0,0,0,0.45)';ctx.shadowOffsetY=6;ctx.shadowBlur=0;ctx.fillStyle='#14306e';ctx.fill();ctx.restore();
  const g=ctx.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,'#2f63c8');g.addColorStop(0.5,'#2452ad');g.addColorStop(1,'#1b3f8c');ctx.fillStyle=g;ctx.fill();
  ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.10)';ctx.beginPath();ctx.roundRect(b.x+6,b.y+5,b.w-12,Math.min(22,b.h*0.12),Math.max(0,b.r-6));ctx.fill();ctx.restore();
  ctx.beginPath();ctx.roundRect(b.x+lw/2+2,b.y+lw/2+2,b.w-lw-4,b.h-lw-4,Math.max(0,b.r-lw/2-2));ctx.lineWidth=2.5;ctx.strokeStyle='rgba(255,255,255,0.32)';ctx.stroke();
  ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,b.r);ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();
  if(accent){ctx.save();ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,b.r);ctx.clip();ctx.fillStyle=accent;ctx.fillRect(b.x,b.y,b.w,7);ctx.fillStyle=C.ink;ctx.fillRect(b.x,b.y+7,b.w,2.5);ctx.restore();}}
function gink(col,lw=3,shine=true){const b=_rb;const g=ctx.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,tint(col,0.25));g.addColorStop(1,tint(col,-0.1));ctx.fillStyle=g;ctx.fill();
  if(shine){ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.3)';ctx.beginPath();ctx.roundRect(b.x+6,b.y+3,b.w-12,Math.max(3,b.h*0.16),3);ctx.fill();ctx.restore();}
  ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,b.r);if(lw){ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();}}
function chip(s,x,y,col=C.text,bg='rgba(10,12,30,0.72)',size=15){font(size,800);if(col===C.ink)col='#ffffff';const w=ctx.measureText(s).width+26;rr(x-w/2,y-size-4,w,size+14,(size+14)/2);ctx.fillStyle=bg;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=C.ink;ctx.stroke();
  ctx.beginPath();ctx.roundRect(x-w/2+2.5,y-size-1.5,w-5,size+9,(size+9)/2);ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.stroke();txtS(s,x,y+2,size,col,'center',800);return w;}
function ink(fill,lw=3){if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();}}
function ell(x,y,rx,ry,rot=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);}
function font(size,weight=700){ctx.font=`${weight} ${size}px ${FONT}`;}
const DIM={'#9aa0c8':'#cdd6ff','#8a8fb3':'#c2cbf2','#7a80a8':'#bcc6ee','#c9cde6':'#e4e9ff'};
function txt(s,x,y,size=20,color=C.text,align='left',weight=700,base='alphabetic'){font(size,weight);if(DIM[color])color=DIM[color];ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline=base;ctx.fillText(s,x,y);}
function txtO(s,x,y,size,color,align='center',lw=6,weight=800){font(size,weight);ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.lineWidth=lw;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.strokeText(s,x,y);ctx.fillStyle=color;ctx.fillText(s,x,y);}
function txtS(s,x,y,size=20,color=C.text,align='left',weight=800,base='alphabetic',k=0.2){font(size,weight);ctx.textAlign=align;ctx.textBaseline=base;ctx.lineJoin='round';ctx.lineWidth=Math.max(2.5,size*k);ctx.strokeStyle=C.ink;ctx.strokeText(s,x,y);ctx.fillStyle=color;ctx.fillText(s,x,y);}
function wrapLines(s,maxW,size,weight=600){font(size,weight);const words=s.split(' ');const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;}if(cur)lines.push(cur);return lines;}
function wrap(s,x,y,maxW,size=20,lh=1.4,color=C.text,align='left',weight=600){const paras=s.split('\n');let yy=y;for(const p of paras){const lines=wrapLines(p,maxW,size,weight);for(const l of lines){txt(l,x,yy,size,color,align,weight);yy+=size*lh;}}return yy;}
function bar(x,y,w,h,v,col,label,valTxt){rr(x-1,y-1,w+2,h+2,(h+2)/2);ctx.fillStyle='#10142e';ctx.fill();ctx.lineWidth=3.5;ctx.strokeStyle=C.ink;ctx.stroke();
  const vw=Math.max(0,(w-6)*clamp(v,0,1));if(vw>2){const g=ctx.createLinearGradient(0,y+3,0,y+h-3);g.addColorStop(0,tint(col,0.3));g.addColorStop(0.55,col);g.addColorStop(0.56,tint(col,-0.12));g.addColorStop(1,tint(col,-0.22));rr(x+3,y+3,vw,h-6,(h-6)/2);ctx.fillStyle=g;ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.45)';rr(x+3+(h-6)/3,y+4.5,Math.max(0,vw-(h-6)*0.66),Math.max(2,(h-6)*0.22),2);ctx.fill();}
  ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.lineWidth=2;for(let k=1;k<4;k++){const tx=x+w*k/4;ctx.beginPath();ctx.moveTo(tx,y+3);ctx.lineTo(tx,y+h-3);ctx.stroke();}
  if(label)txtS(label,x,y-8,16,C.text,'left',800);if(valTxt)txtS(valTxt,x+w,y-8,16,C.text,'right',800);}

// ----- buttons -----
let buttons=[]; let mouse={x:-99,y:-99,down:false};
function button(label,x,y,w,h,cb,opt={}){
  buttons.push({x,y,w,h,cb});
  const hov=mouse.x>x&&mouse.x<x+w&&mouse.y>y&&mouse.y<y+h, prs=hov&&mouse.down;
  const col=opt.color||C.gold, hex=col[0]==='#', r=Math.min(14,h/2-2), depth=h>=50?7:5, dy=prs?depth-1:(hov?-2:0);
  ctx.save();ctx.globalAlpha=0.35;rr(x+2,y+depth+4,w,h,r);ctx.fillStyle='#000';ctx.fill();ctx.restore();
  rr(x,y+depth,w,h,r);ctx.fillStyle=hex?tint(col,-0.42):C.ink;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.stroke();
  rr(x,y+dy,w,h,r);
  if(hex){const g=ctx.createLinearGradient(0,y+dy,0,y+dy+h);g.addColorStop(0,tint(col,hov?0.3:0.16));g.addColorStop(0.5,tint(col,hov?0.12:0));g.addColorStop(0.51,tint(col,hov?0.02:-0.08));g.addColorStop(1,tint(col,-0.18));ctx.fillStyle=g;}else ctx.fillStyle=col;ctx.fill();
  ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.28)';ctx.beginPath();ctx.roundRect(x+7,y+dy+4,w-14,Math.max(4,h*0.2),Math.max(2,r-5));ctx.fill();ctx.restore();
  rr(x,y+dy,w,h,r);ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();
  const sz=opt.size||22, tc=(opt.tc&&opt.tc!==C.ink&&opt.tc!==C.text)?opt.tc:'#ffffff';
  font(sz,900);let L=label;while(ctx.measureText(L).width>w-14&&L.length>3)L=L.slice(0,-2)+'…';
  txtS(L,x+w/2,y+h/2+dy+1,sz,tc,'center',900,'middle',0.3);
  if(opt.key)txtS(opt.key,x+w/2,y+h+24,14,'#c9d3ff','center',700);

}

// ----- audio -----
let AC=null, noiseBuf=null;
function audio(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)();noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s/2147483647)*2-1;}}catch(e){}return AC;}
function tone(f,dur,type='square',vol=0.08,f2=null,delay=0){const a=audio();if(!a||state.muted)return;const t=a.currentTime+delay;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+0.02);}
function noise(dur,freq=1000,vol=0.1,type='bandpass',f2=null,delay=0){const a=audio();if(!a||state.muted)return;const t=a.currentTime+delay;const s=a.createBufferSource();s.buffer=noiseBuf;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(freq,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);const g=a.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(fl).connect(g).connect(a.destination);s.start(t);s.stop(t+dur+0.02);}
const SFX={
  click:()=>tone(660,0.06,'square',0.05),
  place:()=>{tone(330,0.08,'triangle',0.1);noise(0.05,2000,0.05)},
  good:()=>{tone(523,0.1,'triangle',0.1);tone(659,0.1,'triangle',0.1,null,0.08);tone(784,0.16,'triangle',0.1,null,0.16)},
  bad:()=>tone(220,0.3,'sawtooth',0.07,110),
  lock:()=>{tone(150,0.25,'square',0.06,90);noise(0.2,400,0.08)},
  sob:()=>tone(R(330,380),0.35,'triangle',0.05,R(220,260)),
  heel:(v)=>noise(0.04,2500,0.12*v,'highpass'),
  flush:()=>noise(1.2,600,0.22,'lowpass',200),
  buzz:()=>tone(90,0.3,'sawtooth',0.04),
  slash:()=>noise(0.12,3000,0.12,'highpass',8000),
  flip:()=>noise(0.06,1500,0.07),
  win:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,0.25,'triangle',0.1,null,i*0.12))},
  lose:()=>{[392,330,262].forEach((f,i)=>tone(f,0.3,'sawtooth',0.06,null,i*0.18))},
  ting:()=>{tone(1318,0.18,'sine',0.08);tone(1760,0.25,'sine',0.05,null,0.06)},
};

// ----- particles / floaters -----
let parts=[], floaters=[];
function burst(x,y,col,n=14,sp=260){for(let i=0;i<n;i++){const a=R(0,Math.PI*2),v=R(sp*0.3,sp);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:R(0.4,0.9),col,r:R(3,7)});}}
function floatText(s,x,y,col){floaters.push({s,x,y,col,life:1.2});}
function updFx(dt){for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;p.life-=dt;}parts=parts.filter(p=>p.life>0);for(const f of floaters){f.y-=50*dt;f.life-=dt;}floaters=floaters.filter(f=>f.life>0);}
function drawFx(){for(const p of parts){ctx.globalAlpha=clamp(p.life*1.5,0,1);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.life*8);ctx.fillStyle=p.col;ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r);ctx.restore();}ctx.globalAlpha=1;for(const f of floaters){ctx.globalAlpha=clamp(f.life,0,1);txtO(f.s,f.x,f.y,22,f.col,'center',5);}ctx.globalAlpha=1;}

// ==================== CHARACTERS ====================
// all characters: (x,y)=feet, s=scale (1 => ~160px tall)
function orb(x,y,r,col,lit=1,t=state.t){
  const pulse=1+Math.sin(t*3+x)*0.08;
  if(lit>0.05){const g=ctx.createRadialGradient(x,y,1,x,y,r*3.2*pulse);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=0.45*lit;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.2*pulse,0,7);ctx.fill();ctx.globalAlpha=1;}
  // drawn as faceted gem-orb: diamond core in ring
  ell(x,y,r,r);ink(lit>0.05?col:C.greyD,2.5);
  ctx.beginPath();ctx.moveTo(x,y-r*0.6);ctx.lineTo(x+r*0.45,y);ctx.lineTo(x,y+r*0.6);ctx.lineTo(x-r*0.45,y);ctx.closePath();
  ctx.fillStyle=lit>0.05?'rgba(255,255,255,'+(0.5+0.4*lit)+')':'#454a70';ctx.fill();
  ctx.beginPath();ctx.arc(x-r*0.35,y-r*0.4,r*0.18,0,7);ctx.fillStyle='rgba(255,255,255,0.8)';ctx.fill();
}
function body(o){
  // o: pants, shirt, shoe, longCoat, skirt, heels, armL, armR (angles), sit
  const sh=o.shirt, shD=o.shirtD||shade(sh);
  // legs
  if(o.robe){
    ctx.beginPath();ctx.moveTo(-28,-100);ctx.lineTo(-38,0);ctx.lineTo(38,0);ctx.lineTo(28,-100);ctx.closePath();ink(sh);
    ctx.beginPath();ctx.moveTo(0,-95);ctx.lineTo(0,0);ctx.lineWidth=2;ctx.strokeStyle=shD;ctx.stroke();
  } else if(o.sit){
    rr(-18,-56,36,14,6);ink(o.pants);
    rr(-18,-48,14,40,6);ink(o.pants);rr(4,-48,14,40,6);ink(o.pants);
    ell(-12,-6,12,6);ink(o.shoe||C.ink,2);ell(12,-6,12,6);ink(o.shoe||C.ink,2);
  } else {
    if(o.skirt){
      rr(-13,-40,9,38,4);ink(C.skin,2.5);rr(4,-40,9,38,4);ink(C.skin,2.5);
      ctx.beginPath();ctx.moveTo(-20,-62);ctx.lineTo(-22,-34);ctx.lineTo(22,-34);ctx.lineTo(20,-62);ctx.closePath();ink(o.pants);
    } else {
      rr(-17,-58,14,56,5);ink(o.pants);rr(3,-58,14,56,5);ink(o.pants);
    }
    if(o.heels){ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-4,0);ctx.lineTo(-6,-6);ctx.lineTo(-18,-4);ctx.closePath();ink(C.threatD,2);ctx.fillStyle=C.ink;ctx.fillRect(-19,-3,3,5);
      ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(20,0);ctx.lineTo(18,-6);ctx.lineTo(6,-4);ctx.closePath();ink(C.threatD,2);ctx.fillRect(17,-3,3,5);}
    else {ell(-11,-3,13,6);ink(o.shoe||C.ink,2);ell(11,-3,13,6);ink(o.shoe||C.ink,2);}
  }
  // torso
  const tb=o.sit?-50:-56;
  ctx.beginPath();ctx.moveTo(-26,-106);ctx.quadraticCurveTo(-30,-80,-22,tb);ctx.lineTo(22,tb);ctx.quadraticCurveTo(30,-80,26,-106);ctx.quadraticCurveTo(0,-114,-26,-106);ctx.closePath();ink(sh);
  ctx.save();ctx.clip();ctx.fillStyle=shD;ctx.fillRect(-30,tb-10,60,12);ctx.restore();
  // arms
  arm(-24,-100,o.armL??0.15,sh,o);arm(24,-100,o.armR??-0.15,sh,o);
}
function arm(x,y,a,col,o){ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-6,0,12,44,6);ink(col,2.5);ell(0,48,7,7);ink(o.hand||C.skin,2);ctx.restore();}
function shade(hex){const n=parseInt(hex.slice(1),16);const r=(n>>16)*0.78|0,g=((n>>8)&255)*0.78|0,b=(n&255)*0.78|0;return `rgb(${r},${g},${b})`;}
function head(o){
  const hy=-132;
  if(o.hood){ell(0,hy+8,30,28);ink(o.hood,3);}
  // neck
  rr(-6,-114,12,10,3);ctx.fillStyle=C.skinD;ctx.fill();
  // ears
  ell(-22,hy+2,6,8);ink(C.skin,2.5);ell(22,hy+2,6,8);ink(C.skin,2.5);
  // face shape: slightly squarish jaw
  ctx.beginPath();ctx.moveTo(-21,hy-12);ctx.quadraticCurveTo(-22,hy+16,-10,hy+22);ctx.quadraticCurveTo(0,hy+26,10,hy+22);ctx.quadraticCurveTo(22,hy+16,21,hy-12);ctx.quadraticCurveTo(0,hy-30,-21,hy-12);ctx.closePath();ink(C.skin,3);
  // blush
  ctx.fillStyle='rgba(255,120,120,0.35)';ell(-13,hy+9,5,3);ctx.fill();ell(13,hy+9,5,3);ctx.fill();
  face(o.mood||'neutral',hy,o);
  if(o.hair)o.hair(hy);
  if(o.glasses){ctx.lineWidth=2.5;ctx.strokeStyle=C.ink;rr(-17,hy-4,13,10,3);ctx.stroke();rr(4,hy-4,13,10,3);ctx.stroke();ctx.beginPath();ctx.moveTo(-4,hy);ctx.lineTo(4,hy);ctx.stroke();}
}
function face(m,hy,o){
  ctx.fillStyle=C.ink;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;ctx.lineCap='round';
  const ey=hy+1;
  if(m==='cry'){
    ctx.beginPath();ctx.moveTo(-15,ey-2);ctx.lineTo(-7,ey+1);ctx.moveTo(15,ey-2);ctx.lineTo(7,ey+1);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-14,ey-9);ctx.lineTo(-6,ey-6);ctx.moveTo(14,ey-9);ctx.lineTo(6,ey-6);ctx.stroke();
    ell(0,hy+15,6,5);ink(C.threatD,2);
    const tw=(state.t*2)%1;ctx.fillStyle=C.ai;for(const s of[-1,1]){ell(s*11,ey+6+tw*14,3,5);ctx.fill();ell(s*12,ey+16+((tw+0.5)%1)*12,2.5,4);ctx.fill();}
  } else if(m==='happy'){
    ctx.beginPath();ctx.arc(-10,ey+2,4,Math.PI,0);ctx.moveTo(14,ey+2);ctx.arc(10,ey+2,4,Math.PI,0);ctx.stroke();
    ctx.beginPath();ctx.arc(0,hy+11,7,0.1,Math.PI-0.1);ctx.closePath();ink('#fff',2);
  } else if(m==='angry'){
    ell(-9,ey+1,3,3.5);ctx.fill();ell(9,ey+1,3,3.5);ctx.fill();
    ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-16,ey-10);ctx.lineTo(-4,ey-5);ctx.moveTo(16,ey-10);ctx.lineTo(4,ey-5);ctx.stroke();
    ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-7,hy+16);ctx.quadraticCurveTo(0,hy+10,7,hy+16);ctx.stroke();
  } else if(m==='confused'){
    ell(-9,ey+1,3,3.5);ctx.fill();ell(9,ey+1,4,4.5);ctx.fill();
    ctx.beginPath();ctx.moveTo(-15,ey-7);ctx.lineTo(-4,ey-9);ctx.moveTo(15,ey-12);ctx.lineTo(5,ey-7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-6,hy+15);ctx.quadraticCurveTo(-2,hy+12,2,hy+15);ctx.quadraticCurveTo(5,hy+18,8,hy+14);ctx.stroke();
  } else if(m==='wise'){
    ctx.beginPath();ctx.moveTo(-14,ey+1);ctx.lineTo(-5,ey+1);ctx.moveTo(14,ey+1);ctx.lineTo(5,ey+1);ctx.stroke();
  } else {
    ell(-9,ey+1,3,4);ctx.fill();ell(9,ey+1,3,4);ctx.fill();
    ctx.fillStyle='#fff';ell(-8,ey-0.5,1,1.2);ctx.fill();ell(10,ey-0.5,1,1.2);ctx.fill();
    ctx.beginPath();ctx.moveTo(-6,hy+14);ctx.quadraticCurveTo(0,hy+18,6,hy+14);ctx.stroke();
  }
  ctx.lineCap='butt';
}
function drawHieu(x,y,s=1,mood='neutral',opt={}){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // backpack behind
  if(!opt.sit){rr(-34,-104,22,44,8);ink('#3a5fcf',3);}
  body({pants:'#2b3a6b',shirt:C.hieu,shirtD:C.hieuD,shoe:'#f4f1ff',armL:opt.armL??0.18,armR:opt.armR??-0.18,sit:opt.sit});
  // hoodie pocket & strings
  rr(-14,-74,28,12,5);ink(C.hieuD,2);
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,-106);ctx.lineTo(-7,-90);ctx.moveTo(6,-106);ctx.lineTo(7,-90);ctx.stroke();
  // strap
  ctx.strokeStyle='#2a47a8';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-20,-106);ctx.lineTo(-17,-70);ctx.stroke();
  head({hood:C.hieuD,mood,hair:hy=>{
    ctx.beginPath();ctx.moveTo(-23,hy-6);ctx.lineTo(-25,hy-20);ctx.lineTo(-16,hy-17);ctx.lineTo(-14,hy-31);ctx.lineTo(-4,hy-22);ctx.lineTo(2,hy-35);ctx.lineTo(8,hy-22);ctx.lineTo(18,hy-30);ctx.lineTo(17,hy-17);ctx.lineTo(25,hy-18);ctx.lineTo(23,hy-4);ctx.quadraticCurveTo(10,hy-12,0,hy-9);ctx.quadraticCurveTo(-12,hy-12,-23,hy-6);ctx.closePath();ink('#22203a',3);
  }});
  ctx.restore();
}
function drawBoss(x,y,s=1,mood='angry',opt={}){
  ctx.save();ctx.translate(x,y);ctx.scale(s*(opt.flip?-1:1),s);
  // folder
  body({pants:'#2a1530',shirt:C.threat,shirtD:C.threatD,skirt:true,heels:true,armL:opt.armL??0.1,armR:opt.armR??-0.6});
  ctx.save();ctx.translate(34,-80);ctx.rotate(-0.3);rr(-4,-18,24,30,3);ink(C.gold,2.5);ctx.restore();
  // blazer lapels: sharp V
  ctx.beginPath();ctx.moveTo(-10,-108);ctx.lineTo(0,-84);ctx.lineTo(10,-108);ctx.closePath();ink('#fff',2);
  // shoulder pads: angular silhouette
  ctx.beginPath();ctx.moveTo(-26,-106);ctx.lineTo(-36,-102);ctx.lineTo(-28,-94);ctx.closePath();ink(C.threat,2.5);
  ctx.beginPath();ctx.moveTo(26,-106);ctx.lineTo(36,-102);ctx.lineTo(28,-94);ctx.closePath();ink(C.threat,2.5);
  head({mood,glasses:true,hair:hy=>{
    // sharp bob
    ctx.beginPath();ctx.moveTo(-25,hy+18);ctx.lineTo(-27,hy-12);ctx.quadraticCurveTo(-20,hy-32,2,hy-30);ctx.quadraticCurveTo(24,hy-30,27,hy-12);ctx.lineTo(28,hy+20);ctx.lineTo(19,hy+14);ctx.lineTo(19,hy-8);ctx.quadraticCurveTo(0,hy-16,-8,hy-20);ctx.quadraticCurveTo(-14,hy-8,-18,hy-6);ctx.lineTo(-18,hy+14);ctx.closePath();ink('#3a1028',3);
  }});
  ctx.restore();
}
function drawMarketer(x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  body({pants:'#33406b',shirt:'#3fbf8f',armR:-2.4,armL:0.2});
  // phone in raised hand
  ctx.save();ctx.translate(24,-100);ctx.rotate(-2.4);rr(-7,44,14,22,3);ink(C.ink,2);ctx.restore();
  head({mood:'happy',hair:hy=>{
    ctx.beginPath();ctx.moveTo(-23,hy+4);ctx.quadraticCurveTo(-26,hy-30,2,hy-29);ctx.quadraticCurveTo(26,hy-28,23,hy+2);ctx.quadraticCurveTo(14,hy-14,-2,hy-16);ctx.quadraticCurveTo(-14,hy-12,-23,hy+4);ctx.closePath();ink('#6b3a1f',3);
    // ponytail
    ctx.beginPath();ctx.moveTo(18,hy-20);ctx.quadraticCurveTo(48,hy-14,40,hy+26);ctx.quadraticCurveTo(34,hy+4,20,hy-8);ctx.closePath();ink('#6b3a1f',3);
  }});
  ctx.restore();
}
function drawDev(x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  body({pants:'#1f2747',shirt:'#6b7394',armL:-0.9,armR:0.9});
  // laptop held in front
  ctx.save();ctx.translate(0,-62);rr(-30,-6,60,8,2);ink('#c9cde6',2.5);ctx.beginPath();ctx.moveTo(-28,-6);ctx.lineTo(-24,-40);ctx.lineTo(24,-40);ctx.lineTo(28,-6);ctx.closePath();ink('#c9cde6',2.5);
  ctx.fillStyle=C.ai;ctx.fillRect(-20,-34,40,22);ctx.fillStyle=C.ink;for(let i=0;i<3;i++)ctx.fillRect(-16,-30+i*6,10+i*7,2);ctx.restore();
  head({mood:'neutral',hair:hy=>{
    ctx.beginPath();ctx.moveTo(-22,hy-2);ctx.quadraticCurveTo(-24,hy-28,0,hy-28);ctx.quadraticCurveTo(24,hy-28,22,hy-2);ctx.lineTo(14,hy-14);ctx.lineTo(4,hy-10);ctx.lineTo(-6,hy-16);ctx.closePath();ink('#2a2030',3);
    // headphones
    ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(0,hy-4,27,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
    rr(-32,hy-8,10,20,4);ink(C.threat,2.5);rr(22,hy-8,10,20,4);ink(C.threat,2.5);
  },glasses:true});
  ctx.restore();
}
function drawFortune(x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  body({robe:true,shirt:'#8a5a2b',armL:-0.8,armR:0.8});
  // crystal ball w/ chart
  ell(0,-58,20,20);ink('rgba(61,224,255,0.65)',3);ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,-52);ctx.lineTo(-4,-62);ctx.lineTo(3,-56);ctx.lineTo(12,-68);ctx.stroke();
  rr(-16,-42,32,8,3);ink(C.goldD,2);
  head({mood:'wise',hair:hy=>{
    // beard
    ctx.beginPath();ctx.moveTo(-14,hy+12);ctx.quadraticCurveTo(0,hy+56,14,hy+12);ctx.quadraticCurveTo(0,hy+20,-14,hy+12);ctx.closePath();ink('#eeeeee',2.5);
    // conical hat
    ctx.beginPath();ctx.moveTo(-40,hy-10);ctx.lineTo(0,hy-46);ctx.lineTo(40,hy-10);ctx.quadraticCurveTo(0,hy-2,-40,hy-10);ctx.closePath();ink('#e8c36a',3);
    ctx.strokeStyle=C.goldD;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-20,hy-14);ctx.lineTo(0,hy-46);ctx.moveTo(20,hy-14);ctx.lineTo(0,hy-46);ctx.stroke();
  },glasses:true});
  ctx.restore();
}
function drawDeity(x,y,s,kind,t=state.t){
  ctx.save();ctx.translate(x,y+Math.sin(t*1.6+(kind==='astra'?0:2))*6);ctx.scale(s,s);
  const col=kind==='astra'?'#2fd6b0':'#e8875a', colD=kind==='astra'?'#159c80':'#b95a33';
  // aura
  const g=ctx.createRadialGradient(0,-110,10,0,-110,170);g.addColorStop(0,kind==='astra'?'rgba(47,214,176,0.45)':'rgba(255,160,100,0.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,-110,170,0,7);ctx.fill();
  // flowing robe (bell, no feet)
  ctx.beginPath();ctx.moveTo(-26,-120);ctx.quadraticCurveTo(-50,-40,-60,0);ctx.quadraticCurveTo(-30,-14,0,4);ctx.quadraticCurveTo(30,-14,60,0);ctx.quadraticCurveTo(50,-40,26,-120);ctx.closePath();ink(col,3);
  ctx.beginPath();ctx.moveTo(-14,-110);ctx.quadraticCurveTo(-20,-50,-26,-6);ctx.moveTo(14,-110);ctx.quadraticCurveTo(20,-50,26,-6);ctx.strokeStyle=colD;ctx.lineWidth=3;ctx.stroke();
  // sleeves/arms open
  ctx.beginPath();ctx.moveTo(-24,-112);ctx.lineTo(-70,-80);ctx.lineTo(-58,-68);ctx.lineTo(-22,-90);ctx.closePath();ink(col,3);
  ctx.beginPath();ctx.moveTo(24,-112);ctx.lineTo(70,-80);ctx.lineTo(58,-68);ctx.lineTo(22,-90);ctx.closePath();ink(col,3);
  if(kind==='astra'){
    // head: six-pointed star crystal + orbiting ring of 6 dots
    ctx.save();ctx.translate(0,-150);ctx.rotate(t*0.5);
    ctx.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6,r=i%2?16:32;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ink('#c9fff1',3);
    for(let i=0;i<6;i++){const a=i*Math.PI/3+t;ell(Math.cos(a)*46,Math.sin(a)*46,5,5);ink(col,2);}
    ctx.restore();
    ctx.fillStyle=C.ink;ell(-7,-150,3,4);ctx.fill();ell(7,-150,3,4);ctx.fill();
    txtO('6',0,-88,26,'#c9fff1','center',5);
  } else {
    // head: open book + spark petals
    ctx.save();ctx.translate(0,-150);
    for(let i=0;i<8;i++){ctx.save();ctx.rotate(i*Math.PI/4+Math.sin(t)*0.1);ctx.beginPath();ctx.moveTo(0,-10);ctx.quadraticCurveTo(9,-26,0,-44);ctx.quadraticCurveTo(-9,-26,0,-10);ink('#ffd0a8',2.5);ctx.restore();}
    ell(0,0,18,18);ink('#ffe6cc',3);ctx.fillStyle=C.ink;ell(-6,0,3,4);ctx.fill();ell(6,0,3,4);ctx.fill();
    ctx.restore();
    // book in hands
    ctx.save();ctx.translate(0,-70);ctx.beginPath();ctx.moveTo(0,-4);ctx.quadraticCurveTo(-18,-12,-34,-6);ctx.lineTo(-34,18);ctx.quadraticCurveTo(-18,12,0,20);ctx.quadraticCurveTo(18,12,34,18);ctx.lineTo(34,-6);ctx.quadraticCurveTo(18,-12,0,-4);ctx.closePath();ink('#fff4dc',3);
    ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(0,20);ctx.stroke();txtO('5.2',0,48,22,'#ffe6cc','center',5);ctx.restore();
  }
  ctx.restore();
}
function drawRobot(x,y,s=1,mood='happy',tok=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // wheel base
  rr(-30,-20,60,20,10);ink('#5b6088',3);
  rr(-26,-80,52,62,12);ink('#e8875a',3);
  // battery = tokens
  rr(-14,-66,28,40,5);ink(C.bg0,2.5);const h=34*clamp(tok,0,1);ctx.fillStyle=tok>0.3?C.green:C.threat;ctx.fillRect(-11,-29-h,22,h);
  // arms
  rr(-40,-74,12,36,6);ink('#b95a33',2.5);rr(28,-74,12,36,6);ink('#b95a33',2.5);
  // screen head
  rr(-34,-136,68,52,14);ink('#ffe6cc',3);rr(-26,-128,52,36,9);ink(C.bg0,2);
  ctx.fillStyle=C.ai;
  if(mood==='tired'){ctx.fillRect(-18,-112,12,3);ctx.fillRect(6,-112,12,3);}
  else{ell(-11,-112,5,6);ctx.fill();ell(11,-112,5,6);ctx.fill();}
  ctx.strokeStyle=C.ai;ctx.lineWidth=2.5;ctx.beginPath();if(mood==='tired'){ctx.moveTo(-6,-100);ctx.lineTo(6,-100);}else ctx.arc(0,-104,7,0.2,Math.PI-0.2);ctx.stroke();
  // antenna spark
  ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-136);ctx.lineTo(0,-150);ctx.stroke();
  ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?4:10;ctx.lineTo(Math.cos(a)*r,-156+Math.sin(a)*r);}ctx.closePath();ink(C.gold,2);
  ctx.restore();
}

// ----- town backdrop -----
const STARS=[];const BUILD=[];const ORBS=[];
(function(){const r=mulberry32(77);for(let i=0;i<90;i++)STARS.push([r()*W,r()*380,r()*1.8+0.6,r()*6]);
 let x=-20;while(x<W+40){const w=60+r()*90,h=140+r()*220;BUILD.push({x,w,h,roof:Math.floor(r()*3),win:Math.floor(r()*1000)});x+=w-6;}
 for(let i=0;i<26;i++)ORBS.push({x:r()*W,y:200+r()*360,c:[C.ai,C.gold,C.green,'#c48bff'][Math.floor(r()*4)],p:r()*6,r:5+r()*5});})();
let _neb=null;function nebula(){if(_neb)return _neb;_neb=document.createElement('canvas');_neb.width=W;_neb.height=H;const c=_neb.getContext('2d');const r=mulberry32(9);
  for(let k=0;k<7;k++){const x=r()*W,y=60+r()*300,rad=160+r()*220;const g=c.createRadialGradient(x,y,0,x,y,rad);const col=['120,80,220','60,140,255','230,90,180'][k%3];g.addColorStop(0,`rgba(${col},0.13)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,0,W,H);}return _neb;}
function drawSky(t=state.t,top='#0d1030',bot='#3b2a6b'){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.drawImage(nebula(),0,0);for(const s of STARS){const a=0.4+0.5*Math.abs(Math.sin(t*0.8+s[3]));ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.fillRect(s[0],s[1],s[2],s[2]);if(s[2]>2){ctx.globalAlpha=a*0.6;ctx.fillRect(s[0]-3,s[1]+s[2]/2-0.5,s[2]+6,1);ctx.fillRect(s[0]+s[2]/2-0.5,s[1]-3,1,s[2]+6);}}ctx.globalAlpha=1;
}
const _townCache={};
function townLayer(groundY){if(_townCache[groundY])return _townCache[groundY];const oc=document.createElement('canvas');oc.width=W;oc.height=H;const sv=ctx;ctx=oc.getContext('2d');
  // far skyline silhouette
  const fr=mulberry32(5);ctx.fillStyle='#1d1a4a';let fx=0;ctx.beginPath();ctx.moveTo(0,groundY);while(fx<W){const w=40+fr()*70,h=200+fr()*200;ctx.lineTo(fx,groundY-h);ctx.lineTo(fx+w,groundY-h);fx+=w;}ctx.lineTo(W,groundY);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(125,232,255,0.18)';for(let k=0;k<160;k++){ctx.fillRect(fr()*W,groundY-60-fr()*320,3,4);}
  // haze
  let g=ctx.createLinearGradient(0,groundY-260,0,groundY);g.addColorStop(0,'rgba(90,60,160,0)');g.addColorStop(1,'rgba(150,90,200,0.35)');ctx.fillStyle=g;ctx.fillRect(0,groundY-260,W,260);
  for(const b of BUILD){
    const y=groundY-b.h;ctx.beginPath();
    if(b.roof===1){ctx.moveTo(b.x,y);ctx.lineTo(b.x+b.w/2,y-30);ctx.lineTo(b.x+b.w,y);}
    ctx.rect(b.x,y,b.w,b.h);
    g=ctx.createLinearGradient(b.x,0,b.x+b.w,0);g.addColorStop(0,'#3a3780');g.addColorStop(0.18,'#302d6e');g.addColorStop(1,'#25235a');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();
    if(b.roof===2){rr(b.x+b.w*0.3,y-22,b.w*0.4,22,4);ink('#2c2a63',3);ctx.fillStyle=C.threat;ctx.fillRect(b.x+b.w*0.5-2,y-34,4,12);}
    // rim light on left edge
    ctx.fillStyle='rgba(180,160,255,0.25)';ctx.fillRect(b.x+2,y+2,4,b.h-4);
    const r=mulberry32(b.win);
    for(let wy=y+18;wy<groundY-30;wy+=34)for(let wx=b.x+12;wx<b.x+b.w-22;wx+=26){if(r()<0.55){const c=r()<0.5?'#ffd27a':'#7de8ff';ctx.save();ctx.shadowColor=c;ctx.shadowBlur=10;ctx.fillStyle=c;ctx.fillRect(wx,wy,12,16);ctx.restore();ctx.fillStyle='rgba(255,255,255,0.45)';ctx.fillRect(wx+1,wy+1,4,5);ctx.fillStyle='rgba(20,17,43,0.35)';ctx.fillRect(wx,wy+8,12,2);}else{ctx.fillStyle='rgba(10,8,30,0.45)';ctx.fillRect(wx,wy,12,16);}}
  }
  // street
  g=ctx.createLinearGradient(0,groundY,0,H);g.addColorStop(0,'#2a2763');g.addColorStop(1,'#141233');ctx.fillStyle=g;ctx.fillRect(0,groundY,W,H-groundY);
  ctx.fillStyle='#3b3885';ctx.fillRect(0,groundY,W,10);ctx.fillStyle=C.ink;ctx.fillRect(0,groundY+10,W,3);ctx.fillRect(0,groundY-1,W,3);
  ctx.fillStyle='rgba(255,210,63,0.5)';for(let x=20;x<W;x+=120)ctx.fillRect(x,groundY+44,60,6);
  // street lamps
  for(let x=90;x<W;x+=300){ctx.fillStyle=C.ink;ctx.fillRect(x-3,groundY-150,6,150);ctx.fillRect(x-3,groundY-150,26,6);
    g=ctx.createRadialGradient(x+22,groundY-138,2,x+22,groundY-60,140);g.addColorStop(0,'rgba(255,220,140,0.35)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x+14,groundY-140);ctx.lineTo(x+30,groundY-140);ctx.lineTo(x+110,groundY+10);ctx.lineTo(x-66,groundY+10);ctx.closePath();ctx.fill();
    ell(x+22,groundY-140,8,5);ctx.fillStyle='#ffe9b0';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke();}
  ctx=sv;_townCache[groundY]=oc;return oc;}
function moon(x,y,r){const g=ctx.createRadialGradient(x,y,r*0.6,x,y,r*3);g.addColorStop(0,'rgba(255,233,176,0.35)');g.addColorStop(1,'rgba(255,233,176,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3,0,7);ctx.fill();
  ell(x,y,r,r);ctx.fillStyle='#ffe9b0';ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='rgba(230,190,120,0.55)';ell(x-r*0.3,y-r*0.2,r*0.22,r*0.2);ctx.fill();ell(x+r*0.35,y+r*0.25,r*0.16,r*0.14);ctx.fill();ell(x+r*0.1,y-r*0.5,r*0.1,r*0.09);ctx.fill();ctx.fillStyle='rgba(200,150,90,0.25)';ell(x+r*0.35,y+r*0.1,r*0.9,r*1.05);ctx.fill();ctx.restore();}
function drawTown(t=state.t,groundY=600,orbs=true){
  drawSky(t);moon(1150,96,40);
  ctx.drawImage(townLayer(groundY),0,0);
  if(orbs)for(const o of ORBS){orb(o.x+Math.sin(t*0.7+o.p)*20,o.y+Math.cos(t+o.p)*10,o.r,o.c,1,t);}
}
