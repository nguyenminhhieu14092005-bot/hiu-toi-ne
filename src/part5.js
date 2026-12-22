// ==================== INTRO FILM (Update 8) ====================
// VO_DATA / VO_DUR / VO_LINES are injected by build.py (empty when no voice files exist).
const VO_TXT={};(typeof VO_LINES!=='undefined'?VO_LINES:[]).forEach(l=>VO_TXT[l.id]=l);
const voClean=s=>s.replace(/\[[^\]]*\]/g,'').replace(/\s+/g,' ').trim();
// Voice lines play through WebAudio (decoded from the embedded mp3), which also works inside
// sandboxed previews where <audio> with data: URLs is blocked. <audio> stays as a fallback.
function b64buf(u){const s=atob(u.slice(u.indexOf(',')+1));const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer;}
const VOX={cur:null,utt:null,buf:{},pend:{},tok:0,
  has(id){return typeof VO_DATA!=='undefined'&&!!VO_DATA[id];},
  dur(id){if(typeof VO_DUR!=='undefined'&&VO_DUR[id])return VO_DUR[id];const l=VO_TXT[id];return l?voClean(l.text).length/13+0.6:0;},
  load(id){if(this.buf[id])return Promise.resolve(this.buf[id]);if(this.pend[id])return this.pend[id];const a=audio();if(!a||!this.has(id))return Promise.resolve(null);
    this.pend[id]=new Promise(res=>{try{const p=a.decodeAudioData(b64buf(VO_DATA[id]),b=>{this.buf[id]=b;res(b);},()=>res(null));if(p&&p.catch)p.catch(()=>res(null));}catch(e){res(null);}});return this.pend[id];},
  preload(){if(typeof VO_DATA==='undefined')return;Object.keys(VO_DATA).forEach(id=>this.load(id));},
  stop(){this.tok++;if(this.cur){try{this.cur.stop();}catch(e){}this.cur=null;}if(window.speechSynthesis)speechSynthesis.cancel();},
  _start(b,vol,keep){const a=AC;if(a.state==='suspended')a.resume();const src=a.createBufferSource();src.buffer=b;const g=a.createGain();g.gain.value=vol;src.connect(g).connect(a.destination);src.start();
    const h={src,g,end:a.currentTime+b.duration,stop(){src.stop();},get paused(){return AC.currentTime>=this.end;},get ended(){return AC.currentTime>=this.end;}};
    if(!keep)this.cur=h;else{const c=this.cur;if(c&&!c.ended){c.g.gain.setTargetAtTime(0.3,a.currentTime,0.05);c.g.gain.setTargetAtTime(1,a.currentTime+b.duration,0.08);}}return h;},
  play(id,{rate=1,pitch=1,vol=1,keep=false}={}){if(state.muted)return;if(!keep)this.stop();const tok=this.tok;
    if(this.has(id)&&audio()){if(this.buf[id]){this._start(this.buf[id],vol,keep);return;}
      this.load(id).then(b=>{if(this.tok!==tok||state.muted)return;if(b)this._start(b,vol,keep);else{const el=new Audio(VO_DATA[id]);el.volume=vol;el.play().catch(()=>{});}});return;}
    // fallback: the browser's own Vietnamese voice, if the computer has one
    const l=VO_TXT[id];if(!l||!window.speechSynthesis)return;const vs=speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang));if(!vs.length)return;
    const fem=/ngan|huyen|sarah|laura/i.test(l.voice||'');
    const nat=vs.filter(v=>/natural|online|neural/i.test(v.name));const pool=nat.length?nat:vs;
    const best=pool.find(v=>fem?/hoaimy|female|nữ/i.test(v.name):/namminh|male|nam/i.test(v.name))||pool[0];
    const u=new SpeechSynthesisUtterance(voClean(l.text));u.voice=best;u.lang=best.lang;u.rate=rate;u.pitch=pitch;u.volume=vol;speechSynthesis.speak(u);},
  speaking(){return (this.cur&&!this.cur.ended)||(window.speechSynthesis&&speechSynthesis.speaking);}
};
// unlock sound on the first click/key (needed by browsers and by embedded previews)
['pointerdown','keydown','touchstart'].forEach(ev=>window.addEventListener(ev,()=>{const a=audio();if(a&&a.state==='suspended')a.resume();VOX.preload();},{capture:true}));
if(window.speechSynthesis)speechSynthesis.getVoices();

