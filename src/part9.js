// ===== Update 10: sound mix. Buses (voice / sfx / music) into a compressor, ducking under the voice,
// voice lines never overlap, narration starts after the transition, louder background music everywhere. =====
(function(){
const MIX={ok:false};window.MIX=MIX;
function mix(){const a=audio();if(!a)return null;if(MIX.ok)return MIX;
  const comp=a.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=0.004;comp.release.value=0.22;
  const master=a.createGain();master.gain.value=0.95;master.connect(comp);comp.connect(a.destination);
  const mk=v=>{const g=a.createGain();g.gain.value=v;g.connect(master);return g;};
  MIX.master=master;MIX.voice=mk(1.3);MIX.sfx=mk(0.85);MIX.music=mk(1);MIX.ok=true;return MIX;}
// ---- synth voices now go through the sfx bus; harsh waves get a lowpass so they sit under the voice ----
tone=function(f,dur,type='square',vol=0.08,f2=null,delay=0){const a=audio();const m=mix();if(!a||!m||state.muted)return;const t=a.currentTime+delay;
  const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  let n=o;if(type==='square'||type==='sawtooth'){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;o.connect(lp);n=lp;}
  n.connect(g).connect(m.sfx);o.start(t);o.stop(t+dur+0.03);};
noise=function(dur,freq=1000,vol=0.1,type='bandpass',f2=null,delay=0){const a=audio();const m=mix();if(!a||!m||state.muted)return;const t=a.currentTime+delay;
  const s=a.createBufferSource();s.buffer=noiseBuf;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(freq,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(fl).connect(g).connect(m.sfx);s.start(t);s.stop(t+dur+0.03);};
// ---- friendlier effects (same names, so every call site picks them up) ----
Object.assign(SFX,{
  click:()=>{tone(880,0.05,'sine',0.07);tone(1320,0.04,'sine',0.03,null,0.02);},
  bad:()=>{tone(196,0.16,'triangle',0.13,165);tone(147,0.24,'triangle',0.11,123,0.11);},
  lose:()=>{[392,349,294,247].forEach((f,i)=>tone(f,0.32,'triangle',0.09,f*0.97,i*0.16));},
  buzz:()=>{tone(110,0.22,'triangle',0.08,98);noise(0.18,300,0.04,'lowpass');},
  lock:()=>{tone(165,0.18,'triangle',0.09,110);noise(0.12,500,0.05,'lowpass');},
  ting:()=>{tone(1318,0.2,'sine',0.06);tone(1976,0.26,'sine',0.035,null,0.06);},
  win:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,0.3,'triangle',0.09,null,i*0.11));tone(1568,0.5,'sine',0.04,null,0.45);},
  slash:()=>{noise(0.1,2500,0.1,'bandpass',7000);tone(1200,0.08,'sine',0.02,2400);},
});
Object.assign(SFX2,{
  cheer:()=>{for(let i=0;i<24;i++)noise(0.045,R(1300,2600),0.05,'bandpass',null,R(0,1.4));tone(1900,0.22,'sine',0.025,2700,0.25);tone(1900,0.26,'sine',0.025,2500,0.7);},
  murmur:()=>{for(let i=0;i<4;i++)noise(1.1,R(350,600),0.022,'bandpass',R(300,700),i*0.45);},
  drone:()=>{tone(220,1.2,'sine',0.025,260);tone(440,1.2,'sine',0.01,520);},
  motor:()=>{noise(1.4,220,0.05,'lowpass',380);tone(70,1.4,'triangle',0.04,95);},
  scratch:()=>{noise(0.12,2000,0.1,'bandpass',400);tone(600,0.14,'triangle',0.06,200);},
  dundun:()=>{tone(147,0.45,'triangle',0.1,140);tone(139,0.85,'triangle',0.1,123,0.5);},
  thunder:()=>{noise(0.12,2500,0.22,'highpass');noise(2.4,300,0.28,'lowpass',60,0.05);tone(55,1.6,'sine',0.12,32,0.08);},
  boom:()=>{tone(80,0.7,'sine',0.26,38);noise(0.4,180,0.16,'lowpass',60);},
  meow:()=>{tone(760,0.16,'sine',0.04,980);tone(980,0.28,'sine',0.035,620,0.14);},
});
// one sound of a kind per 60 ms, so fast loops (slashes, sobs, heels) don't pile up
for(const O of [SFX,SFX2])for(const k of Object.keys(O)){const f=O[k];let last=0;O[k]=function(...a){const n=performance.now();if(n-last<60)return;last=n;return f.apply(this,a);};}

