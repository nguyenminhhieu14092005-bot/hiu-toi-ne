// ==================== CUTSCENE HELPERS ====================
function bubble(s,x,y,col='#fff',size=20,tail='down',tc=C.ink){font(size,800);const w=ctx.measureText(s).width+32,h=size+24;
  ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2);
  if(tail==='down'){ctx.moveTo(x-10,y+h/2-1);ctx.lineTo(x-18,y+h/2+16);ctx.lineTo(x+6,y+h/2-1);}
  if(tail==='left'){ctx.moveTo(x-w/2+12,y+4);ctx.lineTo(x-w/2-14,y+14);ctx.lineTo(x-w/2+16,y+12);}
  if(tail==='right'){ctx.moveTo(x+w/2-12,y+4);ctx.lineTo(x+w/2+14,y+14);ctx.lineTo(x+w/2-16,y+12);}
  ctx.save();ctx.shadowColor='rgba(8,6,24,0.8)';ctx.shadowOffsetY=5;ctx.fillStyle=col;ctx.fill();ctx.restore();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.stroke();
  txt(s,x,y+1,size,tc,'center',800,'middle');}
function popIn(p,a,b=a+0.08){return ease(clamp((p-a)/(b-a),0,1));}
function scaled(x,y,s,fn){if(s<=0.01)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore();}
function room(wall='#2d3470',floor='#1d2250',fy=560){ctx.fillStyle=wall;ctx.fillRect(0,0,W,fy);ctx.fillStyle='rgba(255,255,255,0.03)';for(let x=0;x<W;x+=40)ctx.fillRect(x,0,20,fy);
  const g=ctx.createLinearGradient(0,fy,0,H);g.addColorStop(0,floor);g.addColorStop(1,'#0f1230');ctx.fillStyle=g;ctx.fillRect(0,fy,W,H-fy);ctx.fillStyle=C.ink;ctx.fillRect(0,fy-2,W,4);}
function desk(x,y,w){rr(x,y,w,22,6);gink('#8a5f36',3);ctx.fillStyle=C.ink;ctx.fillRect(x+16,y+22,10,H-y);ctx.fillRect(x+w-26,y+22,10,H-y);}
function laptop(x,y,s=1,glow=C.ai){scaled(x,y,s,()=>{rr(-60,-8,120,10,3);ink('#c9cde6',3);ctx.beginPath();ctx.moveTo(-54,-8);ctx.lineTo(-48,-80);ctx.lineTo(48,-80);ctx.lineTo(54,-8);ctx.closePath();ink('#c9cde6',3);ctx.save();ctx.shadowColor=glow;ctx.shadowBlur=20;ctx.fillStyle=glow;ctx.fillRect(-42,-72,84,56);ctx.restore();});}
function postCard(x,y,s,tag,col=C.ai){scaled(x,y,s,()=>{rr(-50,-60,100,120,10);gink('#ffffff',3);ell(-30,-40,10,10);ink(col,2);for(let k=0;k<4;k++){ctx.fillStyle=k%2?'#c9cfe8':'#9aa3cc';ctx.fillRect(-36,-14+k*14,72-k*8,6);}if(tag){rr(10,30,32,20,6);ink(col,2);txt(tag,26,45,13,C.ink,'center',900);}});}
function drawMate(x,y,s,m,mood='happy',opt={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(opt.flip?-1:1),s);body({pants:'#2b3a6b',shirt:m.shirt,armL:opt.armL??0.15,armR:opt.armR??-0.15});head({mood,hair:hy=>hairDraw(m.hair,m.hc,hy)});ctx.restore();}
function clock(x,y,r,h,m){ell(x,y,r,r);ink('#fff',4);ctx.strokeStyle=C.ink;ctx.lineCap='round';ctx.lineWidth=6;const ah=(h%12+m/60)/12*Math.PI*2-Math.PI/2,am=m/60*Math.PI*2-Math.PI/2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(ah)*r*0.5,y+Math.sin(ah)*r*0.5);ctx.stroke();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(am)*r*0.78,y+Math.sin(am)*r*0.78);ctx.stroke();ctx.lineCap='butt';for(let k=0;k<12;k++){const a=k/12*Math.PI*2;ctx.fillStyle=C.ink;ctx.fillRect(x+Math.cos(a)*r*0.86-2,y+Math.sin(a)*r*0.86-2,4,4);}}
function neon(s,x,y,col,on,size=40){if(on){ctx.save();ctx.shadowColor=col;ctx.shadowBlur=26;txt(s,x,y,size,col,'center',900);ctx.restore();txt(s,x,y,size,tint(col,0.5),'center',900);}else txt(s,x,y,size,'rgba(255,255,255,0.12)','center',900);}
function challengeCard(p,i,lines){const f=FRAGS[i];const s=popIn(p,0.05,0.25);
  scaled(640,260,s,()=>{rr(-330,-110,660,220,26);pnl(4,f.col);txt('THỬ THÁCH',0,-56,22,f.col,'center',900);
    let y=-6;for(const l of lines){txt(l,0,y,30,C.text,'center',900);y+=42;}});
  if(p>0.55){const k=popIn(p,0.55,0.7);ctx.globalAlpha=k;chip('Chuẩn bị vào màn chơi...',640,470,C.ink,C.gold,18);ctx.globalAlpha=1;}}

// pointing hand in profile, pointing toward +x
function pointHand(x,y,s,rot=0,sleeve=C.hieu){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  rr(-120,-34,74,68,16);gink(sleeve,4,false);rr(-58,-38,22,76,8);ink(tint(sleeve,-0.2),4);
  // palm/back of hand
  ctx.beginPath();ctx.roundRect(-44,-32,74,66,24);ink(C.skin,4);
  // three curled fingers (knuckles stacked under index)
  for(let k=0;k<3;k++){ctx.beginPath();ctx.roundRect(4,-6+k*14,40-k*4,18,9);ink(k%2?C.skinD:C.skin,3.5);}
  // index finger, long and clear
  ctx.beginPath();ctx.roundRect(4,-32,104,26,13);ink(C.skin,4);
  ctx.beginPath();ctx.roundRect(84,-28,18,14,6);ink('#ffe7d6',2.5);
  ctx.strokeStyle=C.skinD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(48,-30);ctx.quadraticCurveTo(52,-19,48,-8);ctx.moveTo(74,-30);ctx.quadraticCurveTo(78,-19,74,-8);ctx.stroke();
  // thumb resting over curled fingers
  ctx.beginPath();ctx.roundRect(-14,0,52,20,10);ink(C.skin,4);ctx.beginPath();ctx.roundRect(24,3,12,13,5);ink('#ffe7d6',2);
  ctx.restore();}

// hand pointing out of the screen at the viewer (3/4 foreshortened)
function pointAtYou(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // forearm going back into depth toward Hiếu's shoulder
  ctx.beginPath();ctx.moveTo(30,0);ctx.lineTo(70,215);ctx.lineTo(140,200);ctx.lineTo(110,-10);ctx.closePath();ink(C.hieu,5);
  ell(72,0,46,40,0.2);ink(C.hieuD,5);
  // fist (back of hand)
  ctx.beginPath();ctx.roundRect(10,-60,120,112,36);ink(C.skin,5);
  // curled middle/ring/pinky knuckles
  for(let k=0;k<3;k++){ctx.beginPath();ctx.roundRect(52+k*4,-26+k*26,74-k*8,28,14);ink(k%2?C.skinD:C.skin,4);}
  // thumb wrapping in front
  ctx.beginPath();ctx.roundRect(18,6,70,34,17);ink(C.skin,4);ctx.beginPath();ctx.roundRect(66,11,18,22,8);ink('#ffe7d6',3);
  // index finger toward the camera: short, widening toward the tip
  ctx.beginPath();ctx.moveTo(30,-50);ctx.lineTo(-30,-58);ctx.lineTo(-38,10);ctx.lineTo(28,-6);ctx.closePath();ink(C.skin,5);
  ell(-38,-24,42,44);ink(C.skin,5);
  ell(-44,-38,22,18,-0.3);ink('#ffe7d6',3.5);
  ctx.strokeStyle=C.skinD;ctx.lineWidth=3;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(-34,-14,8+k*8,2.4,4.2);ctx.stroke();}
  // impact sparkles from the fingertip
  ctx.strokeStyle=C.gold;ctx.lineWidth=6;ctx.lineCap='round';for(let k=0;k<6;k++){const a=Math.PI*0.55+k*0.38;ctx.beginPath();ctx.moveTo(-38+Math.cos(a)*62,-24+Math.sin(a)*62);ctx.lineTo(-38+Math.cos(a)*90,-24+Math.sin(a)*90);ctx.stroke();}ctx.lineCap='butt';
  ctx.restore();}