// ----- extra sound effects (WebAudio synth) -----
const SFX2={
  whoosh:()=>noise(0.45,300,0.16,'bandpass',4000),
  whip:()=>{noise(0.25,6000,0.2,'bandpass',500);tone(900,0.2,'sine',0.03,200);},
  boom:()=>{tone(90,0.8,'sine',0.35,35);noise(0.5,200,0.25,'lowpass',60);},
  thunder:()=>{noise(0.15,3000,0.35,'highpass');noise(2.6,400,0.4,'lowpass',60,0.05);tone(55,1.8,'sawtooth',0.08,30,0.1);},
  scratch:()=>{tone(700,0.12,'sawtooth',0.12,180);tone(220,0.18,'sawtooth',0.1,900,0.12);noise(0.3,1500,0.12,'bandpass',300);},
  dundun:()=>{tone(147,0.5,'sawtooth',0.09,140);tone(139,0.9,'sawtooth',0.09,120,0.55);},
  chime:(n=0)=>{const f=[1046,1318,1568,2093][n%4];tone(f,0.6,'sine',0.07);tone(f*1.5,0.5,'sine',0.03,null,0.04);},
  shimmer:()=>{for(let i=0;i<6;i++)tone(1400+i*260,0.35,'sine',0.03,null,i*0.06);},
  bird:(d=0)=>{tone(2600,0.09,'sine',0.04,3800,d);tone(3000,0.08,'sine',0.035,2200,d+0.11);},
  wind:()=>noise(3,500,0.05,'lowpass',900),
  murmur:()=>{for(let i=0;i<5;i++)noise(1.2,R(500,900),0.035,'bandpass',R(400,1000),i*0.5);},
  type:(n=10)=>{for(let i=0;i<n;i++)noise(0.03,R(2500,4000),0.07,'highpass',null,i*R(0.06,0.11));},
  cash:()=>{tone(1568,0.08,'square',0.05);tone(2093,0.25,'sine',0.07,null,0.07);noise(0.15,5000,0.05,'highpass',null,0.05);},
  pop:()=>tone(500,0.1,'sine',0.08,1200),
  gong:()=>{tone(196,2.2,'sine',0.15,190);tone(392,1.6,'sine',0.05,385);noise(0.4,800,0.06,'bandpass',300);},
  choir:()=>{[262,330,392,523].forEach((f,i)=>{tone(f,2.6,'sine',0.045,null,i*0.08);tone(f*1.005,2.6,'triangle',0.02,null,i*0.08);});},
  rise:()=>tone(200,1.2,'sawtooth',0.05,1200),
  motor:()=>{tone(70,1.6,'sawtooth',0.05,110);noise(1.6,300,0.05,'lowpass',500);},
  drone:()=>{tone(180,1.4,'square',0.02,240);},
  meow:()=>tone(700,0.35,'triangle',0.05,450),
  cheer:()=>{noise(1.4,1200,0.08,'bandpass',2200);for(let i=0;i<4;i++)tone(R(500,800),0.2,'triangle',0.03,R(900,1200),i*0.12);},
};

// ----- background music: small chord loop that changes mood per shot -----
const MUSIC={next:0,step:0,mood:'calm',on:false,gain:null,
  moods:{calm:{bpm:92,ch:[[262,330,392],[220,262,330],[175,220,262],[196,247,294]],arp:true},
         tense:{bpm:70,ch:[[147,175,220],[139,165,208]],arp:false},
         epic:{bpm:100,ch:[[220,277,330],[175,220,262],[196,247,294],[165,208,247]],arp:true,drum:true},
         happy:{bpm:120,ch:[[262,330,392],[294,370,440],[330,392,494],[294,370,440]],arp:true,drum:true}},
  start(){this.on=true;const a=audio();if(!a)return;if(!this.gain){this.gain=a.createGain();this.gain.connect(a.destination);}this.gain.gain.value=0.5;this.next=a.currentTime+0.05;this.step=0;},
  stop(){this.on=false;},
  note(f,t,d,type,v){const a=AC;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g).connect(this.gain);o.start(t);o.stop(t+d+0.05);},
  tick(){if(!this.on||!AC||state.muted||!this.gain)return;const a=AC;const duck=VOX.speaking()?0.28:0.55;this.gain.gain.setTargetAtTime(duck,a.currentTime,0.15);
    const m=this.moods[this.mood],beat=60/m.bpm/2;while(this.next<a.currentTime+0.2){const t=this.next,st=this.step,ch=m.ch[Math.floor(st/8)%m.ch.length];
      if(st%8===0)ch.forEach(f=>{this.note(f/2,t,beat*8,'triangle',0.05);this.note(f,t,beat*8,'sine',0.03);});
      if(m.arp)this.note(ch[st%3]*2,t,beat*0.9,'triangle',0.035);
      if(m.drum&&st%4===0){this.note(70,t,0.25,'sine',0.25);}
      if(m.drum&&st%4===2){const s=a.createBufferSource();s.buffer=noiseBuf;const fl=a.createBiquadFilter();fl.type='highpass';fl.frequency.value=6000;const g=a.createGain();g.gain.setValueAtTime(0.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.08);s.connect(fl).connect(g).connect(this.gain);s.start(t);s.stop(t+0.1);}
      this.next+=beat;this.step++;}}
};

// ----- film helpers -----
function cam(x,y,z){ctx.translate(640,360);ctx.scale(z,z);ctx.translate(-x,-y);}
const TOWNFOLK=(()=>{const r=mulberry32(2026);const shirts=['#e85d75','#5b8cff','#ffb84d','#7ed957','#c48bff','#4dd4c6','#ff7aa8','#f2f2f2','#6b6bd6','#ffd23f'];const oc=[C.ai,C.green,C.gold,'#c48bff','#ff7aa8'];
  const a=[];const RV=[26,-34,22],RN=[9,9,8],RK=[0,0,0];for(let i=0;i<26;i++){const row=i%3,k=RK[row]++;/* one lane per row, one speed per lane: nobody walks through anybody */a.push({x:k*1500/RN[row]+row*55+(r()-0.5)*30-110,row,y:600+row*34+18,s:0.42+row*0.07,v:RV[row],shirt:shirts[Math.floor(r()*shirts.length)],hair:Math.floor(r()*7),hc:['#2b1d14','#111','#6b3b1f','#d9a441','#333'][Math.floor(r()*5)],oc:oc[Math.floor(r()*oc.length)],ph:r()*6});}
  return a.sort((p,q)=>p.row-q.row);})();
function walker(p,t,opt={}){const x=((p.x+p.v*t)%1500+1500)%1500-110,sw=Math.sin(t*6+p.ph)*0.5;const bob=Math.abs(Math.sin(t*6+p.ph))*3;
  // walk around someone standing in the crowd (opt.gap=[x,y]): lanes behind step back, lanes in front step forward
  let gy=0;if(opt.gap){const d=Math.abs(x-opt.gap[0]),k=d<150?0.5+0.5*Math.cos(Math.PI*d/150):0;gy=k*(p.y<opt.gap[1]?-44:46);}
  drawMate(x,p.y-bob+gy,p.s,{shirt:p.shirt,hair:p.hair,hc:p.hc},opt.mood||'happy',{flip:p.v<0,armL:sw,armR:-sw,walk:true});
  if(opt.orbs!==false)orb(x+(p.v<0?-50:50)*p.s*2,p.y-165*p.s-14+Math.sin(t*2+p.ph)*5,6+p.s*6,p.oc,opt.dim?0.35:1,t);return x;}