// ---- voice: own bus, character lines wait for the narration (no talking over each other) ----
VOX.q=[];
VOX._start=function(b,vol,keep){const a=AC;const m=mix();if(a.state==='suspended')a.resume();const src=a.createBufferSource();src.buffer=b;const g=a.createGain();g.gain.value=vol;src.connect(g).connect(m?m.voice:a.destination);
  let when=a.currentTime+0.02;if(keep){const busy=[this.cur,...this.q].filter(h=>h&&!h.ended);if(busy.length)when=Math.max(when,Math.max(...busy.map(h=>h.end))+0.5);}
  src.start(when);const h={src,g,start:when,end:when+b.duration,stop(){try{src.stop();}catch(e){}},get ended(){return AC.currentTime>=this.end;},get paused(){return this.ended;}};
  if(keep)this.q.push(h);else this.cur=h;return h;};
const _stop=VOX.stop.bind(VOX);VOX.stop=function(){for(const h of this.q)h.stop();this.q=[];_stop();};
VOX.speaking=function(){const now=AC?AC.currentTime:0;const on=h=>h&&now>=h.start-0.05&&now<h.end;return on(this.cur)||this.q.some(on)||(window.speechSynthesis&&speechSynthesis.speaking);};

// ---- background music: louder, warmer, runs in every scene with a mood per scene, ducks under the voice ----
MUSIC.moods.focus={bpm:96,ch:[[220,262,330],[175,220,262],[262,330,392],[196,247,294]],arp:true};
MUSIC.want=null;MUSIC.base=1;
MUSIC.start=function(){const a=audio();const m=mix();if(!a||!m)return;if(!this.gain){this.lp=a.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=2600;this.gain=a.createGain();this.gain.gain.value=0;this.lp.connect(this.gain);this.gain.connect(m.music);}
  if(!this.on){this.on=true;this.next=a.currentTime+0.05;this.step=0;}};
MUSIC.stop=function(){};// keep playing between scenes; mood changes instead
MUSIC.note=function(f,t,d,type,v){const a=AC;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v*7,t+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g).connect(this.lp);o.start(t);o.stop(t+d+0.05);};
const _tick=MUSIC.tick.bind(MUSIC);
MUSIC.tick=function(){if(!this.on||!AC||!this.gain)return;if(state.muted){this.gain.gain.setTargetAtTime(0,AC.currentTime,0.05);this.next=Math.max(this.next,AC.currentTime);return;}
  if(this.want&&this.want!==this.mood&&this.step%8===0)this.mood=this.want;
  // run the original scheduler, then set our own level (it sets its own duck value first)
  _tick();const film=state.scene==='intro'||state.scene==='cut';const sp=VOX.speaking();const lvl=sp?0.22:(film?1:0.72)*this.base;this.gain.gain.setTargetAtTime(lvl,AC.currentTime,0.18);
  // effects step back while someone talks in the films, so words never get buried
  const m=mix();if(m)m.sfx.gain.setTargetAtTime(sp&&film?0.32:0.85,AC.currentTime,0.06);};
const SM={title:'happy',map:'calm',story:'calm',mg1:'focus',mg2:'tense',mg3:'happy',mg4:'epic',result:'happy',credits:'happy',finale:'epic'};
function moodNow(){if(state.scene==='intro')return null;if(state.scene==='cut'){const fi=scenes.cut.fi;return ['happy','tense','happy','calm','epic'][fi]||'calm';}return SM[state.scene]||'calm';}
['pointerdown','keydown','touchstart'].forEach(ev=>window.addEventListener(ev,()=>{if(audio())MUSIC.start();},{capture:true}));
const _render=render;render=function(){_render();const w=moodNow();if(w)MUSIC.want=w;MUSIC.tick();};

// ---- intro pacing: narration starts after the transition, character lines after it, short tail ----
const I=scenes.intro,LEAD=0.45,GAP=0.5,TAIL=1.1;
function chars(s){if(s._chs)return s._chs;const ids=[];for(const c of s.cues||[]){const m=String(c[1]).match(/VOX\.play\('(c_[a-z]+)'/);if(m)ids.push(m[1]);}return s._chs=ids;}
I.dur=function(i=this.i){const s=FILM[i];let t=LEAD+VOX.dur(s.vo);for(const c of chars(s))t+=GAP+VOX.dur(c);t+=TAIL;return Math.max(t,Math.min(s.min,t+1.0));};
I.begin=function(){const s=FILM[this.i];s._d=this.dur();this.fired=0;MUSIC.mood=s.music;MUSIC.want=s.music;this._vs=false;VOX.stop();};
const _upd=I.update;I.update=function(dt){if(!this._vs&&this.t+dt>=LEAD){this._vs=true;VOX.play(this.shot().vo);}_upd.call(this,dt);};
const _cap=drawTikCaption;drawTikCaption=function(sub,t,dur){if(state.scene==='intro'){t-=LEAD;if(t<0)return;}_cap(sub,t,dur);};
})();