// ==================== TRAUMA VIDEOS ====================
const CUTS=[
 [ // 1: năm nhất
  {sub:'Năm nhất đại học, Hiếu lao vào đủ thứ hoạt động: CLB truyền thông, chạy sự kiện, làm social media.',draw(p){drawSky(state.t,'#14204a','#3f3a7a');if(!E3D.on)ctx.drawImage(townLayer(600),0,0);
    // campus gate
    rr(300,250,40,350,6);gink('#c9cde6',3);rr(940,250,40,350,6);gink('#c9cde6',3);rr(270,200,740,70,16);pop(C.gold,4,6);txt('ĐẠI HỌC · NGÀY HỘI CLB',640,248,32,C.ink,'center',900);
    ['Truyền thông','Sự kiện','Social media','Content'].forEach((s,k)=>{const q=popIn(p,0.15+k*0.12);scaled(380+k*175,340+Math.sin(state.t*2+k)*8,q,()=>bubble(s,0,0,[C.green,C.ai,'#c48bff',C.gold][k],18,'down'));});
    const x=lerp(120,640,ease(clamp(p*1.4,0,1)));drawHieu(x,600+Math.abs(Math.sin(state.t*8))*-6*(p<0.7),1.3,'happy');}},
  {sub:'Có AI viết hộ, từ post, caption đến kịch bản video đều ra lò nhanh như máy in.',draw(p){room('#26306a');rr(80,90,300,200,10);pnl(3);txt('Lịch đăng bài',230,130,22,C.gold,'center',900);for(let k=0;k<4;k++){ctx.fillStyle=k<Math.floor(p*6)?C.green:'rgba(255,255,255,0.1)';rr(110+k*66,160,52,52,8);ctx.fill();}txt(`Hôm nay: ${Math.floor(p*12)} bài`,230,260,20,C.text,'center',800);
    if(E3D.want()){desk(330,610,440);drawHieu(550,610,1.25,'happy',{sit:true,desk:'laptop',armL:-1.2,armR:-1.0});}else{desk(260,520,560);drawHieu(420,700,1.2,'happy',{sit:true,armL:-1.2,armR:-1.0});laptop(560,520,1.3);}orb(660,360,14,C.ai,1);
    const n=Math.floor(p*9);for(let k=0;k<n;k++){const t=clamp((p*9-k),0,1);postCard(lerp(560,880+(k%3)*120,ease(t)),lerp(440,180+Math.floor(k/3)*130,ease(t)),0.8,'AI');}}},
  {sub:'Rồi một ngày, comment toàn là: "Đọc như robot vậy?"',draw(p){drawSky(state.t,'#1a1438','#3a1f4a');
    rr(440,40,400,620,40);pop('#2b2f55',5,8);rr(460,90,360,540,16);ctx.fillStyle='#f4f1ff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
    ell(500,130,18,18);ink(C.ai,2);txt('Fanpage CLB',530,136,18,C.ink,'left',900);for(let k=0;k<3;k++){ctx.fillStyle='#b9c0dc';ctx.fillRect(482,170+k*18,300-k*50,8);}
    const likes=Math.max(3,Math.round(120*(1-ease(clamp(p*1.2,0,1)))));txt(`Thích: ${likes}`,482,250,18,likes<30?C.threat:C.ink,'left',900);
    ['Đọc như robot vậy?','Admin là AI hả?','Văn mẫu quá trời...','Hiếu đâu rồi?'].forEach((s,k)=>{const q=popIn(p,0.12+k*0.15);if(q<=0)return;scaled(640,320+k*72,q,()=>{rr(-160,-26,320,52,14);ctx.fillStyle=k===3?'#ffe1e8':'#e6e9f7';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke();ell(-136,0,12,12);ink(['#3fbf8f','#c48bff','#ffd23f','#ff8a3d'][k],2);txt(s,-114,6,18,C.ink,'left',800);});});}},
  {sub:'Không còn ai nhận ra Hiếu trong bài viết của chính Hiếu nữa.',draw(p){bg3('#0f1028');
    JUNK.forEach((w,k)=>{const y=((state.t*60+k*97)%820)-60;txt(w,80+(k*173)%1120,y,22,'rgba(61,224,255,0.25)','center',800);});
    const g=ctx.createRadialGradient(640,450,20,640,450,380);g.addColorStop(0,'rgba(255,180,120,0.25)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // mirror post showing a robot instead of Hiếu
    if(E3D.on){rr(790,330,240,330,18);ctx.lineWidth=6;ctx.strokeStyle=C.ai;ctx.stroke();drawRobot(910,640,1.3,'neutral',1);rr(820,300,180,40,12);pnl(3,C.ai);txt('Tác giả: ???',910,327,20,C.ai,'center',900);}else{rr(760,150,300,360,20);pnl(4,C.ai);drawRobot(910,470,1.4,'neutral',1);txt('Tác giả: ???',910,190,20,C.ai,'center',900);}
    drawHieu(440,640,1.9,'cry');}},
  {sub:'Nhiệm vụ của bạn: nhặt lại từng cụm chữ thật, gạt văn AI sáo rỗng sang một bên, rồi viết lại bài đăng bằng giọng của Hiếu.',draw(p){drawSky(state.t,'#14204a','#2a2a6a');
    const real=['Một cây','Công cha','Trăm năm','có ngày','Học thầy','nên kim'];const junk=['tối ưu hóa','đột phá','nâng tầm','toàn diện'];
    real.forEach((s,k)=>{const x=160+(k%3)*480+Math.sin(state.t+k)*20,y=520+Math.floor(k/3)*90+Math.cos(state.t*1.3+k)*8;rr(x-80,y-24,160,48,12);gink(C.cream,3);txt(s,x,y+7,18,C.ink,'center',800);});
    junk.forEach((s,k)=>{const x=330+k*200,y=600+Math.sin(state.t*3+k)*14;ctx.globalAlpha=0.6+0.4*Math.sin(state.t*9+k);rr(x-70,y-22,140,44,12);gink('#7de8ff',3);txt(s,x+(Math.random()<0.05?3:0),y+6,16,C.ink,'center',800);ctx.globalAlpha=1;});
    challengeCard(p,0,['Ghép lại 6 câu ca dao,','tục ngữ và thơ Việt']);}},
 ],
 [ // 2: chị sếp
  {sub:'Lần đầu đi intern, Hiếu háo hức bước vào công ty và mong sẽ được học hỏi nhiều trong kì thực tập này.',draw(p){room('#2f3a72');if(!E3D.on)for(let k=0;k<3;k++){rr(120+k*360,80,260,180,8);ctx.fillStyle='#16245a';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#0c1230';ctx.stroke();ctx.fillStyle='rgba(125,232,255,0.3)';for(let j=0;j<10;j++)ctx.fillRect(140+k*360+j*24,180-(j*37%60),10,12);}
    desk(820,500,380);laptop(1000,500,1);const x=lerp(100,560,ease(clamp(p*1.3,0,1)));drawHieu(x,620,1.4,'happy');
    scaled(x+20,470,1,()=>{rr(-18,0,36,44,5);ink('#fff',2.5);ctx.fillStyle=C.ai;ctx.fillRect(-14,4,28,8);txt('INTERN',0,34,9,C.ink,'center',900);});
    if(p>0.4)bubble('Mình sẽ cố hết sức!',x+60,330,'#fff',20,'down');}},
  {sub:'Còn chị sếp thì... không nương tay. Mới ngày đầu đi làm, Hiếu bị chê năng lực yếu, chê thiếu chủ động, chê lười học hỏi...',draw(p){room('#3a2448','#2a1838');const sh=p>0.15?Math.sin(state.t*60)*4*(1-p):0;ctx.save();ctx.translate(sh,0);
    drawBoss(380,640,1.9,'angry',{armR:-1.8});const hs=lerp(1.5,1.0,ease(clamp(p*1.2,0,1)));drawHieu(900,640,hs,'cry');
    ['Kỹ năng đâu em?','Thiếu chủ động!','Học hỏi gì chưa?'].forEach((s,k)=>{const q=popIn(p,0.12+k*0.2,0.2+k*0.2);scaled(560+k*70,150+k*90,q*(1+0.1*Math.sin(state.t*20)),()=>bubble(s,0,0,C.threat,26,'left','#fff'));});ctx.restore();}},
  {sub:'12 giờ trưa, giờ nghỉ vừa tới là Hiếu chạy thẳng vào nhà vệ sinh.',draw(p){room('#2f3a72');clock(240,200,90,12,Math.floor(p*3));
    rr(1000,230,170,330,8);gink('#8a5a3a',4);txt('WC',1085,290,30,'#fff','center',900);
    const x=lerp(300,1020,ease(clamp(p*1.2,0,1)));const b=Math.abs(Math.sin(state.t*14))*14;drawHieu(x,600-b,1.3,'cry',{armL:0.9,armR:-0.9});
    for(let k=0;k<4;k++){ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-80-k*30,440+k*30);ctx.lineTo(x-160-k*30,440+k*30);ctx.stroke();}}},
  {sub:'Hiếu trốn vào nhà vệ sinh khóc để xả stress...',draw(p){if(E3D.want()){E3D.env('wc');const q=E3D.scr(640,600),g=E3D.onGround(q.x,q.y);if(g){E3D.slab('part',330,250,16,420,g.z+0.9,3.2,'#9bb8c8');E3D.slab('part',934,250,16,420,g.z+0.9,3.2,'#9bb8c8');E3D.slab('pback',330,250,620,420,g.z-1.6,0.15,'#2b3a5a');}}else{ctx.fillStyle='#cfe3ea';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#a9c4cf';ctx.lineWidth=2;for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=0;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    rr(560,330,160,40,8);ink('#fff',3);rr(580,230,120,100,10);ink('#fff',3);}drawHieu(640,600,1.8,'cry',{sit:true,toilet:E3D.on,armL:-1.2,armR:1.2});
    rr(80,90,360,90,16);pnl(3,C.hieu);bar(110,130,300,30,1-p*0.15,C.threat,'STRESS',`${Math.round(100-p*15)}%`);
    for(let k=0;k<3;k++){const r=60+k*40+((state.t*60)%40);ctx.globalAlpha=0.5-k*0.15;ctx.strokeStyle=C.ai;ctx.lineWidth=5;ctx.beginPath();ctx.arc(640,400,r,-0.6,0.6);ctx.stroke();ctx.beginPath();ctx.arc(640,400,r,Math.PI-0.6,Math.PI+0.6);ctx.stroke();}ctx.globalAlpha=1;}},
  {sub:'...nhưng tuyệt đối không được để chị sếp nghe thấy. Chị ấy đang đi tuần quanh toilet.',draw(p){room('#2f3a72');const x=lerp(1400,1060,clamp(p*1.4,0,1));drawBoss(x,640,1.4,'angry',{flip:true});
    if(Math.floor(state.t*4)%2)txtO('cộp... cộp...',x,400,26,C.threat,'center',5);
    challengeCard(p,1,['Khóc hết stress','đừng để sếp phát hiện']);}},
 ],
 [ // 3: giải case
  {sub:'Hiếu mê thi giải case từ marketing, business đến start-up: mê khoảnh khắc đứng trên sân khấu pitching chinh phục các vị giám khảo, mê làm slide thật đẹp để khoe với mọi người, mê cả những buổi thâu đêm làm bài để mang proposal chỉn chu nhất...',draw(p){bg3('#120f2a');
    if(!E3D.on)for(let k=0;k<3;k++){const x=300+k*340;const g=ctx.createLinearGradient(x,0,x,600);g.addColorStop(0,'rgba(255,230,160,0.35)');g.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-20,0);ctx.lineTo(x+20,0);ctx.lineTo(x+160,620);ctx.lineTo(x-160,620);ctx.closePath();ctx.fill();}
    rr(240,60,800,80,18);pop(C.gold);txt('CASE COMPETITION',640,116,40,C.ink,'center',900);
    {const q=popIn(p,0.15,0.3);scaled(640,200,q,()=>{rr(-330,-30,660,60,30);pop(C.ai,4,5);txt('Team «Big corp ơi để ý tụi em 1 tí»',0,10,26,C.ink,'center',900);});}
    if(!E3D.on){rr(0,600,W,120,0);gink('#5a3a2a',0,false);ctx.fillStyle=C.ink;ctx.fillRect(0,598,W,4);}
    drawHieu(640,610,1.4,'happy',{armR:-2.6});drawMate(440,610,1.3,GOODS[0],'happy');drawMate(840,610,1.3,GOODS[2],'happy',{armL:2.6});}},
  {sub:'Ở đó Hiếu gặp những người bạn tuyệt vời: cốt iu, hiểu ý nhau, supportive và cùng nhau giải case bằng mọi sự đam mê và quyết tâm chinh phục các giải thưởng lớn.',draw(p){drawSky(state.t,'#2a1a4a','#5a2a5a');
    drawMate(390,620,1.5,GOODS[4],'happy',{armL:0.25,armR:-2.6});drawHieu(640,620,1.5,'happy',{armL:2.6,armR:-2.6});drawMate(890,620,1.5,GOODS[6],'happy',{armL:2.6,armR:-0.25});
    for(let k=0;k<7;k++){const y=380-((state.t*70+k*60)%300);ctx.globalAlpha=clamp(y/200,0,1);txtO('♥',300+k*110,y,30,['#ff6b9a',C.gold][k%2],'center',4);}ctx.globalAlpha=1;
    if(p>0.3)scaled(640,140,popIn(p,0.3),()=>bubble('Big corp ơi để ý tụi em 1 tí!',0,0,C.gold,28,'down'));}},
  {sub:'Nhưng teammate thì hên xui. Có người rất tuyệt vời... nhưng cũng có người biến mất đúng lúc deadline....',draw(p){room('#232650');clock(1060,170,80,23,59);txt('DEADLINE',1060,290,22,C.threat,'center',900);
    drawHieu(380,620,1.5,'confused');ctx.globalAlpha=1-clamp(p*1.3,0,0.85);drawMate(720,620,1.5,{shirt:'#8a8fb3',hair:2,hc:'#333'},'neutral');ctx.globalAlpha=1;
    ['Seen 23:59','Offline','"Mai làm nha"'].forEach((s,k)=>{const q=popIn(p,0.2+k*0.18);scaled(760+(k%2)*60,220+k*90,q,()=>bubble(s,0,0,'#e6e9f7',20,'left'));});}},
  {sub:'Ai là teammate iu, ai là teammate tệ? Phải lật thẻ mới biết được!!!',draw(p){drawSky(state.t,'#1a1838','#3a2a50');
    for(let i=0;i<12;i++){const c=i%6,r=Math.floor(i/6);let x=250+c*130,y=220+r*150;const sw=Math.sin(state.t*3+i)*(p<0.5?40*(1-p*2):0);x+=sw;
      const fl=clamp((p-0.5-i*0.03)*5,0,1);const sx=Math.abs(Math.cos(fl*Math.PI));ctx.save();ctx.translate(x+G3.w/2,y+G3.h/2);ctx.scale(Math.max(0.04,sx),1);ctx.translate(-G3.w/2,-G3.h/2);
      if(fl<0.5)cardBack(false);else{const bad=i%4===3;rr(0,0,G3.w,G3.h,10);gink(bad?C.threat:C.cream,3);teamPortrait(4,4,G3.w-8,G3.h-(bad?30:44),bad?BADS[i%4]:GOODS[i%8]);if(bad)txt('Ối!',G3.w/2,G3.h-8,15,'#fff','center',900);else cardName(GOODS[i%8].name);}ctx.restore();}}},
  {sub:'Ghép đủ 8 cặp teammate iu trước deadline form team, tránh teammate tệ, và hãy để ý: bài sẽ bị tráo sau mỗi khoảng thời gian.',draw(p){drawSky(state.t,'#1a1838','#3a2a50');
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+state.t*0.4;ctx.save();ctx.translate(640+Math.cos(a)*520-G3.w/2,400+Math.sin(a)*230-G3.h/2);cardBack(false);ctx.restore();}
    challengeCard(p,2,['Tìm đủ 8 cặp cốt iu','coi chừng bị tráo bài']);}},
 ],
 [ // 4: đồng nghiệp AI
  {sub:'Sau bao trải nghiệm, Hiếu nhận ra mình mê làm product, làm game và growth marketing.',draw(p){bg3('#0d0f26');
    ['PRODUCT','GAME','GROWTH'].forEach((s,k)=>neon(s,300+k*340,200+(k%2)*60,[C.ai,C.hieu,C.green][k],p>0.15+k*0.2,58));
    drawHieu(640,680,1.6,'happy',{armR:-2.6});}},
  {sub:'Hiếu hỏi đồng nghiệp AI đủ thứ để học kỹ năng mới.',draw(p){ctx.drawImage(officeBg(),0,0);if(E3D.want()){desk(230,610,420);drawHieu(440,610,1.4,'happy',{sit:true,desk:'laptop',armL:-1.2,armR:-1.0});}else{desk(160,560,960);drawHieu(420,720,1.4,'happy',{sit:true,armL:-1.2,armR:-1.0});}drawRobot(860,720,1.4,'happy',1);
    ['Funnel là gì vậy?','Game loop hay là sao?','Viết giúp A/B test?'].forEach((s,k)=>{const q=popIn(p,0.1+k*0.2);scaled(420+k*30,170+k*90,q,()=>bubble(s,0,0,'#fff',20,'down'));});
    if(p>0.75)scaled(900,300,popIn(p,0.75),()=>bubble('Ok, để mình giải thích!',0,0,C.ai,20,'down'));}},
  {sub:'Nhưng Hiếu viết prompt dài lê thê, hỏi lan man, dán nguyên file 500 trang... nên token cạn nhanh như nước.',draw(p){ctx.drawImage(officeBg(),0,0);if(E3D.want()){desk(230,610,420);drawHieu(440,610,1.4,'happy',{sit:true,desk:'laptop'});}else{desk(160,560,960);drawHieu(380,720,1.4,'happy',{sit:true});}drawRobot(860,720,1.4,p>0.6?'tired':'happy',1-p*0.8);
    // giant prompt scroll unrolling from Hiếu to robot
    const len=ease(clamp(p*1.3,0,1))*560;rr(420,180,len,240,10);gink('#fff4dc',3,false);for(let k=0;k<10;k++){ctx.fillStyle=C.greyD;ctx.fillRect(440,200+k*21,Math.max(0,len-40-(k%3)*30),6);}
    ell(420+len,300,18,124);ink('#c8a060',3);txtO('Prompt 10.000 chữ',420+len/2,170,24,C.threat,'center',5);}},
  {sub:'Đồng nghiệp AI hết token giữa buổi mà Hiếu chưa kịp học gì cả!',draw(p){ctx.drawImage(officeBg(),0,0);if(E3D.want()){desk(230,610,420);drawHieu(440,610,1.4,'confused',{sit:true,desk:'laptop'});}else{desk(160,560,960);drawHieu(380,720,1.4,'confused',{sit:true});}drawRobot(800,720,1.7,'tired',0.04);
    if(Math.floor(state.t*3)%2)scaled(760,200,1,()=>{rr(-170,-40,340,80,16);pop(C.threat);txt('HẾT TOKEN',0,14,40,'#fff','center',900);});}},
  {sub:'Hãy chém sạch những thứ đốt token, giữ lại câu hỏi hay và context gọn, vì đó là thứ giúp Hiếu học.',draw(p){ctx.drawImage(officeBg(),0,0);
    [[300,560,0],[980,600,2],[520,640,4]].forEach(([x,y,t],k)=>{ctx.save();ctx.translate(x,y+Math.sin(state.t*2+k)*10);WASTE[t].draw(40);ctx.restore();});
    ctx.save();ctx.translate(780,560);ctx.shadowColor=C.green;ctx.shadowBlur=18;GOODI[0].draw(40);ctx.restore();
    const k=(state.t*0.8)%1;ctx.strokeStyle='rgba(61,224,255,0.9)';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lerp(150,1100,Math.max(0,k-0.2)),lerp(640,520,Math.max(0,k-0.2)));ctx.lineTo(lerp(150,1100,k),lerp(640,520,k));ctx.stroke();ctx.lineCap='butt';
    challengeCard(p,3,['Chém thứ tốn token','đừng chém thứ phát sáng xanh']);}},
 ],
];
// ==================== ENDING VIDEO ====================
function lessonNote(x,y,s,text,col){scaled(x,y,s,()=>{ctx.rotate(Math.sin(x)*0.05);rr(-150,-34,300,68,12);gink('#fff7d6',3);ctx.fillStyle=col;ctx.fillRect(-150,-34,10,68);txt(text,6,8,19,C.ink,'center',800);});}
function globe(x,y,r,t){ell(x,y,r,r);const g=ctx.createRadialGradient(x-r*0.3,y-r*0.3,r*0.2,x,y,r);g.addColorStop(0,'#3d8bff');g.addColorStop(1,'#163a8a');ctx.fillStyle=g;ctx.fill();
  ctx.save();ell(x,y,r,r);ctx.clip();ctx.fillStyle='#3fbf6a';for(let k=0;k<6;k++){const a=t*0.4+k*1.05;const cx=x+Math.sin(a)*r*0.8;if(Math.cos(a)<-0.2)continue;ctx.beginPath();ctx.ellipse(cx,y+[-0.4,0.1,0.45,-0.1,0.3,-0.55][k]*r,r*0.22*Math.max(0.2,Math.cos(a)),r*[0.18,0.3,0.14,0.22,0.12,0.1][k],0,0,7);ctx.fill();}ctx.restore();
  ell(x,y,r,r);ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.stroke();}