function drawCrowd(t,opt={}){for(const p of TOWNFOLK)walker(p,t,opt);}
function cloud(x,y,s,a=0.85){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#e9e4ff';[[0,0,60],[50,-18,48],[95,4,52],[45,14,58]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(x+dx*s,y+dy*s,r*s,0,7);ctx.fill();});ctx.restore();}
function bird(x,y,s,t){const f=Math.sin(t*12)*0.6;ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-14*s,y-8*s*f);ctx.quadraticCurveTo(x-6*s,y-4*s,x,y);ctx.quadraticCurveTo(x+6*s,y-4*s,x+14*s,y-8*s*f);ctx.stroke();ctx.lineCap='butt';}
function dawnSky(t,h=H){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a1450');g.addColorStop(0.55,'#6a3a8a');g.addColorStop(0.85,'#ff8a6a');g.addColorStop(1,'#ffc27a');ctx.fillStyle=g;ctx.fillRect(0,0,W,h);
  for(const s of STARS){ctx.globalAlpha=(0.3+0.5*Math.abs(Math.sin(t+s[3])))*0.7;ctx.fillStyle='#fff';ctx.fillRect(s[0],s[1]*0.6,s[2],s[2]);}ctx.globalAlpha=1;}
function spotlight(x,y,r,a=0.8){ctx.save();ctx.fillStyle=`rgba(4,3,14,${a})`;ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(x,y,r,0,7,true);ctx.fill();ctx.restore();}
function nameTag(x,y,s,label,col){scaled(x,y,s,()=>{font(20,900);const w=ctx.measureText(label).width+30;rr(-w/2,-20,w,40,20);pop(col);txt(label,0,7,20,C.ink,'center',900);});}
function sbubble(s,x,y,k,col='#fff'){if(k<=0.01)return;scaled(x,y,popIn(k,0,0.15),()=>bubble(s,0,0,col,20,'down'));}
function streaks(k,col='rgba(255,255,255,0.5)'){ctx.strokeStyle=col;ctx.lineWidth=3;for(let i=0;i<18;i++){const y=(i*53)%H,x=((i*397+k*3000)%1600)-160;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+220,y);ctx.stroke();}}
function screenMonitor(x,y,w,h,fn){rr(x,y,w,h,10);ink('#0a0c20',4);ctx.save();rr(x+8,y+8,w-16,h-16,6);ctx.clip();fn();ctx.restore();ctx.fillStyle=C.ink;ctx.fillRect(x+w/2-8,y+h,16,24);rr(x+w/2-40,y+h+22,80,10,4);ink('#2a2f66',3);}
function catDraw(x,y,s,t){scaled(x,y,s,()=>{ell(0,0,30,20);ink('#f2a65a',3);ell(26,-20,16,15);ink('#f2a65a',3);ctx.beginPath();ctx.moveTo(16,-30);ctx.lineTo(18,-44);ctx.lineTo(26,-33);ctx.moveTo(30,-33);ctx.lineTo(38,-44);ctx.lineTo(38,-28);ink('#f2a65a',2.5);
  ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-28,0);ctx.quadraticCurveTo(-50,-10+Math.sin(t*5)*12,-44,-34);ctx.stroke();ctx.lineCap='butt';ctx.fillStyle=C.ink;ell(22,-22,2,3);ctx.fill();ell(32,-22,2,3);ctx.fill();});}
function scroll2(x,y,k,lines){const w=560*ease(clamp(k,0,1));if(w<4)return;rr(x-w/2,y-90,w,180,10);gink('#fff4dc',3,false);ell(x-w/2,y,16,96);ink('#c8a060',3);ell(x+w/2,y,16,96);ink('#c8a060',3);
  if(k>0.9){ctx.save();ctx.globalAlpha=clamp((k-0.9)*10,0,1);lines.forEach((l,i)=>txt(l,x,y-40+i*42,24,C.ink,'center',900));ctx.restore();}}

