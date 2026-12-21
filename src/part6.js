// ==================== STYLE PACK: bright "blocky town" look (Update 9) ====================
// Loaded last. Function declarations here replace the earlier ones of the same name,
// so every scene (intro, map, mini-games, ending) picks up the new look.

// ----- shared block shading -----
function hexOk(c){return typeof c==='string'&&c[0]==='#'&&c.length===7;}
function lit(c,k){return hexOk(c)?tint(c,k):c;}
// a box that reads as a lit 3D block: light left face, darker right face, thin dark edge
function blk(x,y,w,h,col,r=4,edge=2){
  rr(x,y,w,h,r);ctx.fillStyle=col;ctx.fill();
  ctx.save();ctx.clip();
  ctx.fillStyle='rgba(255,255,255,0.22)';ctx.fillRect(x,y,Math.max(3,w*0.22),h);
  ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(x+w-Math.max(3,w*0.2),y,Math.max(3,w*0.2),h);
  ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(x,y,w,Math.min(4,h*0.12));
  ctx.restore();
  if(edge){rr(x,y,w,h,r);ctx.lineWidth=edge;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.stroke();}
}

// ----- blocky characters -----
function body(o){
  const sh=o.shirt;
  if(o.robe){
    ctx.beginPath();ctx.moveTo(-26,-104);ctx.lineTo(-34,0);ctx.lineTo(34,0);ctx.lineTo(26,-104);ctx.closePath();ctx.fillStyle=sh;ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.2)';ctx.fillRect(-36,-110,14,112);ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(20,-110,16,112);ctx.restore();
    ctx.beginPath();ctx.moveTo(-26,-104);ctx.lineTo(-34,0);ctx.lineTo(34,0);ctx.lineTo(26,-104);ctx.closePath();ctx.lineWidth=2;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.stroke();
  } else if(o.sit){
    blk(-22,-60,44,16,o.pants,3);
    blk(-22,-50,20,44,o.pants,3);blk(2,-50,20,44,o.pants,3);
    blk(-23,-10,22,10,o.shoe||'#2a2638',3);blk(1,-10,22,10,o.shoe||'#2a2638',3);
  } else {
    if(o.skirt){
      blk(-16,-40,12,38,C.skin,3);blk(4,-40,12,38,C.skin,3);
      ctx.beginPath();ctx.moveTo(-23,-62);ctx.lineTo(-27,-34);ctx.lineTo(27,-34);ctx.lineTo(23,-62);ctx.closePath();ctx.fillStyle=o.pants;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.stroke();
    } else {
      blk(-23,-60,22,60,o.pants,3);blk(1,-60,22,60,o.pants,3);
    }
    if(o.heels){blk(-22,-7,18,7,C.threatD,2);blk(4,-7,18,7,C.threatD,2);}
    else {blk(-24,-9,23,9,o.shoe||'#2a2638',2);blk(1,-9,23,9,o.shoe||'#2a2638',2);}
  }
  const tb=o.sit?-48:-56;
  blk(-24,-112,48,112+tb,sh,5);
  // belt line
  if(!o.robe){ctx.fillStyle='rgba(0,0,0,0.22)';ctx.fillRect(-23,tb-7,46,5);}
  arm(-31,-108,o.armL??0.12,sh,o);arm(31,-108,o.armR??-0.12,sh,o);
}
function arm(x,y,a,col,o){ctx.save();ctx.translate(x,y);ctx.rotate(a);blk(-7,-2,14,40,col,3);blk(-7,36,14,16,o.hand||C.skin,3);ctx.restore();}
function head(o){
  const hy=-134;
  if(o.hood){blk(-30,hy-24,60,56,o.hood,16);}
  // neck
  ctx.fillStyle=C.skinD;ctx.fillRect(-8,-116,16,6);
  // the head: a soft cylinder seen from the front
  rr(-25,hy-26,50,48,15);ctx.fillStyle=C.skin;ctx.fill();
  ctx.save();ctx.clip();
  let g=ctx.createLinearGradient(-25,0,25,0);g.addColorStop(0,'rgba(255,255,255,0.28)');g.addColorStop(0.35,'rgba(255,255,255,0)');g.addColorStop(0.75,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.2)');
  ctx.fillStyle=g;ctx.fillRect(-26,hy-27,52,50);ctx.restore();
  rr(-25,hy-26,50,48,15);ctx.lineWidth=2;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.stroke();
  ctx.fillStyle='rgba(255,120,120,0.3)';ell(-15,hy+8,5,3);ctx.fill();ell(15,hy+8,5,3);ctx.fill();
  face(o.mood||'neutral',hy,o);
  if(o.hair)o.hair(hy);
  if(o.glasses){ctx.fillStyle='rgba(20,17,43,0.92)';rr(-19,hy-5,15,11,3);ctx.fill();rr(4,hy-5,15,11,3);ctx.fill();ctx.fillRect(-4,hy-2,8,3);
    ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fillRect(-16,hy-3,4,3);ctx.fillRect(7,hy-3,4,3);}
}