function star5(x,y,r,col){ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr2=k%2?r*0.42:r;ctx.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();}
function crown(x,y,s){scaled(x,y,s,()=>{ctx.beginPath();ctx.moveTo(-50,20);ctx.lineTo(-56,-30);ctx.lineTo(-26,-4);ctx.lineTo(0,-40);ctx.lineTo(26,-4);ctx.lineTo(56,-30);ctx.lineTo(50,20);ctx.closePath();ink(C.gold,4);[-56,0,56].forEach((cx,k)=>{ell(cx,[-30,-40,-30][k],7,7);ink(C.threat,2);});});}
const ENDCUT=[
  {sub:'Vượt qua 4 thử thách, Hiếu ngồi lại nhìn chặng đường đã qua và rút ra bài học cho riêng mình.',draw(p){drawSky(state.t,'#141238','#3a2a6b');
    drawHieu(640,700,1.5,'happy',{sit:true,bench:true});for(let i=0;i<4;i++){const a=state.t*0.9+i*Math.PI/2;shard(640+Math.cos(a)*200,300+Math.sin(a)*60,20,FRAGS[i].col,true);}
    [['Viết bằng giọng của mình',190,150],['Mạnh mẽ, biết lúc rời đi',1090,150],['Chọn đúng teammate iu',190,440],['Hỏi AI ngắn gọn, rõ ràng',1090,440]].forEach(([t,x,y],k)=>lessonNote(x,y,popIn(p,0.12+k*0.14),t,FRAGS[k].col));}},
  {sub:'Hiếu trưởng thành hơn sau mỗi trải nghiệm và tự lên kế hoạch cho hành trình phát triển sự nghiệp của Hiếu.',draw(p){ctx.drawImage(officeBg(),0,0);if(E3D.want()){desk(170,610,400);drawHieu(370,610,1.3,'happy',{sit:true,desk:'laptop',armL:-1.1,armR:-1.0});drawRobot(660,720,1.2,'happy',1);}else{desk(120,560,620);drawHieu(330,720,1.3,'happy',{sit:true,armL:-1.1,armR:-1.0});drawRobot(600,720,1.2,'happy',1);}
    rr(760,90,470,440,20);pnl(4,C.ai);txt('Kế hoạch sự nghiệp của Hiếu',995,140,26,C.ai,'center',900);
    ['Giữ giọng văn của chính mình','Mạnh mẽ hơn sau áp lực','Học từ teammate iu','Học AI cùng Claude','Hướng tới công ty game & app'].forEach((t,k)=>{const q=popIn(p,0.1+k*0.12);if(q<=0.01)return;ctx.globalAlpha=q;ell(800,196+k*68,16,16);ink(C.green,3);txt('✓',800,203+k*68,20,C.ink,'center',900);txt(t,828,203+k*68,20,C.text,'left',800);ctx.globalAlpha=1;});}},
  {sub:'Hiếu mê game từ nhỏ, chơi game rất nhiều và tò mò làm sao để tạo ra được 1 con game vạn người mê. Giờ Hiếu muốn định hướng bản thân vào làm ở công ty game hoặc app, trong vai trò growth marketing và product owner.',draw(p){bg3('#0d0f26');
    neon('GROWTH MARKETING',360,150,C.green,p>0.15,40);neon('PRODUCT OWNER',920,150,C.ai,p>0.35,40);
    // growth chart
    rr(120,220,420,260,16);pnl(3,C.green);ctx.strokeStyle=C.green;ctx.lineWidth=6;ctx.lineJoin='round';ctx.beginPath();const k=ease(clamp(p*1.4,0,1));for(let i=0;i<=8;i++){const t=i/8;if(t>k)break;ctx.lineTo(150+t*360,450-Math.pow(t,1.6)*200-Math.sin(i*1.7)*14);}ctx.stroke();txt('Người chơi mỗi ngày',330,252,18,C.text,'center',800);
    // backlog board
    rr(740,220,420,260,16);pnl(3,C.ai);txt('Backlog',950,252,18,C.text,'center',800);['Tính năng mới','Sự kiện Tết','Bảng xếp hạng'].forEach((t,j)=>{const q=popIn(p,0.3+j*0.15);scaled(950,300+j*58,q,()=>{rr(-170,-22,340,44,10);gink(j===0?C.gold:'#fff',3);txt(t,0,7,18,C.ink,'center',800);});});
    drawHieu(640,700,1.3,'happy',{armR:-2.6});}},
  {sub:'Và ước mơ lớn hơn của Hiếu là đưa nhiều game Việt Nam vươn ra thế giới hơn nữa, và cùng các tiền bối trong ngành sản xuất ra nhiều game hay đến tay người chơi Việt.',draw(p){drawSky(state.t,'#0b0d2a','#24205a');globe(640,330,190,state.t);
    const vx=640+Math.sin(state.t*0.4+1.2)*60,vy=300;rr(vx-34,vy-24,68,48,6);gink('#da251d',3);star5(vx,vy,14,'#ffde00');
    [[260,150],[1020,160],[230,520],[1060,500],[640,90]].forEach(([x,y],k)=>{const q=ease(clamp((p-0.15-k*0.1)*3,0,1));if(q<=0)return;ctx.strokeStyle=C.gold;ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(vx,vy);ctx.lineTo(lerp(vx,x,q),lerp(vy,y,q));ctx.stroke();ctx.setLineDash([]);if(q>=1)scaled(x,y,1,()=>bubble('PLAY ▶',0,0,C.gold,18,'down'));});
    txtO('MADE IN VIETNAM',640,600,40,C.gold,'center',7,900);if(p>0.5)txtO('Game hay cho người chơi Việt',640,650,24,'#fff','center',5,800);}},
  {sub:'10 năm sau...',draw(p){ctx.fillStyle='#07061a';ctx.fillRect(0,0,W,H);for(let i=0;i<40;i++){const a=i*2.4+state.t*0.3,r=(i*37+state.t*120)%700;ctx.fillStyle='rgba(180,200,255,0.5)';ctx.fillRect(640+Math.cos(a)*r,360+Math.sin(a)*r*0.6,3,3);}
    clock(640,270,110,state.t*8,(state.t*96)%60);const yr=Math.round(lerp(2026,2036,ease(clamp(p*1.6,0,1))));txtO(String(yr),640,470,64,C.gold,'center',8,900);txtO('10 NĂM SAU',640,560,44,'#fff','center',7,900);}},
  {sub:'Hiếu đã thành Product Manager, master AI và cùng các nghẹo thủ đưa game Việt vươn tầm thế giới, từ đó... người trong ngành gọi Hiếu là AI Vjp Pr0 ❧༺Bá•Chủ•SV༻❧ ❧ ๖ۣۜVô๖ۣۜĐịch๖ۣۜThiên๖ۣۜHạ• ❧༺Gánh•Cả•Thế•Giới༻❧ ⚡ Vô•Địch ︵❀độccôcầubại‿❀',draw(p){drawSky(state.t,'#1a0f3a','#5a2a5a');
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2+state.t*0.3;ctx.fillStyle=i%2?'rgba(255,210,80,0.10)':'rgba(255,255,255,0.04)';ctx.beginPath();ctx.moveTo(640,380);ctx.arc(640,380,900,a,a+0.22);ctx.fill();}
    rr(470,560,340,60,8);gink(C.gold,4);txt('#1',640,600,32,C.ink,'center',900);drawHieu(640,560,1.6,'happy',{armR:-2.7,armL:2.7});crown(640,(E3D.on?282:330)+Math.sin(state.t*3)*4,0.9);
    rr(60,120,360,300,18);pnl(4,C.gold);txt('Bảng xếp hạng thế giới',240,160,20,C.gold,'center',900);[['1','Hiếu Vjp Pr0',C.gold],['2','Người khác',C.text],['3','Người khác nữa',C.text]].forEach(([n,t,c],k)=>{txt(n,100,215+k*60,26,c,'left',900);txt(t,140,215+k*60,22,c,'left',800);});
    ['Product Manager','Master AI','AI Vjp Pr0'].forEach((t,k)=>{const q=popIn(p,0.2+k*0.15);scaled(1030,170+k*110,q,()=>{rr(-180,-34,360,68,34);pop(k===0?C.threat:k===1?C.ai:C.green);txt(t,0,9,22,C.ink,'center',900);});});}},
];
const CUT_SEC=5.2,CUT_LEAD=0.5,CUT_TAIL=1.3;
scenes.cut={
  enter(i){this.fi=i;this.i=0;this.t=0;this.vp=false;SFX.ting();VOX.preload();},
  list(){return this.fi<4?CUTS[this.fi]:ENDCUT;},
  vid(i=this.i){return this.fi<4?`k${this.fi+1}_${i+1}`:`e_${i+1}`;},
  voiced(i=this.i){return VOX.has(this.vid(i));},
  dur(i=this.i){const s=this.list()[i].sub;const base=CUT_SEC+(s.length>80?1:0)+Math.max(0,(s.length-120)/40);return this.voiced(i)?Math.max(3.4,CUT_LEAD+VOX.dur(this.vid(i))+CUT_TAIL):base;},
  update(dt){if(state.muted&&VOX.speaking())VOX.stop();this.t+=dt;if(!this.vp&&this.t>=CUT_LEAD){this.vp=true;if(this.voiced())VOX.play(this.vid());}if(this.t>=this.dur())this.next();},
  next(){VOX.stop();this.vp=false;this.i++;this.t=0;if(this.i>=this.list().length){this.done();return;}SFX.ting();},
  prev(){VOX.stop();this.vp=false;this.i=Math.max(0,this.i-1);this.t=0;},
  done(){VOX.stop();if(this.fi>=4)go('credits');else go(FRAGS[this.fi].mg);},
  draw(){
    const list=this.list(),sc=list[this.i],p=clamp(this.t/this.dur(),0,1),f=this.fi<4?FRAGS[this.fi]:{title:'Kết · Hiếu sau 4 trauma',col:C.gold};
    const FS=0.8,FX=(W-W*FS)/2,FY=50;const g3=E3D.want();if(!g3){ctx.fillStyle='#05040f';ctx.fillRect(0,0,W,H);}
    ctx.save();ctx.translate(FX,FY);ctx.scale(FS,FS);ctx.beginPath();ctx.roundRect(0,0,W,H,18);ctx.clip();
    const z=1+p*0.05;ctx.translate(640,360);ctx.scale(z,z);ctx.translate(-640,-360);sc.draw(p);
    ctx.setTransform(1,0,0,1,0,0);ctx.restore();
    if(g3){ctx.beginPath();ctx.rect(0,0,W,H);ctx.roundRect(FX,FY,W*FS,H*FS,18);ctx.fillStyle='#05040f';ctx.fill('evenodd');}
    {const fd=Math.min(this.t*3,1,(this.dur()-this.t)*3);ctx.fillStyle=`rgba(0,0,0,${1-clamp(fd,0,1)})`;ctx.fillRect(FX,FY,W*FS,H*FS);}
    rr(FX,FY,W*FS,H*FS,14);ctx.lineWidth=3;ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.stroke();
    // overall progress
    let tot=0,el=0;list.forEach((s,k)=>{const d=this.dur(k);tot+=d;if(k<this.i)el+=d;});el+=this.t;
    ctx.fillStyle='rgba(255,255,255,0.15)';ctx.fillRect(0,H-6,W,6);ctx.fillStyle=f.col;ctx.fillRect(0,H-6,W*el/tot,6);
    {const pr=f.title.split('·');font(14,900);const tw=ctx.measureText(pr[0].trim()).width+20;rr(20,12,tw,26,13);ctx.fillStyle=f.col;ctx.fill();txt(pr[0].trim(),20+tw/2,30,14,C.ink,'center',900);txt(pr[1].trim(),32+tw,31,17,C.text,'left',800);}
    const n=Math.floor(clamp(this.voiced()?(this.t-CUT_LEAD)/Math.max(0.5,VOX.dur(this.vid())*0.92):this.t/(this.dur()*0.55),0,1)*sc.sub.length);
    let fsz=22,lines=wrapLines(sc.sub,1120,22,700);if(lines.length>2){fsz=19;lines=wrapLines(sc.sub,1200,19,700);}const lh=fsz+7;const shown=sc.sub.slice(0,n);let used=0;let y=lines.length>2?H-14-(lines.length-1)*lh-8:lines.length>1?660:674;
    if(lines.length>2){ctx.fillStyle='rgba(7,6,26,0.7)';ctx.fillRect(0,y-fsz-6,W,H-(y-fsz-6));}
    for(const l of lines){const part=shown.slice(used,used+l.length);txt(part,640,y,fsz,'#fff','center',700);used+=l.length+1;y+=lh;}
    txt(`${Math.ceil(tot-el)}s · Space: cảnh tiếp`,640,30,15,C.grey,'center',600);
    button('Bỏ qua video ›',1070,6,190,36,()=>{SFX.click();this.done();},{size:16});
    if(this.i>0)button('‹ Cảnh trước',900,6,160,36,()=>{SFX.click();this.prev();},{size:16,color:C.panel2,tc:C.text});
  },
  key(k){if(k===' '||k==='Enter'||k==='ArrowRight')this.next();if(k==='ArrowLeft')this.prev();if(k==='Escape')this.done();},
  pdown(){this.next();}
};