// ----- the shots -----
const FILM=[
 {id:'sky',vo:'n1',tr:'fade',music:'calm',min:6,
  cues:[[0.2,()=>{SFX2.wind();SFX2.bird(0);SFX2.bird(0.5);}],[2,()=>SFX2.bird(0)],[3.2,()=>SFX2.whoosh()]],
  draw(p,t){const k=ease(clamp((p-0.35)/0.65,0,1));if(E3D.want()){const T=E3D.T;E3D.env('town',{cam:{pos:new T.Vector3(0,2.5+(1-k)*1.5,12+(1-k)*4),look:new T.Vector3(0,lerp(16,1.9,k),0),fov:lerp(50,38,k)}});
      for(let i=0;i<5;i++)bird(((t*80+i*70)%1500)-100,220+i*26+Math.sin(t*2+i)*8-k*200,0.9,t+i);}else{ctx.save();ctx.translate(0,-k*560);
    dawnSky(t,H+560);// sun + clouds
    const sg=ctx.createRadialGradient(900,900,20,900,900,320);sg.addColorStop(0,'rgba(255,230,160,0.9)');sg.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=sg;ctx.fillRect(500,500,800,800);ell(900,900,70,70);ctx.fillStyle='#ffe7a8';ctx.fill();
    for(let i=0;i<6;i++)cloud(((i*260+t*(14+i*4))%1600)-200,120+i*95,0.7+(i%3)*0.25,0.75);
    for(let i=0;i<5;i++)bird(((t*80+i*70)%1500)-100,220+i*26+Math.sin(t*2+i)*8,0.9,t+i);
    // AI sparkles drifting in the sky
    for(let i=0;i<14;i++){const x=(i*137+t*20)%W,y=80+(i*61)%420;ctx.globalAlpha=0.4+0.4*Math.sin(t*3+i);txt('✦',x,y,14+(i%3)*6,C.ai,'center',700);}ctx.globalAlpha=1;
    ctx.drawImage(townLayer(600),0,560);for(const o of ORBS)orb(o.x+Math.sin(t*0.7+o.p)*20,o.y+560+Math.cos(t+o.p)*10,o.r,o.c,1,t);
    ctx.restore();}
    // title card in the sky before the tilt
    const ta=clamp(1-Math.abs(p-0.18)/0.2,0,1);if(ta>0){ctx.globalAlpha=ta;const s=0.9+0.1*ta;scaled(640,300,s,()=>{txtO('HÍU TỚI NÈ',0,0,96,C.hieu,'center',12,900);txt('một câu chuyện về Minh Hiếu',0,52,24,'#fff','center',700);});ctx.globalAlpha=1;}}},
 {id:'town',vo:'n2',tr:'spin',music:'calm',min:7,
  cues:[[0.1,()=>SFX2.murmur()],[1.2,()=>SFX2.motor()],[2.6,()=>SFX2.drone()],[4,()=>SFX2.bird(0)]],
  draw(p,t){const z=1.3+p*0.15;ctx.save();cam(520+p*240,540,z);drawTown(t,600,false);
    // café + bánh mì cart
    if(E3D.on){E3D.standBox('cafe',110,500,170,100,'#7a4a2a',1.2,()=>E3D.tex(256,150,(w,h)=>{ctx.fillStyle='#7a4a2a';ctx.fillRect(0,0,w,h);ctx.fillStyle='#e8604c';ctx.fillRect(0,0,w,36);txt('CÀ PHÊ AI',w/2,90,30,C.gold,'center',900);}));}else{rr(110,500,170,100,8);gink('#7a4a2a',3);txt('CÀ PHÊ AI',195,532,18,C.gold,'center',900);}orb(250,470,9,C.green,1,t);
    if(E3D.on){E3D.standBox('cart',860,540,120,66,'#e8c36a',0.8,()=>E3D.tex(200,110,(w,h)=>{ctx.fillStyle='#e8c36a';ctx.fillRect(0,0,w,h);txt('BÁNH MÌ',w/2,66,30,C.ink,'center',900);}));}else{rr(860,540,120,60,10);gink('#e8c36a',3);txt('BÁNH MÌ',920,575,16,C.ink,'center',900);ell(880,606,10,10);ink(C.ink,2);ell(960,606,10,10);ink(C.ink,2);}drawMate(1000,600,0.5,{shirt:'#ff7aa8',hair:1,hc:'#2b1d14'},'happy',{armL:-0.8});orb(1030,515,8,C.gold,1,t);
    drawCrowd(t);
    // xe ôm passing
    {const x=-200+((t*260)%1800);ctx.save();ctx.translate(x,700);rr(-50,-40,100,26,10);ink('#3a8f5a',3);ell(-36,-6,16,16);ink(C.ink,3);ell(36,-6,16,16);ink(C.ink,3);drawMate(-4,-30,0.42,{shirt:'#3a8f5a',hair:6,hc:'#3a8f5a'},'happy',{armR:-1.2});ctx.restore();orb(x+40,610,9,C.ai,1,t);}
    // delivery drone
    {const x=1500-((t*150)%1800),y=200+Math.sin(t*3)*14;ctx.fillStyle=C.ink;ctx.fillRect(x-40,y-4,80,8);[-40,40].forEach(d=>{ell(x+d,y-8,22,4);ctx.fillStyle='rgba(200,220,255,0.6)';ctx.fill();});rr(x-14,y+4,28,24,4);gink('#c8a060',3);ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+4);ctx.lineTo(x,y);ctx.stroke();}
    ctx.restore();
    if(p>0.45)sbubble('AI ơi, đặt giúp ly cà phê!',330,230,p-0.45);if(p>0.62)sbubble('Tới đâu rồi AI?',960,200,p-0.62);}},
 {id:'three',vo:'n3',tr:'zoom',focus:[640,520],music:'calm',min:5,
  cues:[[0.3,()=>SFX2.rise()],[1.4,()=>{SFX2.pop();}],[1.9,()=>SFX2.pop()],[2.4,()=>SFX2.pop()],[3.75,()=>SFX2.boom()]],
  draw(p,t){drawTown(t,600,false);ctx.save();ctx.globalAlpha=0.5;drawCrowd(t,{orbs:false});ctx.restore();ctx.fillStyle='rgba(8,6,24,0.45)';ctx.fillRect(0,0,W,H);
    const pos=[[330,'Chị Marketer',C.green,drawMarketer],[640,'Anh Developer',C.ai,drawDev],[950,'Thầy bói',C.gold,drawFortune]];
    pos.forEach(([x,label,col,fn],i)=>{const k=popIn(p,0.2+i*0.12,0.32+i*0.12);if(k<=0)return;const g=ctx.createRadialGradient(x,420,10,x,420,200);g.addColorStop(0,'rgba(255,240,200,0.35)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.fillRect(x-220,100,440,520);
      scaled(x,590,0.6+0.4*k,()=>fn(0,0,1.4));nameTag(x,210,k,label,col);});
    if(p>0.55){const k=popIn(p,0.55,0.7);scaled(640,110,k,()=>txtO('NỔI TIẾNG NHẤT THỊ TRẤN',0,0,40,C.gold,'center',8,900));}}},
 {id:'mkt',vo:'n4',tr:'iris',focus:[330,450],music:'happy',min:6,
  cues:[[0.6,()=>{SFX.click();VOX.play('c_mkt',{keep:true,vol:0.9,pitch:1.3});}],[1.4,()=>SFX2.whoosh()],[2.4,()=>SFX2.cash()],[3,()=>SFX2.cash()],[3.6,()=>SFX2.cash()],[4.4,()=>SFX2.cheer()]],
  draw(p,t){ctx.drawImage(officeBg(),0,0);desk(80,560,560);
    screenMonitor(700,90,520,330,()=>{ctx.fillStyle='#0c1636';ctx.fillRect(700,90,520,330);const nodes=[[770,180,'Post'],[900,150,'Email'],[1040,190,'Ads'],[1140,300,'Sale'],[960,330,'Report']];
      ctx.strokeStyle=C.ai;ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.lineDashOffset=-t*50;ctx.beginPath();nodes.forEach((n,i)=>i?ctx.lineTo(n[0],n[1]):ctx.moveTo(n[0],n[1]));ctx.stroke();ctx.setLineDash([]);
      nodes.forEach((n,i)=>{const on=p>0.2+i*0.1;rr(n[0]-46,n[1]-20,92,40,10);ink(on?(i%2?C.ai:C.green):'#2a2f66',3);txt(n[2],n[0],n[1]+7,17,on?C.ink:'#8a8fb3','center',800);});
      txt('AI Agent: tự chạy chiến dịch',720,120,16,C.green,'left',800);});
    // big red button
    const pr=p>0.08&&p<0.16;rr(420,520+(pr?6:0),90,34,10);gink(C.threat,3);txt('CHẠY',465,543+(pr?6:0),16,'#fff','center',900);
    drawMarketer(300,680,1.5);
    // coworkers cheering in the back
    [[760,'#ffb84d',3],[600,'#4dd4c6',1]].forEach(([x,c,h],i)=>{const j=p>0.65?Math.abs(Math.sin(t*8+i))*14:0;drawMate(x,700-j,0.95,{shirt:c,hair:h,hc:'#2b1d14',style:MATE_STYLES[i?9:3]},'happy',{armL:p>0.65?2.6:0.2,armR:p>0.65?-2.6:-0.2});});
    // orders popping
    [0.4,0.5,0.6,0.7].forEach((a,i)=>{const k=clamp((p-a)*5,0,1);if(k<=0)return;ctx.globalAlpha=1-clamp((p-a-0.25)*4,0,1);chip(`+${(i+1)*100} triệu`,960+i*20,470-k*60-i*36,C.ink,C.gold,18);ctx.globalAlpha=1;});
    sbubble('Chạy chiến dịch thôi!',300,300,p-0.1,C.green);
    if(p>0.75)for(let i=0;i<20;i++){const x=(i*71+t*30)%W,y=((t*200+i*53)%800)-60;ctx.fillStyle=[C.gold,C.ai,C.threat,C.green][i%4];ctx.fillRect(x,y,8,12);}}},
 {id:'dev',vo:'n5',tr:'whip',music:'happy',min:6,
  cues:[[0.3,()=>SFX2.type(14)],[2,()=>SFX2.type(6)],[2.8,()=>SFX2.chime(2)],[3.6,()=>{VOX.play('c_dev',{keep:true,vol:0.9,pitch:0.9});}],[4.4,()=>SFX2.meow()]],
  draw(p,t){brightRoom(t);
    desk(60,560,1160);
    screenMonitor(120,170,330,220,()=>{ctx.fillStyle='#050814';ctx.fillRect(120,170,330,220);const cmd='> claude "chạy KPI quý này"';const n=Math.floor(clamp(p*2.2,0,1)*cmd.length);txt(cmd.slice(0,n)+(Math.floor(t*3)%2?'▌':''),136,206,16,C.green,'left',700);
      if(p>0.45){txt('✓ đọc dữ liệu',136,240,15,'#9aa0c8','left',600);}if(p>0.55){txt('✓ dựng báo cáo',136,266,15,'#9aa0c8','left',600);}if(p>0.62){txt('✓ KPI vượt 140%',136,292,15,C.gold,'left',800);}});
    screenMonitor(480,120,360,260,()=>{ctx.fillStyle='#0b1230';ctx.fillRect(480,120,360,260);txt('KPI',500,150,20,C.gold,'left',900);for(let i=0;i<6;i++){const h=30+i*30*ease(clamp((p-0.45)*2.2,0,1));rr(510+i*52,360-h,34,h,5);ink(i===5?C.gold:C.ai,2.5);}});
    screenMonitor(870,170,300,220,()=>{ctx.fillStyle='#0c1636';ctx.fillRect(870,170,300,220);txt('Chat với sếp',886,200,15,C.text,'left',800);if(p>0.66){rr(886,220,250,40,10);ink('#2e3672',2);txt('Sếp: Làm thêm task này nha',900,246,15,C.text,'left',700);}if(p>0.76){rr(886,268,250,40,10);ink('#2e3672',2);txt('Sếp: Thêm cái này nữa!',900,294,15,C.threat,'left',700);}});
    drawDev(330,680,1.45);catDraw(1080,548,0.9,t);
    // coffee steam
    rr(700,522,40,38,8);gink('#e8604c',3);ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(744,540,10,-1.3,1.3);ctx.stroke();ctx.strokeStyle='#e8604c';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#5a3418';ctx.fillRect(704,524,32,6);for(let i=0;i<3;i++){ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(712+i*8,516);ctx.quadraticCurveTo(704+i*8+Math.sin(t*3+i)*8,490,714+i*8,470);ctx.stroke();}
    // the boss nodding through the door
    {ctx.save();ctx.translate(1125,705);drawMate(0,0,1.0,{shirt:'#2a2f66',hair:4,hc:'#555',style:MATE_STYLES[7]},'happy',{armR:-2.2});ctx.restore();if(p>0.7){const k=popIn(p,0.7,0.8);scaled(1150,360,k,()=>{rr(-60,-40,120,80,8);gink('#fff',3);for(let j=0;j<4;j++){ctx.fillStyle='#9aa3cc';ctx.fillRect(-44,-26+j*16,88-j*10,6);}});sbubble('Làm thêm nhé!',1120,470,p-0.72,C.threat);}}
    sbubble('Deploy! Xong!',380,330,p-0.6,C.ai);}},
 {id:'fortune',vo:'n6',tr:'whip',music:'calm',min:6,
  cues:[[0.2,()=>SFX2.shimmer()],[1.6,()=>SFX2.gong()],[2.8,()=>{VOX.play('c_fortune',{keep:true,vol:0.9,pitch:0.7,rate:0.9});}],[4.2,()=>SFX2.cheer()]],
  draw(p,t){if(E3D.want()){E3D.env('tent');}else{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#9b4fd8');g.addColorStop(1,'#ff86b8');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
    // tent drapes
    if(!E3D.on)for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#ff5fa2':'#e8408a';ctx.beginPath();ctx.moveTo(i*170-20,0);ctx.quadraticCurveTo(i*170+60,80,i*170+150,0);ctx.lineTo(i*170+150,0);ctx.fill();}
    if(!E3D.on)for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t*0.3;txt('✦',560+Math.cos(a)*300,330+Math.sin(a)*200,20,C.gold,'center',700);}
    if(E3D.on){E3D.standBox('table',380,520,360,200,'#a0582a',1.4);}else{rr(380,520,360,40,8);gink('#b0622e',3);ctx.fillStyle='#8a4a22';ctx.fillRect(400,560,320,160);}
    // crystal ball with AI swirl
    rr(500,532,120,22,8);gink('#6a3a1c',3);rr(518,516,84,22,8);gink('#8a5a32',3);ctx.beginPath();ctx.ellipse(560,520,46,12,0,0,7);ctx.fillStyle='#2b2e3a';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
    ell(560,470,70,70);const cg=ctx.createRadialGradient(540,450,10,560,470,70);cg.addColorStop(0,'#bff6ff');cg.addColorStop(1,'#3d60c0');ctx.fillStyle=cg;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.stroke();
    for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(61,224,255,${0.7-i*0.2})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(560,470,20+i*14,t*3+i,t*3+i+2.5);ctx.stroke();}txt('AI',560,478,22,C.ink,'center',900);
    drawFortune(300,660,1.4);
    // the engaged couple, plus a queue behind them
    {const clap=p>0.7?Math.sin(t*16):0;
     drawMate(820,640,0.95,{shirt:'#2a2f66',hair:0,hc:'#2b1d14',style:MATE_STYLES[11]},p>0.7?'happy':'neutral',{flip:true,armL:p>0.7?2.5+clap*0.3:0.2,armR:p>0.7?-2.5-clap*0.3:-0.2});
     drawMate(985,640,0.95,{shirt:'#ffffff',hair:5,hc:'#2b1d14',style:MATE_STYLES[12]},p>0.7?'happy':'neutral',{flip:true,armL:p>0.7?2.5-clap*0.3:0.2,armR:p>0.7?-2.5+clap*0.3:-0.2});
     txt('♥',902,470+Math.sin(t*4)*6,30,C.threat,'center',900);if(p<0.7){rr(842,600,120,26,8);gink(C.gold,2);txt('sắp cưới',902,619,14,C.ink,'center',900);}
     [[1115,'#7ed957',2],[1205,'#e85d75',5]].forEach(([x,c,h],i)=>{const bob=Math.sin(t*3+i)*3;drawMate(x,640+bob,0.8,{shirt:c,hair:h,hc:'#2b1d14',style:MATE_STYLES[i?1:13]},'happy',{flip:true});});}
    // horoscope card
    {const k=popIn(p,0.3,0.45);scaled(640,220,k,()=>{rr(-150,-90,300,180,16);pnl(4,C.gold);txt('Lá số đôi vợ chồng',0,-50,22,C.gold,'center',900);txt('Hợp nhau: 100%',0,-12,18,C.text,'center',700);txt('Tài lộc: dư dả',0,18,18,C.text,'center',700);txt('Độ chuẩn: 99,9%',0,50,18,C.ai,'center',900);});}
    sbubble('Lá số này đẹp lắm nha!',300,300,p-0.45,C.gold);if(p>0.72)sbubble('Chuẩn quá trời!',910,420,p-0.72);}},
 {id:'hieu',vo:'n7',tr:'zoom',focus:[640,360],music:'tense',min:7,
  cues:[[0.2,()=>SFX2.murmur()],[1.6,()=>{SFX2.scratch();}],[2,()=>SFX2.dundun()],[3.2,()=>VOX.play('c_crowd',{keep:true,vol:0.8,pitch:1.4})],[5,()=>VOX.play('c_hieu',{keep:true,vol:0.9,pitch:1.1})]],
  draw(p,t){const fr=p<0.24?t:0.24*this._d;const k=ease(clamp((p-0.26)*2.2,0,1));
    ctx.save();cam(lerp(640,640,k),lerp(540,560,k),lerp(1.3,2.3,k));
    drawTown(fr,600,false);drawCrowd(fr,{mood:p>0.3?'confused':'happy',gap:[640,672]});
    drawHieu(640,672,0.75,'confused');orb(706,520,8,C.grey,0,t);
    ctx.restore();
    if(p>=0.24){ctx.fillStyle='rgba(40,30,70,0.3)';ctx.fillRect(0,0,W,H);spotlight(640,470,lerp(900,260,k),0.6*k);
      if(p>0.42){sbubble('Ủa?',330,300,p-0.42);sbubble('Ủa?',950,320,p-0.46);}
      if(p>0.6){const q=popIn(p,0.6,0.72);scaled(820,250,q,()=>txtO('?',0,0,90,C.gold,'center',10,900));}
      if(p>0.7)sbubble('Ơ... AI dùng sao ta?',640,150,p-0.7,C.hieu);}
    if(p>0.24&&p<0.3){ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(0,0,W,H);}}},
 {id:'thunder',vo:'n8',tr:'flash',music:'epic',min:6.5,
  cues:[[0.05,()=>{SFX2.thunder();FILMFX.shake=14;FILMFX.flash=1;}],[1.6,()=>{SFX2.thunder();FILMFX.flash=0.8;FILMFX.shake=8;}],[2.2,()=>SFX2.choir()],[3.6,()=>SFX2.boom()]],
  draw(p,t){if(E3D.want()){E3D.env('town',{storm:1});}else{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05040f');g.addColorStop(1,'#2a1f4a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(let i=0;i<10;i++){const x=((i*170+t*(10+i*3))%1700)-250;ctx.save();ctx.filter='none';cloud(x,40+(i%3)*40,1.1+(i%2)*0.3,0.9);ctx.restore();}ctx.fillStyle='rgba(30,26,60,0.55)';ctx.fillRect(0,0,W,200);}
    if(Math.sin(t*9)>0.95||(p>0.24&&p<0.27)){ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();let x=R(300,980),y=0;ctx.moveTo(x,y);while(y<420){x+=R(-50,50);y+=R(30,60);ctx.lineTo(x,y);}ctx.stroke();}
    const d=ease(clamp((p-0.04)*1.8,0,1));
    for(let i=0;i<14;i++){ctx.globalAlpha=0.12*d;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(640,-40);ctx.lineTo(i*100-40,H);ctx.lineTo(i*100+10,H);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;
    drawDeity(380,400-(1-d)*520,1.5,'astra');drawDeity(900,400-(1-d)*520,1.5,'fable');
    if(d>0.8){ctx.globalAlpha=(d-0.8)*5;txtO('ChatGPT Astra 6',380,450,26,'#9ff5e0','center',6);txtO('Claude Fable 5.2',900,450,26,'#ffd0a8','center',6);ctx.globalAlpha=1;}
    drawHieu(640,610,0.8,'confused');}},
 {id:'decree',vo:'n9',tr:'spin',music:'epic',min:8,
  cues:[[0.3,()=>SFX2.whoosh()],[1.2,()=>SFX2.chime(0)],[2.4,()=>SFX2.chime(1)],[3.6,()=>SFX2.chime(2)],[4.8,()=>SFX2.chime(3)],[6,()=>SFX2.shimmer()]],
  draw(p,t){drawSky(t,'#0a0820','#2a1f5a');for(let i=0;i<14;i++){ctx.globalAlpha=0.12;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(640,-40);ctx.lineTo(i*100-40,H);ctx.lineTo(i*100+10,H);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;
    drawDeity(170,500,1.1,'astra');drawDeity(1110,500,1.1,'fable');
    scroll2(640,200,clamp(p*2.5,0,1),['Vượt qua các trauma','trong quá khứ','Lĩnh hội kỹ năng dùng AI']);
    for(let i=0;i<4;i++){const k=ease(clamp((p-0.15-i*0.15)*3,0,1));const tx=[300,520,760,980][i],ty=420;const x=lerp(640,tx,k),y=lerp(330,ty,k);shard(x,y,22,FRAGS[i].col,k>0);
      if(k>=1){ctx.globalAlpha=clamp((p-0.3-i*0.15)*4,0,1);txt(FRAGS[i].title.split('·')[1].trim(),tx,ty+50,15,FRAGS[i].col,'center',900);ctx.globalAlpha=1;}}
    drawHieu(640,615,0.8,p>0.8?'happy':'confused');}},
 {id:'you',vo:'n10',tr:'flash',music:'epic',min:6.5,
  cues:[[0.1,()=>{SFX2.boom();FILMFX.shake=10;}],[1.6,()=>SFX2.whoosh()],[3.4,()=>SFX2.cheer()]],
  draw(p,t){const z=1.15-0.15*ease(clamp(p*2,0,1));ctx.save();cam(640,360,z);INTRO_YOU.draw(p);ctx.restore();}},
 {id:'go',vo:'n11',tr:'iris',focus:[640,400],music:'happy',min:4.5,
  cues:[[0.6,()=>VOX.play('c_start',{keep:true,vol:0.9,pitch:1.1})],[1.4,()=>{SFX2.boom();SFX.win();}]],
  draw(p,t){drawTown(t);drawCrowd(t);drawHieu(640,600,1.5,'happy',{armR:-2.6});orb(770,330,12,p>0.3?C.ai:C.grey,p>0.3?1:0,t);
    const s=ease(clamp((p-0.25)*2.5,0,1));scaled(640,220,s,()=>txtO('BẮT ĐẦU!',0,0,84,C.hieu,'center',12,900));
    if(p>0.3)for(let i=0;i<26;i++){const x=(i*49+t*40)%W,y=((t*240+i*61)%800)-60;ctx.fillStyle=[C.gold,C.ai,C.threat,C.green][i%4];ctx.fillRect(x,y,8,12);}}},
];
const FILMFX={shake:0,flash:0,punch:0};
const INTRO_YOU=INTRO[6];// "Là bạn đó!" scene kept from the old intro
FILM.forEach(s=>{s.sub=VO_TXT[s.vo]?voClean(VO_TXT[s.vo].text).replace(/AI V[ií]p Pro/,'AI Vip Pr0'):'';});

scenes.intro={
  enter(){this.i=0;this.t=0;this.snap=null;this.fired=0;this.trT=0;MUSIC.start();this.begin();},
  dur(i=this.i){const s=FILM[i];return Math.max(s.min,VOX.dur(s.vo)+1.0);},
  begin(){const s=FILM[this.i];s._d=this.dur();this.fired=0;MUSIC.mood=s.music;VOX.play(s.vo);},
  shot(){return FILM[this.i];},
  update(dt){if(state.muted&&VOX.speaking())VOX.stop();this.t+=dt;if(this.trT>0)this.trT-=dt;MUSIC.tick();if(FILMFX.shake>0)FILMFX.shake=Math.max(0,FILMFX.shake-dt*30);if(FILMFX.flash>0)FILMFX.flash=Math.max(0,FILMFX.flash-dt*2.5);if(FILMFX.punch>0)FILMFX.punch=Math.max(0,FILMFX.punch-dt*5);
    const s=this.shot();const cues=s.cues||[];while(this.fired<cues.length&&this.t>=cues[this.fired][0]){cues[this.fired][1]();this.fired++;}
    if(this.t>=s._d)this.next();},
  capture(){// render the current shot (no UI) into an offscreen canvas for the transition
    const oc=this._oc||(this._oc=document.createElement('canvas'));oc.width=W;oc.height=H;const sv=ctx;ctx=oc.getContext('2d');ctx.save();try{this.shot().draw(clamp(this.t/this.shot()._d,0,1),state.t);}catch(e){}ctx.restore();ctx=sv;this.snap=oc;},
  go(i){if(i<0)return;if(i>=FILM.length){this.end();return;}this.capture();this.i=i;this.t=0;this.trT=0.6;const tr=FILM[i].tr;if(tr==='whip')SFX2.whip();if(tr==='zoom'||tr==='spin')SFX2.whoosh();FILMFX.punch=1;this.begin();},
  next(){this.go(this.i+1);},
  prev(){if(this.i>0)this.go(this.i-1);},
  end(){VOX.stop();MUSIC.stop();go('map');},
  draw(){
    const s=this.shot(),p=clamp(this.t/s._d,0,1),k=1-clamp(this.trT/0.6,0,1),tr=s.tr;
    ctx.save();if(FILMFX.shake>0)ctx.translate(R(-1,1)*FILMFX.shake,R(-1,1)*FILMFX.shake);if(FILMFX.punch>0){const z=1+0.1*ease(FILMFX.punch);ctx.translate(640,360);ctx.scale(z,z);ctx.translate(-640,-360);}
    if(this.trT>0&&this.snap&&tr==='whip'){const e=ease(k);ctx.save();ctx.translate(-e*W,0);for(let q=4;q>=1;q--){ctx.globalAlpha=0.18;ctx.drawImage(this.snap,q*40,0);}ctx.globalAlpha=1;ctx.drawImage(this.snap,0,0);ctx.restore();ctx.save();ctx.translate((1-e)*W,0);s.draw(p,state.t);ctx.restore();streaks(k);}
    else{ctx.save();s.draw(p,state.t);ctx.restore();
      if(this.trT>0&&this.snap){const f=s.focus||[640,360];
        if(tr==='fade'){ctx.globalAlpha=1-k;ctx.drawImage(this.snap,0,0);ctx.globalAlpha=1;}
        if(tr==='zoom'){zoomBlur(this.snap,f[0],f[1],1+k*2.5,0.6*k+0.1,1-ease(k));}
        if(tr==='spin'){zoomBlur(this.snap,640,360,1+k*1.8,0.5,1-ease(k),k*0.5);}
        if(tr==='iris'){const r=k<0.5?lerp(900,0,k*2):0;if(k<0.5){ctx.save();ctx.beginPath();ctx.arc(f[0],f[1],Math.max(1,r),0,7);ctx.clip();ctx.drawImage(this.snap,0,0);ctx.restore();ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(f[0],f[1],Math.max(1,r),0,7,true);ctx.fill();}
          else{const r2=lerp(0,900,(k-0.5)*2);ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(640,360,Math.max(1,r2),0,7,true);ctx.fill();}}
        if(tr==='flash'){ctx.fillStyle=`rgba(255,255,255,${1-k})`;ctx.fillRect(0,0,W,H);}}}
    ctx.restore();
    if(FILMFX.flash>0){ctx.fillStyle=`rgba(255,255,255,${FILMFX.flash*0.8})`;ctx.fillRect(0,0,W,H);}
    drawTikCaption(s.sub,this.t,VOX.dur(s.vo));
    // progress
    let tot=0,el=0;FILM.forEach((f,j)=>{const d=this.dur(j);tot+=d;if(j<this.i)el+=d;});el+=this.t;ctx.fillStyle='rgba(255,255,255,0.15)';ctx.fillRect(0,H-6,W,6);ctx.fillStyle=C.hieu;ctx.fillRect(0,H-6,W*el/tot,6);
    rr(20,10,260,30,15);ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fill();txt(`${this.i+1}/${FILM.length} · ${Math.ceil(tot-el)}s · Space: tiếp · M: tiếng`,36,31,14,'#fff','left',700);
    button('Bỏ qua intro',1080,6,180,36,()=>{SFX.click();this.end();},{size:16});
    if(this.i>0)button('‹ Cảnh trước',900,6,160,36,()=>{SFX.click();this.prev();},{size:16,color:C.panel2,tc:C.text});
  },
  key(k){if(k===' '||k==='Enter'||k==='ArrowRight')this.next();if(k==='ArrowLeft')this.prev();if(k==='Escape')this.end();},
  pdown(){this.next();}
};