// ----- bright sky, sun, clouds -----
let _cloudSpr=null;
function cloudSprite(){if(_cloudSpr)return _cloudSpr;const c=document.createElement('canvas');c.width=360;c.height=170;const g=c.getContext('2d');
  const puffs=[[80,110,52],[140,80,64],[210,70,70],[275,100,54],[180,118,60],[115,124,44],[250,128,44]];
  g.fillStyle='#c9dff2';for(const[x,y,r]of puffs){g.beginPath();g.arc(x+4,y+10,r,0,7);g.fill();}
  g.fillStyle='#ffffff';for(const[x,y,r]of puffs){g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  g.fillStyle='rgba(255,255,255,0.9)';for(const[x,y,r]of puffs){g.beginPath();g.arc(x-r*0.25,y-r*0.3,r*0.45,0,7);g.fill();}
  _cloudSpr=c;return c;}
const SKYCLOUDS=(()=>{const r=mulberry32(321);const a=[];for(let i=0;i<7;i++)a.push({x:r()*1700,y:30+r()*230,s:0.45+r()*0.7,v:6+r()*10});return a;})();
function cloud(x,y,s,a=0.95){ctx.save();ctx.globalAlpha=a;ctx.drawImage(cloudSprite(),x-60*s,y-90*s,360*s*0.75,170*s*0.75);ctx.restore();}
function brightSky(t,h=H,tintCol=null){
  const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f8cff');g.addColorStop(0.6,'#7cc4ff');g.addColorStop(1,'#d6f0ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,h);
  if(tintCol){ctx.globalAlpha=0.1;ctx.fillStyle=tintCol;ctx.fillRect(0,0,W,h);ctx.globalAlpha=1;}
  for(const c of SKYCLOUDS){const x=((c.x+c.v*t)%1800+1800)%1800-300;cloud(x,c.y*(h/H),c.s);}
}
function drawSky(t=state.t,top='#0d1030',bot='#3b2a6b'){brightSky(t,H,bot);sun(1130,100,40);}
function dawnSky(t,h=H){brightSky(t,h);}
function sun(x,y,r){const g=ctx.createRadialGradient(x,y,r*0.5,x,y,r*3.4);g.addColorStop(0,'rgba(255,250,210,0.75)');g.addColorStop(1,'rgba(255,250,210,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.4,0,7);ctx.fill();
  ell(x,y,r,r);ctx.fillStyle='#fff6c2';ctx.fill();}
function moon(x,y,r){sun(x,y,r);}

// ----- daytime blocky town -----
const TOWN_COLS=['#e8604c','#f2c14e','#7fc8a9','#f4ede1','#6aa9e9','#d98a52','#ef8fb0','#b5a3e8'];
function townLayer(groundY){if(_townCache[groundY])return _townCache[groundY];const oc=document.createElement('canvas');oc.width=W;oc.height=H;const sv=ctx;ctx=oc.getContext('2d');
  // distant hills + far buildings in haze
  ctx.fillStyle='#9fd38a';ctx.beginPath();ctx.moveTo(0,groundY-120);for(let x=0;x<=W;x+=40)ctx.lineTo(x,groundY-120-Math.sin(x*0.006)*40-Math.sin(x*0.017)*14);ctx.lineTo(W,groundY);ctx.lineTo(0,groundY);ctx.closePath();ctx.fill();
  const fr=mulberry32(5);let fx=-10;while(fx<W){const w=50+fr()*70,h=150+fr()*170;ctx.fillStyle='rgba(160,190,225,0.85)';ctx.fillRect(fx,groundY-h,w-6,h);ctx.fillStyle='rgba(255,255,255,0.35)';for(let wy=groundY-h+14;wy<groundY-20;wy+=22)for(let wx=fx+8;wx<fx+w-16;wx+=16)ctx.fillRect(wx,wy,8,10);fx+=w;}
  ctx.fillStyle='rgba(214,240,255,0.35)';ctx.fillRect(0,groundY-330,W,330);
  // main street buildings
  for(const b of BUILD){
    const r=mulberry32(b.win);const col=TOWN_COLS[Math.floor(r()*TOWN_COLS.length)];const y=groundY-b.h;
    blk(b.x+3,y,b.w-6,b.h,col,2,2.5);
    // roof slab
    blk(b.x-2,y-12,b.w+4,14,lit(col,-0.35),2,2.5);
    if(b.roof===1){ctx.beginPath();ctx.moveTo(b.x+4,y-12);ctx.lineTo(b.x+b.w/2,y-44);ctx.lineTo(b.x+b.w-4,y-12);ctx.closePath();ctx.fillStyle=lit(col,-0.45);ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.stroke();}
    if(b.roof===2){blk(b.x+b.w*0.55,y-34,18,22,'#8a8f9c',2,2);}
    // windows: glass with white frames
    for(let wy=y+20;wy<groundY-70;wy+=40)for(let wx=b.x+14;wx<b.x+b.w-30;wx+=30){
      ctx.fillStyle='#ffffff';ctx.fillRect(wx-3,wy-3,22,28);
      const gg=ctx.createLinearGradient(wx,wy,wx+16,wy+22);gg.addColorStop(0,'#bfe7ff');gg.addColorStop(1,'#5aa7e6');ctx.fillStyle=gg;ctx.fillRect(wx,wy,16,22);
      ctx.fillStyle='rgba(255,255,255,0.7)';ctx.beginPath();ctx.moveTo(wx+2,wy+12);ctx.lineTo(wx+10,wy+2);ctx.lineTo(wx+13,wy+2);ctx.lineTo(wx+2,wy+15);ctx.fill();}
    // ground floor: door + striped awning on some
    const dx=b.x+b.w/2-12;blk(dx,groundY-46,24,46,'#7a4a2a',2,2);ctx.fillStyle='#ffd23f';ctx.fillRect(dx+17,groundY-24,3,3);
    if(r()<0.55&&b.w>80){const aw=b.w-18;for(let i=0;i<aw;i+=14){ctx.fillStyle=(i/14)%2?'#ffffff':(r()<0.5?'#e8604c':'#2f8cff');ctx.fillRect(b.x+9+i,groundY-78,Math.min(14,aw-i),16);}
      ctx.lineWidth=2;ctx.strokeStyle='rgba(20,17,43,0.85)';ctx.strokeRect(b.x+9,groundY-78,aw,16);}
  }
  // trees
  const tr=mulberry32(11);for(let x=60;x<W;x+=230+tr()*60){const h=70+tr()*30;blk(x-6,groundY-h,12,h,'#8a5a32',2,2);blk(x-34,groundY-h-50,68,58,'#4cbf5a',18,2.5);blk(x-22,groundY-h-74,44,36,'#62d46e',14,2.5);}
  // sidewalk + road
  ctx.fillStyle='#d9dde3';ctx.fillRect(0,groundY,W,26);ctx.fillStyle='rgba(0,0,0,0.12)';for(let x=0;x<W;x+=48)ctx.fillRect(x,groundY,2,26);
  ctx.fillStyle='#a9afb8';ctx.fillRect(0,groundY+26,W,6);
  const g=ctx.createLinearGradient(0,groundY+32,0,H);g.addColorStop(0,'#666c7a');g.addColorStop(1,'#4c515d');ctx.fillStyle=g;ctx.fillRect(0,groundY+32,W,H-groundY-32);
  ctx.fillStyle='#ffffff';for(let x=20;x<W;x+=120)ctx.fillRect(x,groundY+66,60,6);
  // lamp posts (daytime, unlit)
  for(let x=180;x<W;x+=300){ctx.fillStyle='#4a5060';ctx.fillRect(x-3,groundY-140,6,140);ctx.fillRect(x-3,groundY-140,24,5);ell(x+20,groundY-134,8,5);ctx.fillStyle='#f4f6fa';ctx.fill();}
  ctx=sv;_townCache[groundY]=oc;return oc;}

// ----- TikTok-style captions for the intro -----
const CAP_KEY=/^(AI|Claude|ChatGPT|Fable|Astra|Hiếu|Minh|trauma|Agent|sấm|bạn|Vjp|Vip|Pr0|triệu|Deploy|chiến|dịch|tử|vi|vỗ|tay|giáng|trần|kỹ|năng)/i;
// words that belong together: never split them across two caption pops
const CAP_MANUAL={'Ở thị trấn này, ai cũng biết sử dụng AI vào cuộc sống hàng ngày.':'Ở thị trấn này, | ai cũng biết | sử dụng AI | vào cuộc sống | hàng ngày.','Từ cô bán bánh mì tới chú xe ôm, ai cũng có một trợ lý AI kè kè bên mình.':'Từ cô bán bánh mì | tới chú xe ôm, | ai cũng có | một trợ lý AI | kè kè bên mình.','Nhưng nổi tiếng nhất thị trấn... là ba nhân vật này!':'Nhưng nổi tiếng nhất | thị trấn... | là ba nhân vật này!','Chị marketer chỉ cần bấm một nút, AI Agent tự chạy cả chiến dịch. Đơn hàng ting ting mấy trăm triệu!':'Chị marketer | chỉ cần | bấm một nút, | AI Agent | tự chạy | cả chiến dịch. | Đơn hàng | ting ting | mấy trăm triệu!','Anh developer gõ đúng một dòng lệnh, Claude Code vibe code vèo vèo! Sếp dí thêm việc cho anh làm.':'Anh developer | gõ đúng | một dòng lệnh, | Claude Code | vibe code | vèo vèo! | Sếp dí thêm việc | cho anh làm.','Còn thầy bói này dùng AI xem tử vi cho đôi vợ chồng sắp cưới. Xem chuẩn quá, hai vợ chồng đứng dậy vỗ tay!':'Còn thầy bói này | dùng AI | xem tử vi | cho đôi vợ chồng | sắp cưới. | Xem chuẩn quá, | hai vợ chồng | đứng dậy vỗ tay!','Vậy mà... giữa cả thị trấn ấy, chỉ có Minh Hiếu là không biết dùng AI như thế nào.':'Vậy mà... | giữa cả thị trấn ấy, | chỉ có Minh Hiếu | là không biết | dùng AI | như thế nào.','Bỗng trời nổi sấm! Hai đấng tối cao, ChatGPT Astra 6 và Claude Fable 5.2, giáng trần!':'Bỗng trời nổi sấm! | Hai đấng tối cao, | ChatGPT Astra 6 | và Claude Fable 5.2, | giáng trần!','Các ngài phán: muốn dùng được AI, Hiếu phải vượt qua các trauma trong quá khứ.':'Các ngài phán: | muốn dùng được AI, | Hiếu phải vượt qua | các trauma | trong quá khứ.','Và bạn! Đúng rồi, chính là bạn đó! Hãy giúp Hiếu vượt qua các thử thách và trở thành AI Vip Pr0!':'Và bạn! | Đúng rồi, | chính là bạn đó! | Hãy giúp Hiếu | vượt qua | các thử thách | và trở thành | AI Vip Pr0!','Thôi được rồi... Bắt đầu thôi nào!':'Thôi được rồi... | Bắt đầu thôi nào!','Chạy chiến dịch thôi!':'Chạy chiến dịch thôi!','Lá số này... đẹp lắm nha!':'Lá số này... | đẹp lắm nha!','Ơ... AI dùng sao ta?':'Ơ... | AI dùng sao ta?'};
const CAP_JOIN=['Minh Hiếu','thị trấn','sử dụng','cuộc sống','hàng ngày','bánh mì','xe ôm','trợ lý','kè kè','bên mình','nổi tiếng','nhân vật','AI Agent','chiến dịch','đơn hàng','ting ting','mấy trăm triệu','trăm triệu','dòng lệnh','Claude Code','vibe code','vèo vèo','dí thêm','thầy bói','tử vi','vợ chồng','sắp cưới','đứng dậy','vỗ tay','như thế nào','thế nào','nổi sấm','đấng tối cao','tối cao','ChatGPT Astra 6','Claude Fable 5.2','giáng trần','các ngài','giai đoạn','cuộc đời','vượt qua','lĩnh hội','kỹ năng','đúng rồi','chính là','trở thành','AI Vjp Pr0','Vjp Pr0','được rồi','bắt đầu','thôi nào','lá số','đẹp lắm','lên đường','một nút','cô bán','chú xe','anh developer','chị marketer','đôi vợ chồng','trời nổi','những trauma','dùng AI','biết dùng','hai đấng','ba nhân vật'];
const CAP_LEAD=new Set(['của','cho','với','để','những','các','một','là','và','mà','như','từ','tới','giữa','thì','phải','cả','hai','ba','đúng','chỉ','có','đi','bấm','gõ','xem','muốn']);
function capUnits(sub){const w=sub.split(' ').filter(Boolean);const out=[];const bare=x=>x.replace(/[,.!?:…"“”]+$/,'').toLowerCase();
  for(let i=0;i<w.length;){let took=0;for(let n=4;n>=2;n--){if(i+n>w.length)continue;const seg=w.slice(i,i+n);if(seg.slice(0,-1).some(x=>/[,.!?:…]$/.test(x)))continue;const t=seg.map(bare).join(' ');if(CAP_JOIN.some(c=>c.toLowerCase()===t)){out.push(seg.join(' '));took=n;break;}}
    if(!took){out.push(w[i]);took=1;}i+=took;}return out;}
function capGroups(sub){const mm=CAP_MANUAL[sub.trim()];if(mm)return mm.split(' | ').map(g=>g.split(' '));const us=capUnits(sub);const gs=[];let cur=[];let len=0;const lead=u=>CAP_LEAD.has(u.toLowerCase());
  const push=()=>{if(!cur.length)return;if(cur.length>1&&lead(cur[cur.length-1])&&!/[,.!?:…]$/.test(cur[cur.length-1])){const l=cur.pop();gs.push(cur);cur=[l];len=l.length+1;return;}gs.push(cur);cur=[];len=0;};
  for(const u of us){if(cur.length&&(cur.length>=3||len+u.length>14))push();cur.push(u);len+=u.length+1;if(/[,.!?:…]$/.test(u))push();}
  push();if(cur.length)gs.push(cur);return gs;}
function drawTikCaption(sub,t,dur){
  if(!sub)return;const gs=capGroups(sub);const wsum=gs.reduce((a,g)=>a+g.join(' ').length+3,0);
  const span=Math.max(0.8,dur*0.97);let acc=0,gi=gs.length-1,gStart=0;
  for(let i=0;i<gs.length;i++){const d=(gs[i].join(' ').length+3)/wsum*span;if(t<acc+d){gi=i;gStart=acc;break;}acc+=d;}
  if(t>span+0.6)return;
  const grp=gs[gi];const age=t-gStart;const sc=age<0.12?lerp(1.3,1,age/0.12):1;const rot=((gi*37)%7-3)*0.012;
  ctx.save();ctx.translate(640,578);ctx.rotate(rot);ctx.scale(sc,sc);
  const size=62;font(size,900);const sp=ctx.measureText(' ').width;let tw=0;const ws=grp.map(w=>{const m=ctx.measureText(w).width;tw+=m;return m;});tw+=sp*(grp.length-1);
  let x=-tw/2;ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';
  grp.forEach((w,j)=>{const key=CAP_KEY.test(w.replace(/[^\p{L}\p{N}]/gu,''));const col=key?'#ff3b3b':(j===grp.length-1?'#ffe14d':'#ffffff');
    ctx.lineWidth=13;ctx.strokeStyle='#000';ctx.strokeText(w,x,4);ctx.strokeText(w,x,0);ctx.fillStyle=col;ctx.fillText(w,x,0);x+=ws[j]+sp;});
  ctx.restore();ctx.textBaseline='alphabetic';
  // small full-line subtitle, bottom left (like the channel's caption bar)
  const lines=wrapLines(sub,760,19,700);const bh=lines.length*26+16;rr(30,H-30-bh,800,bh,10);ctx.fillStyle='rgba(0,0,0,0.45)';ctx.fill();
  lines.forEach((l,i)=>txt(l,46,H-30-bh+30+i*26,19,'#fff','left',700));
}

// ----- zoom blur used by the new transitions -----
function zoomBlur(img,cx,cy,base,amt,alpha,rot=0){for(let i=5;i>=0;i--){const z=base+amt*i/5;ctx.save();ctx.globalAlpha=alpha*(i===0?1:0.22);ctx.translate(cx,cy);ctx.rotate(rot*(1+i*0.15));ctx.scale(z,z);ctx.translate(-cx,-cy);ctx.drawImage(img,0,0);ctx.restore();}ctx.globalAlpha=1;}

// ----- bright interiors -----
let _offB=null;
function officeBg(){if(_offB)return _offB;_offB=document.createElement('canvas');_offB.width=W;_offB.height=H;const sv=ctx;ctx=_offB.getContext('2d');
  ctx.fillStyle='#f3ead8';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(0,0,0,0.035)';for(let x=0;x<W;x+=24)ctx.fillRect(x,0,12,H);
  const town=townLayer(600);
  for(let i=0;i<5;i++){const x=40+i*246,y=96,w=226,h=420;
    ctx.save();rr(x,y,w,h,6);ctx.clip();brightSky(i*3,h+96);ctx.drawImage(town,x-i*120,y-170,W*0.9,H*0.9);
    ctx.fillStyle='rgba(255,255,255,0.22)';ctx.beginPath();ctx.moveTo(x+20,y);ctx.lineTo(x+80,y);ctx.lineTo(x,y+130);ctx.lineTo(x,y+60);ctx.closePath();ctx.fill();ctx.restore();
    rr(x,y,w,h,6);ctx.lineWidth=10;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle=C.ink;ctx.stroke();ctx.fillStyle='#ffffff';ctx.fillRect(x+w/2-3,y,6,h);ctx.fillRect(x,y+h*0.55,w,6);}
  ctx.fillStyle='rgba(20,30,60,0.12)';ctx.fillRect(0,0,W,H);
  const g=ctx.createLinearGradient(0,540,0,H);g.addColorStop(0,'#c98d55');g.addColorStop(1,'#8f5a2f');ctx.fillStyle=g;ctx.fillRect(0,540,W,H-540);ctx.fillStyle='#6b4223';ctx.fillRect(0,538,W,4);
  ctx.strokeStyle='rgba(0,0,0,0.12)';ctx.lineWidth=2;for(let x=-400;x<W+400;x+=90){ctx.beginPath();ctx.moveTo(640+(x-640)*0.35,542);ctx.lineTo(x,H);ctx.stroke();}
  ctx=sv;return _offB;}
function brightRoom(t,wall='#bfe8e0'){ctx.fillStyle=wall;ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(255,255,255,0.18)';for(let x=0;x<W;x+=60)ctx.fillRect(x,0,30,H);
  ctx.save();rr(940,40,300,110,8);ctx.clip();brightSky(t,150);ctx.restore();rr(940,40,300,110,8);ctx.lineWidth=8;ctx.strokeStyle='#fff';ctx.stroke();
  const g=ctx.createLinearGradient(0,560,0,H);g.addColorStop(0,'#c98d55');g.addColorStop(1,'#8f5a2f');ctx.fillStyle=g;ctx.fillRect(0,560,W,H-560);}