// ==================== TUTORIAL ====================
// steps: {r:[x,y,w,h] | fn -> rect, t:'title', d:'text', anim:{from,to} }
const TUTS={};
function startTut(i){const steps=TUTS[i];if(!steps)return;state.tut={i,k:0,t:0,steps};}
function endTut(){if(!state.tut)return;state.tutSeen=state.tutSeen||{};state.tutSeen[state.tut.i]=true;state.tut=null;SFX.click();}
function tutNext(){const u=state.tut;if(!u)return;SFX.click();u.k++;u.t=0;if(u.k>=u.steps.length)endTut();}
function drawTut(){const u=state.tut;if(!u)return;u.t+=1/60;const st=u.steps[u.k];const sc=scenes[state.scene];
  const r=typeof st.r==='function'?st.r.call(sc):st.r;const a=ease(clamp(u.t*4,0,1));
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);if(r){ctx.roundRect(r[0]-8,r[1]-8,r[2]+16,r[3]+16,16);}ctx.fillStyle=`rgba(6,5,20,${0.72*a})`;ctx.fill('evenodd');ctx.restore();
  if(r){const pu=0.5+0.5*Math.sin(state.t*5);ctx.save();ctx.shadowColor=C.gold;ctx.shadowBlur=18*pu;ctx.beginPath();ctx.roundRect(r[0]-8,r[1]-8,r[2]+16,r[3]+16,16);ctx.lineWidth=4;ctx.strokeStyle=C.gold;ctx.setLineDash([14,8]);ctx.lineDashOffset=-state.t*30;ctx.stroke();ctx.restore();ctx.setLineDash([]);}
  if(st.demo)st.demo(u.t);
  if(st.anim){const [fx,fy]=st.anim.from,[tx,ty]=st.anim.to;const k=(u.t*0.6)%1.3;const q=ease(clamp((k-0.15)/0.8,0,1));const hx=lerp(fx,tx,q),hy=lerp(fy,ty,q);
    if(st.anim.trail&&q>0){ctx.strokeStyle='rgba(61,224,255,0.85)';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lerp(fx,tx,Math.max(0,q-0.35)),lerp(fy,ty,Math.max(0,q-0.35)));ctx.lineTo(hx,hy);ctx.stroke();ctx.lineCap='butt';}
    tapHand(hx,hy,k<0.15||k>0.95);}
  // card
  const cw=470;let cx,cy;const ch=st.h||(128+wrapLines(st.d,cw-40,16,600).length*21.6+52);
  if(!r){cx=640-cw/2;cy=280;}else{cx=clamp(r[0]+r[2]/2-cw/2,20,W-cw-20);cy=r[1]+r[3]+24;if(cy+ch>H-10){cy=r[1]-ch-24;}if(cy<10){cx=r[0]+r[2]+24>W-cw-20?r[0]-cw-24:r[0]+r[2]+24;cx=clamp(cx,20,W-cw-20);cy=clamp(r[1]+r[3]/2-ch/2,70,H-ch-20);}}
  if(st.at){cx=st.at[0];cy=st.at[1];}
  ctx.globalAlpha=a;rr(cx,cy,cw,ch,18);pnl(3,FRAGS[u.i].col);
  chip(`Hướng dẫn ${u.k+1}/${u.steps.length}`,cx+78,cy+34,C.ink,FRAGS[u.i].col,13);
  txt(st.t,cx+20,cy+70,22,C.gold,'left',900);wrap(st.d,cx+20,cy+98,cw-40,16,1.35,C.text,'left',600);
  ctx.globalAlpha=1;
  const last=u.k===u.steps.length-1;buttons=[];
  button(last?'Chơi thôi!':'Tiếp ›',cx+cw-150,cy+ch-58,130,42,tutNext,{size:17});
  button('Bỏ qua hướng dẫn',cx+cw-330,cy+ch-58,170,42,endTut,{size:15,color:C.panel2,tc:C.text});
  txt('Enter: tiếp · Esc: bỏ qua',cx+cw-20,cy+34,13,'#9aa0c8','right',600);
}
function tapHand(x,y,press){ctx.save();ctx.translate(x,y);ctx.rotate(-0.35);const k=press?0.88:1;ctx.scale(k,k);
  ctx.beginPath();ctx.roundRect(-24,40,20,28,10);ink(C.skin,3);
  ctx.beginPath();ctx.roundRect(-12,30,46,44,15);ink(C.skin,3);
  ctx.strokeStyle=C.skinD;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(8,34);ctx.lineTo(8,50);ctx.moveTo(21,34);ctx.lineTo(21,50);ctx.stroke();
  ctx.beginPath();ctx.roundRect(-9,0,18,50,9);ink(C.skin,3);
  ctx.beginPath();ctx.roundRect(-5,3,10,10,4);ink('#ffe7d6',2);
  rr(-14,72,52,18,6);ink(C.ai,3);
  ctx.restore();if(press){ctx.strokeStyle=C.gold;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.stroke();}}

