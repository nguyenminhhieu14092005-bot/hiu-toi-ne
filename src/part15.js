// ===== Update 15: phone & tablet support (touch wording, multi-touch crying, fullscreen + landscape, lighter shadows) =====
(function(){
const TOUCH=!!window.TOUCH;
// ---- keyboard hints become touch hints ----
const RULES=[
  [/ · Space: tiếp · M: tiếng/g,' · Chạm: tiếp'],[/Space \/ click: cảnh tiếp/g,'Chạm: cảnh tiếp'],[/Space: cảnh tiếp/g,'Chạm: cảnh tiếp'],
  [/Enter: tiếp · Esc: bỏ qua/g,'Chạm để xem tiếp'],[/ hoặc nhấn Enter để vào chơi/g,' để vào chơi'],
  [/Space: khóc · ←\/→ hoặc bấm khoang: trèo vách sang khoang bên · F: xả nước/g,'Giữ nút Khóc · chạm khoang bên để trèo vách · nút Xả nước'],
  [/Giữ Space \(hoặc nút Khóc\)/g,'Giữ nút Khóc'],[/([Bb])ấm ←\/→ hoặc bấm/g,'$1ấm'],[/Bấm F để xả nước/g,'Bấm nút Xả nước'],
  [/Giữ phím Space hoặc giữ nút này/g,'Giữ nút này'],[/Bấm phím [A-Z] hoặc nút này/g,'Bấm nút này'],[/Bấm nút này hoặc phím Space/g,'Bấm nút này'],
  [/Giữ Space hoặc giữ chuột/g,'Giữ ngón tay'],[/Giữ chuột và vuốt/g,'Giữ ngón tay và vuốt'],[/ · P: tạm dừng/g,''],
  [/ \(phím [^)]*\)/g,''],[/, phím [^)]*\)/g,')'],[/ · Space$/g,''],[/Bấm Q để/g,'Bấm nút Bạn bè feedback để'],[/Bấm chuột/g,'Chạm'],
];
const CACHE=new Map();
function tt(s){if(!TOUCH||typeof s!=='string')return s;let r=CACHE.get(s);if(r!==undefined)return r;r=s;for(const [a,b] of RULES)r=r.replace(a,b);CACHE.set(s,r);return r;}
window.touchText=tt;
if(TOUCH){
  const _txt=txt;txt=function(s,...a){return _txt(tt(s),...a);};
  const _txtS=txtS;txtS=function(s,...a){return _txtS(tt(s),...a);};
  const _txtO=txtO;txtO=function(s,...a){return _txtO(tt(s),...a);};
  const _wrap=wrap;wrap=function(s,...a){return _wrap(tt(s),...a);};
  const _wl=wrapLines;wrapLines=function(s,...a){return _wl(tt(s),...a);};
  const _chip=chip;chip=function(s,...a){s=tt(s);if(!s)return 0;return _chip(s,...a);};
  // key captions under buttons mean nothing on a phone
  const _btn=button;button=function(label,x,y,w,h,cb,opt={}){if(opt&&opt.key)opt=Object.assign({},opt,{key:null});return _btn(tt(label),x,y,w,h,cb,opt);};
}
// ---- touch pointers: no sticky hover, and crying keeps going while another finger climbs ----
let lastPid=null,lastType='mouse';
window.addEventListener('pointerdown',e=>{lastPid=e.pointerId;lastType=e.pointerType;},{capture:true});
window.addEventListener('pointerup',e=>{lastPid=e.pointerId;lastType=e.pointerType;},{capture:true});
window.addEventListener('pointercancel',e=>{lastPid=e.pointerId;},{capture:true});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){mouse.x=-99;mouse.y=-99;}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const DOWN={};window.addEventListener('pointerdown',e=>{try{DOWN[e.pointerId]=toLogical(e);}catch(_){}},{capture:true});
const M2=scenes.mg2;if(M2){const _pu=M2.pup;
  // only the finger that pressed "Giữ để khóc" stops the crying; a second finger can climb meanwhile
  M2.pup=function(x,y){const d=DOWN[lastPid];delete DOWN[lastPid];if(this.hold&&d&&!(d.x>40&&d.x<260&&d.y>612&&d.y<688)&&lastType==='touch')return;_pu.call(this,x,y);};}
// ---- fullscreen + landscape on the first tap, lighter shadows on phones ----
if(TOUCH){let asked=false;
  window.addEventListener('pointerdown',()=>{if(asked)return;asked=true;const el=document.documentElement;
    const rq=el.requestFullscreen||el.webkitRequestFullscreen;try{const p=rq&&rq.call(el,{navigationUI:'hide'});if(p&&p.then)p.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}},{capture:true});
  try{if(typeof E3D!=='undefined'&&E3D.r){E3D.r.shadowMap.type=E3D.T.PCFShadowMap;}}catch(e){}
  setTimeout(()=>{try{if(E3D.r)E3D.r.shadowMap.type=E3D.T.PCFShadowMap;}catch(e){}},500);}
// pause the mini-games when the phone locks or the tab is hidden
document.addEventListener('visibilitychange',()=>{if(document.hidden){const sc=scenes[state.scene];if(sc&&sc.realtime&&!sc.lost&&!sc.won)state.paused=true;try{if(AC&&AC.state==='running')AC.suspend();}catch(e){}}else{try{if(AC)AC.resume();}catch(e){}}});
})();