TUTS[0]=[
  {r:[36,80,600,552],t:'Bài đăng 6 câu',d:'Bài đăng cần 6 câu ca dao, tục ngữ hoặc thơ Việt Nam. Mỗi hàng có 3 ô trống. Hàng nào ghép câu nào cũng được, miễn là câu đúng.',at:[700,200]},
  {r:[650,76,610,556],t:'Đống chữ trộn lẫn',d:'Các câu bị xé thành từng cụm, xào chung với văn AI sáo rỗng. Kéo cụm vào ô để ghép, thả lại vào đống để gỡ. Cụm nào bị đè thì kéo cụm phía trên ra chỗ khác.',at:[150,200]},
  {r:[36,80,600,92],t:'Kéo vào ô',d:'Kéo 3 cụm của một câu vào 3 ô theo đúng thứ tự, ví dụ: Có công mài sắt · có ngày · nên kim. Đủ ô thì hàng tự chấm: xanh là đúng; vàng là đúng câu nhưng sai thứ tự (-2s); đỏ là sai, các cụm bay về đống (-5s).',anim:{from:[900,400],to:[140,145]},at:[700,330]},
  {r:[36,640,600,60],t:'3 lượt cầu cứu',d:'Cầu cứu tổ copywriting (phím 1): tổ lôi cả câu của hàng đang chọn ra khỏi đống và xếp sẵn thứ tự ở đầu đống. Bạn có 3 lượt.',at:[680,300]},
  {r:[614,8,260,42],t:'Canh thời gian',d:'Ghép đủ 6 câu trước khi hết giờ. Đoán bừa sẽ bị trừ giờ, nên nhẩm câu trong đầu trước khi kéo.'},
];
TUTS[1]=[
  {r:[294,10,260,38],t:'Xả stress',d:'Hiếu đang stress 100%. Khóc để kéo thanh này về 0% là thắng.'},
  {r:[40,620,220,66],t:'Giữ để khóc',d:'Giữ phím Space hoặc giữ nút này để khóc. Khóc càng lâu tiếng càng to.',anim:{from:[150,560],to:[150,650]}},
  {r:[0,56,W,96],t:'Theo dõi chị sếp',d:'Chị sếp đi tuần trên hành lang. Khóc to khi chị ở gần thì thanh Nghi ngờ tăng vọt. Đầy thanh là bị bắt.'},
  {r:[636,206,628,358],t:'Trèo vách',d:'Cửa khoang nháy đỏ là chị sắp mở. Bấm ←/→ hoặc bấm khoang bên cạnh để trèo qua vách sang khoang đã kiểm.',anim:{from:[1140,380],to:[960,380]},at:[100,230]},
  {r:[290,620,200,66],t:'Xả nước',d:'Bấm phím F hoặc nút này để xả nước, tiếng nước sẽ che tiếng khóc trong vài giây. Chỉ có 3 lượt, nên để dành lúc nguy cấp.'},
];
TUTS[2]=[
  {r:[36,80,634,596],t:'Lật thẻ',d:'Bấm một thẻ để lật. Hai thẻ giống nhau là một cặp cốt iu, ghép được thì giữ lại trong đội.',anim:{from:[400,400],to:[300,320]},at:[740,200]},
  {r:[36,80,634,596],t:'Cẩn thận teammate tệ',d:'Có 4 thẻ lẻ là teammate tệ: lật trúng sẽ mất năng lượng. Lúc đầu, hai thẻ của một cặp nằm gần nhau (cách tối đa 2 ô).',at:[740,200]},
  {r:[36,80,634,596],t:'Tráo bài!',d:'Cứ khoảng 14 giây, toàn bộ thẻ còn úp bị gom lại xào lộn xộn rồi chia ra chỗ mới. Trước khi xào sẽ có đếm ngược 3 giây, tranh thủ ghép nhanh nhé!',at:[740,200]},
  {r:[716,92,528,54],t:'Năng lượng và deadline',d:'Hết năng lượng là burnout, hết giờ là trễ deadline. Ghép đủ 8 cặp để thắng.'},
  {r:[724,548,250,48],t:'Bạn bè feedback',d:'Bấm phím Q hoặc nút này để nhìn cả bàn trong 1 giây. Bạn có 2 lượt.'},
  {r:[990,548,246,48],t:'Skill ẩn',d:'Có vài người "gánh team" giấu trong bàn. Ghép được cặp đó sẽ mở thêm một skill mới.'},
];
const WASTE_FX=['Viết dài dòng, đốt token vô ích','Chém sau 25 giây: tách làm 2','500 trang nặng trịch','Lạc đề, hỏi lòng vòng','Ảnh nặng không cần thiết','Bấm lại liên tục','Chém xong: tách thành 3 tab nhỏ','Log dài, AI đọc mệt','Hét không làm AI hiểu hơn','Emoji không chứa thông tin','AI phải đoán, trả lời sai','Bỏ hết, bắt đầu lại từ 0'];
const GOOD_FX=['Hỏi đúng thứ cần học','Chỉ đưa thông tin cần thiết','Nói rõ muốn đạt được gì','Tóm ý trước khi hỏi','Thử trước, hỏi chỗ bí'];
const POW_FX=['+20 token cho đồng nghiệp','Mọi thứ chậm lại 4 giây','Ngẫu nhiên: +15% học, bom spam hoặc +12 token','Học x2 trong 6 giây','Chém sạch thứ tốn token trên màn'];
function itemGrid(list,fx,col,glow,y0,cols=6){list.forEach((d,k)=>{const cw=1240/cols,x=20+cw*(k%cols)+cw/2,y=y0+Math.floor(k/cols)*150;
  rr(x-cw/2+6,y-56,cw-12,140,14);ctx.fillStyle='rgba(10,12,36,0.85)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=col;ctx.stroke();
  ctx.save();ctx.translate(x,y-14);if(glow){ctx.shadowColor=glow;ctx.shadowBlur=16;}d.draw(28);ctx.restore();
  txt(d.name,x,y+38,14,col,'center',900);wrapLines(fx[k],cw-24,12,600).slice(0,2).forEach((l,j)=>txt(l,x,y+56+j*14,12,'#d6d9f5','center',600));});}
TUTS[3]=[
  {r:null,t:'Vuốt để chém',d:'Giữ chuột (hoặc ngón tay) và vuốt qua vật thể bay lên để chém nó.',anim:{from:[300,560],to:[980,420],trail:true},at:[405,150],
   demo(t){ctx.save();ctx.translate(640,500);WASTE[0].draw(42);ctx.restore();txtO(WASTE[0].name,640,570,16,'#fff','center',4,800);}},
  {r:null,t:'12 thứ đốt token: CHÉM!',d:'Chém trúng: Hiếu học thêm 2%. Để lọt xuống đáy: đồng nghiệp mất 7 token. Chém 3 cái liền tay được combo x1,5.',at:[405,20],
   demo(t){itemGrid(WASTE,WASTE_FX,'#ffffff',null,300);}},
  {r:null,t:'5 thứ giúp học: ĐỪNG CHÉM',d:'Những thứ này phát sáng xanh lá. Để chúng bay qua thì Hiếu học thêm 3,5%. Chém nhầm sẽ mất 14 token.',at:[405,60],
   demo(t){itemGrid(GOODI,GOOD_FX,C.green,C.green,380,5);}},
  {r:null,t:'5 vật phẩm vàng: chém để nhận quà',d:'Vật phẩm vàng thỉnh thoảng mới xuất hiện. Chém trúng là kích hoạt ngay.',at:[405,60],
   demo(t){itemGrid(POWI,POW_FX,C.gold,C.gold,380,5);}},
  {r:null,t:'Trùm và sự kiện bất ngờ',d:'Khi Hiếu học được 50%, "Prompt 10.000 chữ" xuất hiện: chém đủ 5 nhát để +15% học. Thỉnh thoảng có sự kiện ngẫu nhiên kéo dài vài giây.',at:[405,20],
   demo(t){ctx.save();ctx.translate(200,430);BOSSI.draw(50);ctx.restore();txt('Prompt 10.000 chữ',200,520,15,C.threat,'center',900);txt('Chém 5 nhát · +15% học',200,540,13,'#d6d9f5','center',600);
     [['Deadline gấp','Một loạt prompt rác bay tới cùng lúc',C.threat],['AI bị ảo giác','Trong 6 giây, mọi thứ mất tên và ánh sáng, phải nhìn hình mà chém','#d9a0ff'],['Claude nâng cấp','Học x2 trong 6 giây',C.green]].forEach(([a,b,c],k)=>{const x=480+k*270;rr(x-120,360,240,140,14);ctx.fillStyle='rgba(10,12,36,0.85)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=c;ctx.stroke();txt(a,x,400,18,c,'center',900);wrapLines(b,210,14,600).forEach((l,j)=>txt(l,x,428+j*18,14,'#d6d9f5','center',600));});}},
  {r:[356,14,420,40],t:'Token đồng nghiệp',d:'Token về 0% là thua. Giữ token bằng cách chém sạch rác và đừng chém nhầm thứ xanh lá.'},
  {r:[820,66,440,58],t:'Hiếu học được',d:'Đưa thanh này lên 100% là thắng.'},
  {r:[846,4,238,48],t:'Kỹ năng: Hội cốt iu',d:'Bấm nút này hoặc phím Space: cả hội cốt iu chém sạch màn hình, rồi chém hộ mọi thứ rác bay lên trong 6 giây (mỗi nhát +3% học). Dùng 2 lần. Kỹ năng này mở khóa khi bạn thắng Trauma 3 mà không bỏ qua.'},
];

// ==================== CREDITS ====================
const CREDITS=[
  ['h','HÍU TỚI NÈ'],['s','Hành trình của Minh Hiếu'],['gap'],
  ['r','Diễn viên chính','Minh Hiếu (kiêm luôn vai phụ và quần chúng)'],
  ['r','Đạo diễn kiêm biên kịch','Minh Hiếu, tự viết bằng giọng của mình'],
  ['r','Growth Marketer','Minh Hiếu, kéo người chơi tò mò thành con nghẹo'],
  ['r','Product Owner','Minh Hiếu, chốt backlog nhanh hơn sếp đổi ý'],
  ['r','Prompt Engineer','Minh Hiếu, vibe code ra sản phẩm này'],
  ['r','Chuyên gia vượt trauma','Minh Hiếu, vượt qua 4/4 thử thách'],
  ['r','Cựu vô địch khóc trong toilet','Minh Hiếu (đã giải nghệ)'],
  ['gap'],['t','Hội cốt iu đồng hành'],
  ['n','Big corp để ý tụi em 1 tí'],['n','2 nam nhân này thế mà lại hay'],['n','Case này tụi tui chan được không'],['n','Bánh bèo bột tôm'],['n','Mar sói'],['n','Genplay'],['n','B0n 4nk N4t k0'],['n','Pos3don'],
  ['gap'],['t','Danh hiệu sau 10 năm'],['n',"AI Vjp Pr0 ❧༺Bá•Chủ•SV༻❧"],['n',"❧ ๖ۣۜVô๖ۣۜĐịch๖ۣۜThiên๖ۣۜHạ• ❧༺Gánh•Cả•Thế•Giới༻❧"],['n',"⚡ Vô•Địch ︵❀độccôcầubại‿❀"],['n',"AI ๖ۣۜMa•Tôn๖ۣۜĐa•Mô•Thức"],['n',"⚡ Cửu•Chuyển•AI•Huyền•Công"],['n',"༺Thái•Thượng•Lão•Prompt༻"],['n',"︵❀Nghịch•Thiên•Đổi•Weights‿❀"],['n',"❧༺Chân•Nhân•AGI•Vjp༻❧"],['n',"๖ۣۜTịch•Tà•Code•Kiếm"],['n',"AI ༺Đoạn•Tuyệt•Server•Ảo༻❧༺AI•Vjp•Pr0•Max•Ping•999༻❧"],['n',"๖ۣۜVô•Địch•Cân•Cả•OpenAI๖ۣۜ"],['n',"⚡ ︵❀Chấp•Hết•Agent•Workflow‿❀ ⚡"],['n',"༺Thiên•Hạ•Đệ•Nhất•Copy•Paste༻"],['n',"๖ۣۜĐộc•Tôn•Màn•Hình•Xanh๖ۣۜ"],['n',"❧༺Minh•Hiếu•Tái•Xuất•Giang•Hồ•AI༻❧"],['n',"︵❀Không•AI•Nào•Sánh•Kịp‿❀❧༺Chúa•Tể•API༻❧"],['n',"๖ۣۜĐộc•Cô•GPU๖ۣۜVô•Địch"],['n',"⚡ Phá•Đảo•Latency"],['n',"༺Thần•Prompt•Tái•Sinh༻"],['n',"︵❀Kẻ•Hủy•Diệt•KPI‿❀"],['n',"๖ۣۜBá•Đạo•Cluster๖ۣۜSV"],['n',"❧༺Vua•Cày•Benchmark༻❧AI ༺Prompt•Thần•Chưởng༻"],['n',"๖ۣۜZero•Shot๖ۣۜCân•Server"],['n',"LLM ❧༺Không•Cần•Context༻❧"],['n',"⚡ Auto•Regress•Vô•Song"],['n',"︵❀Hallucinate•Đỉnh•Cao‿❀"],['n',"๖ۣۜToken•Vô•Hạn๖ۣۜBá•Đạo"],['n',"AI ༺Fine•Tune•Thiên•Hạ༻AI ༺404•Not•Found•Cảm•Xúc༻"],['n',"๖ۣۜOut•Of•Memory๖ۣۜVô•Đối"],['n',"⚡ Rate•Limit•Độ•Cầu•Bại"],['n',"︵❀Stack•Overflow•Thiên•Hạ‿❀"],['n',"❧༺BSOD•Màn•Hình•Xanh•Chấp•Hết༻❧"],['n',"๖ۣۜTimeout•Cả•Thế•Giới๖ۣۜ❧༺Thánh•Nhân•AGI•Vjp•Pr0༻❧"],['n',"๖ۣۜĐạo•Tổ•Vector•DB๖ۣۜ"],['n',"⚡ Embedding•Cân•Cả•Vũ•Trụ"],['n',"︵❀Tế•Lễ•GPU•Đêm•Khuya‿❀"],['n',"AI ༺Phán•Quyết•Astra•6༻"],['n',"๖ۣۜQuỳ•Xuống•Trước•Fable•5.2๖ۣۜAI ๖ۣۜVjp•Pr0๖ۣۜ ❧༺Bá•Đạo•Token༻❧ ⚡"],['n',"︵❀Chúa•Tể•Prompt•Độ•Cầu•Bại‿❀"],['n',"❧༺Minh•Hiếu•Thần•Tốc•Vô•Song༻❧"],['n',"๖ۣۜCân•Cả•Dải•Ngân•Hà•LLM๖ۣۜ"],['n',"⚡ ༺Đỉnh•Cao•Chói•Lọi•Không•Dây•Mạng༻ ⚡"],['n',"❧ ๖ۣۜVô•Danh•AI๖ۣۜ • ︵❀Huyền•Thoại•SV•Vjp‿❀ ❧"],
  ['gap'],['t','Đặc biệt cảm ơn'],['n','Bạn, người đã giúp Hiếu vượt qua 4 trauma'],
  ['gap'],['gap'],['h','Híu tới nè!'],['s','Hẹn gặp lại ở server thế giới'],
];
scenes.credits={
  enter(){this.y=H+20;this.t=0;this.endT=0;this.left=false;SFX.win();},
  total(){let h=0;for(const c of CREDITS)h+=c[0]==='gap'?50:c[0]==='h'?80:c[0]==='r'?66:44;return h;},
  update(dt){this.t+=dt;this.y-=dt*62*(keysDown[' ']||mouse.down?4:1);if(Math.floor(this.t*10)%5===0)burst(R(80,1200),R(60,660),pick([C.gold,C.ai,C.hieu,C.green]),1,120);if(this.y<-this.total()+300)this.endT=(this.endT||0)+dt;if(this.endT>2.5)this.done();},
  done(){if(this.left)return;this.left=true;go('finale');},
  draw(){if(E3D.want()){E3D.env('town',{cam:{pos:new E3D.T.Vector3(0,2.6,16),look:new E3D.T.Vector3(0,4.2,0)}});}else{const sg=ctx.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#8fd3ff');sg.addColorStop(1,'#e8f7ff');ctx.fillStyle=sg;ctx.fillRect(0,0,W,H);}
    {rr(110,0,900,H,0);const pg=ctx.createLinearGradient(110,0,1010,0);pg.addColorStop(0,'rgba(255,255,255,0)');pg.addColorStop(0.12,'rgba(255,253,246,0.8)');pg.addColorStop(0.88,'rgba(255,253,246,0.8)');pg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=pg;ctx.fill();}
    drawHieu(1110,690,1.2,'happy',{armR:-2.4+Math.sin(this.t*6)*0.4});crown(1110,482,0.55);
    let y=this.y;const cx=560;
    for(const c of CREDITS){const k=c[0];if(k==='gap'){y+=50;continue;}
      const a=clamp(Math.min((y-40)/80,(H-y)/80),0,1);ctx.globalAlpha=a;
      if(k==='h'){txtO(c[1],cx,y+50,56,C.gold,'center',8,900);y+=80;}
      else if(k==='s'){txt(c[1],cx,y+30,22,'#1b6fd1','center',800);y+=44;}
      else if(k==='t'){txt(c[1],cx,y+30,24,'#c26a00','center',900);y+=44;}
      else if(k==='n'){font(22,700);const w=ctx.measureText(c[1]).width;const fs=w>860?Math.max(13,Math.floor(22*860/w)):22;txt(c[1],cx,y+30,fs,'#1d2040','center',700);y+=44;}
      else if(k==='r'){txt(c[1],cx,y+26,17,'#5a6088','center',700);txt(c[2],cx,y+54,24,'#15112b','center',800);y+=66;}
      ctx.globalAlpha=1;}
    {const g=ctx.createLinearGradient(0,H-90,0,H);g.addColorStop(0,'rgba(255,253,246,0)');g.addColorStop(0.6,'rgba(255,253,246,0.92)');ctx.fillStyle=g;ctx.fillRect(0,H-90,W,90);}
    txt('Giữ Space hoặc giữ chuột để chạy nhanh',640,706,14,'#4a5070','center',700);
    button('Bỏ qua ›',1110,14,150,40,()=>{SFX.click();this.done();},{size:16,color:C.panel2,tc:C.text});
  },
  key(k){if(k==='Escape'||k==='Enter')this.done();}
};
