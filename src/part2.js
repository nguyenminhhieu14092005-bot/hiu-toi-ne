// ==================== STORY DATA ====================
const FANCY='꧁༺Ɓá•Ƈɦủ•𝒮𝒱༻꧂ ๖ۣۜVô๖ۣۜĐịch๖ۣۜThiên๖ۣۜHạ• ꧁༺Gánh•Cả•Thế•Giới༻꧂⚡ Ѵô•Địch ︵✿độ𝘤𝘤ô𝘤ầ𝘶𝘣ạ𝘪‿✿';
const FRAGS=[
  {id:1,title:'Trauma 1 · Năm nhất & ngoại khóa',short:'Năm nhất',col:C.green,mg:'mg1',
   story:'Năm nhất đại học, Hiếu lao vào đủ thứ hoạt động ngoại khóa: viết content, chạy sự kiện, làm social media. Có AI giúp Hiếu viết content và lên kịch bản video siu nhanh.\nRồi một ngày, bài nào trên fanpage đọc lên cũng chung một văn phong, mọi người dần dần lướt qua và không muốn đọc nữa. Không còn ai thấy giọng văn quen thuộc trong chính bài viết của Hiếu. Hiếu buồn vì đã tự đánh mất văn phong của chính mình T_T',
   challenge:'Ca dao, tục ngữ và thơ Việt bị xé thành từng cụm, xào chung với văn AI sáo rỗng. Bạn cần ghép lại đủ 6 câu, ghép vào hàng nào cũng được.',
   how:'Kéo 3 cụm của một câu vào 3 ô theo đúng thứ tự. Khi đủ ô, hàng sẽ tự chấm. Bí thì có 3 lượt cầu cứu tổ copywriting: tổ lôi cả câu ra và xếp sẵn thứ tự ở đầu đống.',
   lesson:'AI có thể viết rất nhanh nhưng chưa đủ bối cảnh để biến các con chữ chứa cảm xúc chân thành, vậy nên hãy chỉ tham khảo khả năng generate nội dung thần tốc của AI thôi chứ không để AI trở thành output của mình nha!'},
  {id:2,title:'Trauma 2 · Chị sếp hung dữ',short:'Thực tập',col:C.threat,mg:'mg2',
   story:'Lần đầu đi intern, Hiếu thấy môi trường công sở rối như tơ vò, còn chị sếp thì... không nương tay. Hiếu bị chê kỹ năng yếu, bị chê thiếu chủ động, bị chê lười học hỏi.\nGiờ nghỉ trưa, Hiếu trốn vào toilet khóc cho hết buồn, nhưng tuyệt đối không để chị sếp nghe thấy.',
   challenge:'Khóc càng to thì xả stress càng nhanh, nhưng cũng càng dễ bị nghe thấy. Chị sếp đi tìm Hiếu, mở cửa từng khoang toilet, và càng về sau càng mở nhiều khoang.',
   how:'Giữ Space (hoặc nút Khóc) để khóc. Khi cửa khoang nháy đỏ, bấm ←/→ hoặc bấm vào khoang bên cạnh để trèo vách sang. Bấm F để xả nước che tiếng khóc. Xả hết stress là thắng.',
   lesson:'Bị mắng đôi khi là thử thách để người ta muốn Hiếu mạnh mẽ hơn trước những thử thách trong cuộc sống và tăng khả năng chịu đựng, nhưng đồng nghiệp với nhau mà không chừa đường lui như zị thì Hiếu nên nghỉ việc và sang công ty khác 🤞'},
  {id:3,title:'Trauma 3 · Cốt iu giải case',short:'Giải case',col:C.gold,mg:'mg3',
   story:'Hiếu đam mê thi các cuộc giải case từ marketing, business tới start-up. Ở các cuộc thi, Hiếu gặp những người teammate tuyệt vời và học được siêu nhiều từ họ.\nNhưng đôi khi Hiếu sẽ gặp phải các teammate redflag: ghost cả team, trễ deadline, cái tôi cao làm việc kì cục. Hiếu phải phân biệt giữa teammate iu và teammate tệ.',
   challenge:'8 cặp cốt iu nằm lẫn với 4 teammate tệ. Lật trúng teammate tệ là mất năng lượng. Cứ chốc chốc, bàn lại bị tráo bài.',
   how:'Bấm thẻ để lật, hai thẻ giống nhau là cặp teammate iu. Thẻ lẻ là teammate tệ. Mỗi 14 giây bàn bị xào lại. Bấm Q để nhờ bạn bè feedback, xem cả bàn trong 1 giây. Ngoài ra còn một skill ẩn đang chờ bạn tìm ra.',
   lesson:'Đồng đội tốt hay tồi đều cho ta những bài học để trưởng thành hơn, vượt qua những thử thách của đề bài để có thêm những trải nghiệm mới mẻ.'},
  {id:4,title:'Trauma 4 · Đồng nghiệp AI',short:'Đồng nghiệp AI',col:C.ai,mg:'mg4',
   story:'Sau bao trải nghiệm, Hiếu nhận ra mình mê làm product, làm game và growth marketing. Hiếu hỏi Claude đủ thứ để học kỹ năng mới. Có điều, đồng nghiệp AI hết token nhanh quá!',
   challenge:'Hãy chém những thứ đốt token, nhưng đừng chém câu hỏi hay và context gọn, vì đó là thứ giúp Hiếu học.',
   how:'Giữ chuột và vuốt qua vật thể để chém. Để lọt thứ tốn token thì đồng nghiệp sẽ mất token. Hiếu học đủ 100% là thắng.',
   lesson:'Học cách hỏi AI giúp tiết kiệm ví tiền cho chính mình cũng là làm việc thông minh hơn, AI đưa ra kết quả chính xác hơn 🌹'},
];

const SKILLS=[
  {id:'journal',name:'Viết nhật ký',desc:'Dùng ở Trauma 2: viết vài dòng nhật ký để xả stress nhanh gấp đôi trong 10 giây (2 lần, phím 1)'},
  {id:'read',name:'Đọc vị con người',desc:'Dùng ở Trauma 3: soi ra toàn bộ teammate tệ trong 2,5 giây (1 lần, phím R)'},
  {id:'squad',name:'Gọi hội cốt iu',desc:'Dùng ở Trauma 4: cả hội cốt iu chém sạch màn hình, rồi chém hộ bạn thêm 6 giây (2 lần, phím Space)'},
  {id:'aipro',name:'AI Vjp Pr0',desc:'Hiếu đã biết dùng AI đúng cách: hỏi rõ, viết thật, làm cùng người tốt'},
];
// ==================== SCENES ====================
const scenes={};
function go(name,arg){state.trans=1;state.scene=name;state.paused=false;state.tut=null;buttons=[];parts=[];floaters=[];if(scenes[name].enter)scenes[name].enter(arg);const fi=scenes[name].fragIdx;if(fi!==undefined&&!(state.tutSeen&&state.tutSeen[fi]))startTut(fi);}

// ---------- TITLE ----------
scenes.title={
  update(){},
  draw(){
    drawTown();
    // spotlight on Hiếu
    const g=ctx.createRadialGradient(640,560,10,640,520,260);g.addColorStop(0,'rgba(255,170,90,0.28)');g.addColorStop(1,'rgba(255,170,90,0)');ctx.fillStyle=g;ctx.fillRect(380,260,520,400);
    ell(640,604,90,16);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();
    drawHieu(640,600,1.5,'confused');
    const ob=Math.sin(state.t*2)*6;orb(712,372+ob,13,C.grey,0);
    if(Math.floor(state.t*1.2)%3!==0){txtO('?',738,344+ob,34,C.gold,'center',6,900);}
    // logo: bouncy letters with depth
    const word='HÍU TỚI NÈ';font(104,900);let tw=0;const ws=[...word].map(ch=>{const w=ctx.measureText(ch).width*0.96;tw+=w;return w;});
    let lx=640-tw/2;[...word].forEach((ch,k)=>{const w=ws[k];if(ch!==' '){const by=Math.sin(state.t*3+k*0.6)*5,rot=Math.sin(k*1.7)*0.06;ctx.save();ctx.translate(lx+w/2,178+by);ctx.rotate(rot);
      font(104,900);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';
      ctx.fillStyle=C.ink;ctx.lineWidth=16;ctx.strokeStyle=C.ink;for(let d=1;d<=9;d++)ctx.fillText(ch,0,d);ctx.strokeText(ch,0,9);
      ctx.strokeText(ch,0,0);const lg=ctx.createLinearGradient(0,-80,0,4);lg.addColorStop(0,'#ffd27a');lg.addColorStop(0.55,C.hieu);lg.addColorStop(1,C.hieuD);ctx.fillStyle=lg;ctx.fillText(ch,0,0);
      ctx.save();ctx.beginPath();ctx.rect(-60,-80,120,34);ctx.clip();ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fillText(ch,0,0);ctx.restore();ctx.restore();}lx+=w;});
    // four shards orbit hint
    button('Bắt đầu',530,624,220,62,()=>{SFX.click();go('intro');},{size:26});
    let cx=640;const hints=window.TOUCH?['Chạm để chơi','Xoay ngang điện thoại để xem rõ hơn']:['Chuột / chạm để chơi','Enter: tiếp','P: tạm dừng','M: tắt tiếng'];font(14,700);
    const ws2=hints.map(h=>ctx.measureText(h).width+24+10);let x0=640-ws2.reduce((a,b)=>a+b,0)/2;hints.forEach((h,k)=>{chip(h,x0+ws2[k]/2,296,'#cfd3f5','rgba(10,10,32,0.7)',14);x0+=ws2[k];});
  },
  key(k){if(k==='Enter'||k===' '){SFX.click();go('intro');}}
};

// ---------- INTRO (video) ----------
const INTRO=[
  {sub:'Ở thị trấn này, ai cũng dùng AI trong mọi việc của họ.',draw(p){ctx.save();const z=1+p*0.08;ctx.translate(640,360);ctx.scale(z,z);ctx.translate(-640,-360);drawTown(state.t,540);drawMarketer(300,540,1);orb(350,350,9,C.green);drawDev(640,540,1);orb(700,350,9,C.ai);drawFortune(980,540,1);orb(1030,350,9,C.gold);ctx.restore();}},
  {sub:'Marketer dùng AI Agent chạy automatic workflow.',draw(p){drawSky(state.t,'#10183c','#1f5a5a');
    // workflow nodes flying
    const nodes=[[760,180],[960,240],[1100,140],[880,380],[1090,360]];ctx.strokeStyle=C.ai;ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.lineDashOffset=-state.t*40;ctx.beginPath();ctx.moveTo(560,330);for(const n of nodes)ctx.lineTo(n[0],n[1]);ctx.stroke();ctx.setLineDash([]);
    nodes.forEach((n,i)=>{const s=clamp(p*6-i,0,1);if(s<=0)return;ctx.save();ctx.translate(n[0],n[1]);ctx.scale(s,s);rr(-60,-26,120,52,12);ink(i%2?C.ai:C.green,3);txt(['Post','Email','Ads','Report','Sale'][i],0,6,20,C.ink,'center',800);ctx.restore();});
    drawMarketer(420,640,1.9);orb(540,280,16,C.green);}},
  {sub:'Developer dùng Claude Code chạy KPI.',draw(p){drawSky(state.t,'#0e1430','#22305e');
    // KPI chart rising
    rr(640,120,540,380,18);pnl(4);txt('KPI',670,165,26,C.gold,'left',800);
    for(let i=0;i<7;i++){const h=40+i*38*ease(clamp(p*1.4,0,1));rr(680+i*68,470-h,44,h,6);ink(i===6?C.gold:C.ai,3);}
    rr(80,80,480,60,10);ink('#0a0c20',3);txt('> chạy KPI quý này giúp mình',100,118,20,C.green,'left',700);
    drawDev(340,540,1.9);orb(460,200,16,C.ai);}},
  {sub:'Thầy bói dùng AI xem tử vi.',draw(p){drawSky(state.t,'#1a0f2e','#4a2a5a');
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2+state.t*0.3;txt('✦',900+Math.cos(a)*220,330+Math.sin(a)*180,22,C.gold,'center',700);}
    rr(760,220,280,220,20);ink('#2b1d48',4);txt('Lá số 2026',900,262,24,C.gold,'center',800);txt('Mệnh: cần AI',900,310,20,C.text,'center',600);txt('Cung tài lộc: prompt',900,345,20,C.text,'center',600);txt('Độ chính xác: 99,9%',900,380,20,C.ai,'center',600);
    drawFortune(400,640,1.9);orb(520,300,16,C.gold);}},
  {sub:'Chỉ có Minh Hiếu là không biết dùng AI như thế nào.',draw(p){ctx.fillStyle='#0b0c1c';ctx.fillRect(0,0,W,H);
    const g=ctx.createRadialGradient(640,420,20,640,420,420);g.addColorStop(0,'rgba(255,200,120,0.25)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    drawHieu(640,640,2.4,'confused');orb(820,300,20,C.grey,0);
    const q=clamp(p*3-0.5,0,1);if(q>0){ctx.save();ctx.translate(820,230);ctx.scale(q,q);txtO('?',0,0,90,C.gold,'center',10,900);ctx.restore();}
    txt('tắt',820,345,16,C.grey,'center',700);}},
  {sub:'Các đấng tối cao ChatGPT Astra 6 và Claude Fable 5.2 phán: muốn dùng được AI, Hiếu phải vượt qua các trauma trong quá khứ.',draw(p){drawSky(state.t,'#0a1a3a','#5a3a7a');
    for(let i=0;i<14;i++){ctx.globalAlpha=0.15;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(640,-40);ctx.lineTo(i*100-40,H);ctx.lineTo(i*100+10,H);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;
    const d=ease(clamp(p*1.5,0,1));drawDeity(380,420+ (1-d)*300,1.5,'astra');drawDeity(900,420+(1-d)*300,1.5,'fable');
    txtO('ChatGPT Astra 6',380,470,26,'#9ff5e0','center',6);txtO('Claude Fable 5.2',900,470,26,'#ffd0a8','center',6);
    // shards
    for(let i=0;i<4;i++){const a=state.t+i*Math.PI/2;shard(640+Math.cos(a)*90,330+Math.sin(a)*40,20,FRAGS[i].col,true);}
    drawHieu(640,560,0.9,'confused');}},
  {sub:'Và bạn, chính là bạn đó, người đang chơi trò chơi này: hãy giúp Hiếu vượt qua những trauma để Hiếu thu nạp được kỹ năng và trở thành AI Vjp Pr0...',draw(p){drawSky(state.t,'#1a0f3a','#3a1f5a');
    // speed lines toward the viewer
    ctx.save();ctx.translate(640,330);for(let k=0;k<28;k++){const a=k/28*Math.PI*2+state.t*0.2;ctx.strokeStyle=k%2?'rgba(255,210,63,0.25)':'rgba(61,224,255,0.18)';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(Math.cos(a)*120,Math.sin(a)*120);ctx.lineTo(Math.cos(a)*900,Math.sin(a)*900);ctx.stroke();}ctx.restore();
    const z=ease(clamp(p*1.6,0,1));
    // Hiếu points straight out of the screen at the player
    drawHieu(690,760,2.3,'happy',{armL:0.2,armR:0.25,point:true});
    const pz=0.85+0.25*z+0.04*Math.sin(state.t*7);
    if(!E3D.on){for(let k=0;k<3;k++){const r=((state.t*110+k*60)%180)+40;ctx.globalAlpha=Math.max(0,1-r/220);ctx.strokeStyle=C.gold;ctx.lineWidth=6;ctx.beginPath();ctx.arc(470,290,r*pz,0,7);ctx.stroke();}ctx.globalAlpha=1;
    pointAtYou(510,300,pz);}
    txtO('LÀ BẠN ĐÓ!',640,130,76,C.gold,'center',10,900);
    const k=clamp(p*2-0.6,0,1);if(k>0){ctx.globalAlpha=k;txtO('AI Vjp Pr0',1060,330,40,C.ai,'center',7,900);txtO('kỹ năng ++',220,330,34,C.green,'center',6,900);ctx.globalAlpha=1;}}},
  {sub:'Thôi được rồi, bắt đầu thôi nào!',draw(p){drawTown();drawHieu(640,620,1.6,'happy',{armR:-2.6});orb(720,380,12,C.grey,0);
    const s=ease(clamp(p*2,0,1));ctx.save();ctx.translate(640,220);ctx.scale(s,s);txtO('BẮT ĐẦU!',0,0,84,C.hieu,'center',12,900);ctx.restore();}},
];
function shard(x,y,r,col,lit){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.moveTo(0,-r*1.4);ctx.lineTo(r*0.8,-r*0.2);ctx.lineTo(r*0.4,r*1.2);ctx.lineTo(-r*0.6,r*0.9);ctx.lineTo(-r*0.9,-r*0.3);ctx.closePath();
  if(lit){ctx.shadowColor=col;ctx.shadowBlur=20;}ink(lit?col:C.greyD,3);ctx.shadowBlur=0;
  ctx.beginPath();ctx.moveTo(0,-r*1.4);ctx.lineTo(-r*0.1,r*0.2);ctx.lineTo(r*0.4,r*1.2);ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
scenes.intro={
  enter(){this.i=0;this.t=0;SFX.ting();},
  dur(){return this.i===6?V('introSceneSec')+3:V('introSceneSec')+(INTRO[this.i].sub.length>70?1.5:0);},
  update(dt){this.t+=dt;if(this.t>=this.dur())this.next();},
  next(){this.i++;this.t=0;if(this.i>=INTRO.length){go('map');return;}SFX.ting();},
  prev(){this.i=Math.max(0,this.i-1);this.t=0;},
  draw(){
    const sc=INTRO[this.i],p=this.t/this.dur();
    sc.draw(p);
    // fade
    const f=Math.min(this.t*3,1,(this.dur()-this.t)*3);ctx.fillStyle=`rgba(0,0,0,${1-clamp(f,0,1)})`;ctx.fillRect(0,0,W,H);
    // letterbox + subtitle
    ctx.fillStyle='#000';ctx.fillRect(0,0,W,46);ctx.fillRect(0,H-46,W,46);
    const n=Math.floor(clamp(this.t/(this.dur()*0.6),0,1)*sc.sub.length);
    const lines=wrapLines(sc.sub,1000,26,700);const shown=sc.sub.slice(0,n);let used=0;let y=H-100-(lines.length-1)*34;
    rr(120,y-34,1040,lines.length*34+22,12);ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fill();
    for(const l of lines){const part=shown.slice(used,used+l.length);txt(part,640,y,26,'#fff','center',700);used+=l.length+1;y+=34;}
    txt(`${this.i+1}/${INTRO.length}`,40,32,16,C.grey,'left',600);
    button('Bỏ qua intro',1080,6,180,36,()=>go('map'),{size:16});
    if(this.i>0)button('‹ Cảnh trước',900,6,160,36,()=>{SFX.click();this.prev();},{size:16,color:C.panel2,tc:C.text});
    txt('Space / click: cảnh tiếp',640,32,16,C.grey,'center',600);
  },
  key(k){if(k===' '||k==='Enter'||k==='ArrowRight')this.next();if(k==='ArrowLeft')this.prev();if(k==='Escape')go('map');},
  pdown(){this.next();}
};

// ---------- MAP ----------
const NODES=[[200,470],[470,330],[790,450],[1070,290]];
function mapPath(){ctx.beginPath();ctx.moveTo(NODES[0][0],NODES[0][1]);for(let i=1;i<4;i++){const a=NODES[i-1],b=NODES[i];ctx.quadraticCurveTo((a[0]+b[0])/2,Math.max(a[1],b[1])+80,b[0],b[1]);}}
function island(x,y,w,col){ctx.save();ctx.translate(x,y);
  ctx.beginPath();ctx.moveTo(-w/2,0);ctx.quadraticCurveTo(-w*0.38,w*0.5,-w*0.06,w*0.72);ctx.lineTo(w*0.04,w*0.62);ctx.quadraticCurveTo(w*0.36,w*0.45,w/2,0);ctx.closePath();
  const g=ctx.createLinearGradient(0,0,0,w*0.7);g.addColorStop(0,'#4a3f8c');g.addColorStop(1,'#231d55');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
  ctx.strokeStyle='rgba(20,17,43,0.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-w*0.2,10);ctx.lineTo(-w*0.12,w*0.3);ctx.moveTo(w*0.18,8);ctx.lineTo(w*0.1,w*0.26);ctx.stroke();
  ell(0,0,w/2,14);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
  ell(0,-3,w/2-8,8);ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fill();ctx.restore();}
scenes.map={
  enter(){this.hover=-1;},
  update(){},
  unlocked(i){return i===0||state.frags[i-1];},
  draw(){
    drawSky(state.t,'#0d1030','#2b2260');
    // distant town glow + clouds
    if(E3D.on){const T=E3D.T;E3D.env('town',{cam:{pos:new T.Vector3(Math.sin(state.t*0.05)*3,13,24),look:new T.Vector3(0,0.5,-3),fov:40}});ctx.fillStyle='rgba(20,20,60,0.28)';ctx.fillRect(0,0,W,H);}
    else{ctx.drawImage(townLayer(760),0,0);
    ctx.fillStyle='rgba(40,30,90,0.55)';ctx.fillRect(0,0,W,H);moon(1180,120,30);}
    for(let k=0;k<5;k++){const cx=((k*290+state.t*12)%(W+300))-150,cy=230+k*70;ctx.fillStyle='rgba(170,150,255,0.07)';ell(cx,cy,140,22);ctx.fill();ell(cx+60,cy-12,90,20);ctx.fill();}
    let next=state.frags.indexOf(false);const done=state.frags.filter(Boolean).length;
    // path: base, then lit up to progress
    ctx.lineCap='round';mapPath();ctx.lineWidth=18;ctx.strokeStyle=C.ink;ctx.stroke();mapPath();ctx.lineWidth=12;ctx.strokeStyle='#3a3580';ctx.stroke();
    ctx.setLineDash([2,20]);ctx.lineDashOffset=-state.t*30;mapPath();ctx.lineWidth=6;ctx.strokeStyle='rgba(255,210,63,0.55)';ctx.stroke();ctx.setLineDash([]);ctx.lineCap='butt';
    for(let i=0;i<4;i++){
      const [x,y]=NODES[i],f=FRAGS[i],un=this.unlocked(i),got=state.frags[i],cur=un&&!got;
      const hov=un&&mouse.x>x-80&&mouse.x<x+80&&mouse.y>y-110&&mouse.y<y+50;
      island(x,y+14,150,got?tint(f.col,-0.25):un?'#6a63c8':'#3b3778');
      if(cur){for(let k=0;k<2;k++){const r=((state.t*50+k*40)%80);ctx.globalAlpha=1-r/80;ctx.strokeStyle=f.col;ctx.lineWidth=3;ell(x,y+14,75+r,14+r*0.25);ctx.stroke();}ctx.globalAlpha=1;
        const g=ctx.createRadialGradient(x,y-50,4,x,y-50,90);g.addColorStop(0,tint(f.col,0)+'');g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=0.35;ctx.fillStyle=g;ctx.fillRect(x-90,y-140,180,180);ctx.globalAlpha=1;}
      shard(x,y-48+Math.sin(state.t*2+i)*6-(hov?8:0),hov?31:27,f.col,got||cur);
      if(!un){ctx.save();ctx.translate(x,y-44);rr(-15,-6,30,24,5);ink(C.greyD,2.5);ctx.beginPath();ctx.arc(0,-6,10,Math.PI,0);ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.stroke();ell(0,5,3,3);ctx.fillStyle=C.ink;ctx.fill();ctx.restore();}
      // label pill
      font(17,800);const lab=`${i+1}. ${f.short}`;const lw=ctx.measureText(lab).width+30;rr(x-lw/2,y+42,lw,32,16);
      if(un){pop(got?f.col:C.cream,3,4);}else{ctx.fillStyle='#262a4a';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();}
      txt(lab,x,y+64,17,un?C.ink:C.grey,'center',800);
      if(got){ctx.save();ctx.translate(x+48,y-80);ell(0,0,15,15);ink(C.green,2.5);ctx.strokeStyle=C.ink;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(-2,6);ctx.lineTo(8,-6);ctx.stroke();ctx.restore();}
      if(cur){const by=Math.sin(state.t*5)*6;ctx.beginPath();ctx.moveTo(x-12,y-118+by);ctx.lineTo(x+12,y-118+by);ctx.lineTo(x,y-102+by);ctx.closePath();ink(C.gold,2.5);}
      if(un)buttons.push({x:x-80,y:y-110,w:160,h:190,cb:()=>{SFX.click();go('cut',i);}});
      if(got&&hov)chip('Bấm để chơi lại',x,y+104,C.ink,C.gold,14);
    }
    // Hiếu at next node
    const hi=next<0?3:next;const [hx,hy]=NODES[hi];ell(hx-92,hy+52,30,7);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fill();drawHieu(hx-92,hy+50,0.7,next<0?'happy':'neutral');
    const lit=done/4;orb(hx-60,hy-80,9,C.ai,lit);
    // header card
    rr(20,18,470,132,18);pnl(3,C.gold);
    txt('Hành trình vượt trauma',42,58,26,C.gold,'left',900);
    for(let i=0;i<4;i++){const sx=56+i*46;rr(sx-19,74,38,44,10);ctx.fillStyle='rgba(8,8,30,0.6)';ctx.fill();shard(sx,97,11,FRAGS[i].col,state.frags[i]);}
    txt(`${done}/4 thử thách`,240,92,18,C.text,'left',800);
    txt('Quả cầu AI',240,116,14,'#9aa0c8','left',700);bar(330,103,140,16,lit,C.ai,null);
    {const ks=SKILLS.filter(s=>state.skills[s.id]);wrap('Kỹ năng: '+(ks.length?ks.map(s=>s.name).join(' · '):'chưa có'),42,140,430,14,1.3,C.ai,'left',700);}
    if(next>=0){chip('Bấm vào thử thách đang sáng hoặc nhấn Enter để vào chơi · Bấm thử thách đã qua để chơi lại',640,700,'#e6e8ff','rgba(10,10,32,0.75)',16);}
    else button('Đến màn kết',1040,620,210,60,()=>go('cut',4),{key:'Enter'});
    button(state.muted?'Bật tiếng':'Tắt tiếng',1120,24,140,40,()=>{state.muted=!state.muted;},{size:16,color:C.panel2,tc:C.text});
    button('‹ Xem lại cốt truyện',890,24,214,40,()=>{SFX.click();go('intro');},{size:16,color:C.panel2,tc:C.text});
  },
  key(k){if(k==='Enter'||k===' '){const n=state.frags.indexOf(false);if(n<0)go('cut',4);else go('cut',n);}}
};

// ---------- STORY CARD ----------
scenes.story={
  enter(i){this.i=i;},
  update(){},
  draw(){
    const f=FRAGS[this.i];drawSky(state.t,'#0d1030','#2b2260');
    rr(60,50,1160,620,26);pnl(4,f.col);
    // illustration
    const g3=E3D.on;rr(90,90,420,540,20);if(g3){ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fill();ctx.restore();ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();}else{const g=ctx.createLinearGradient(0,90,0,630);g.addColorStop(0,tint(f.col,-0.55));g.addColorStop(1,'#141738');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();}
    ctx.save();rr(90,90,420,540,20);ctx.clip();if(!g3){const g=ctx.createRadialGradient(300,330,10,300,330,300);g.addColorStop(0,'rgba(255,255,255,0.14)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(90,90,420,540);ctx.strokeStyle='rgba(255,255,255,0.05)';ctx.lineWidth=14;for(let k=-6;k<12;k++){ctx.beginPath();ctx.moveTo(90+k*60,90);ctx.lineTo(90+k*60+300,630);ctx.stroke();}ell(300,585,120,18);ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fill();}
    if(this.i===0){drawHieu(250,560,1.6,'confused');rr(330,180,150,190,12);ink('#fff',3);for(let k=0;k<6;k++){ctx.fillStyle=k%2?C.ai:'#b9c2e6';ctx.fillRect(345,200+k*26,110-k*8,10);}txt('AI',405,350,24,C.ai,'center',900);}
    if(this.i===1){drawBoss(200,580,1.6,'angry');drawHieu(400,580,1.2,'cry');}
    if(this.i===2){drawHieu(300,580,1.3,'happy');[[150,C.green],[440,C.gold]].forEach(([x,c],k)=>teamPortrait(x-50,300,100,110,GOODS[k*3]));}
    if(this.i===3){drawHieu(200,580,1.4,'happy');drawRobot(390,580,1.4,'tired',0.2);}
    ctx.restore();
    {const pr=f.title.split('·');font(16,900);const tw=ctx.measureText(pr[0].trim()).width+24;rr(550,92,tw,30,15);ctx.fillStyle=f.col;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=C.ink;ctx.stroke();txt(pr[0].trim(),550+tw/2,113,16,C.ink,'center',900);txtO(pr[1].trim(),550,160,34,f.col,'left',6,900);}
    let y=wrap(f.story,550,200,630,19,1.45,C.text,'left',600);
    y+=10;chip('Thử thách',600,y+2,C.ink,C.gold,15);y=wrap(f.challenge,550,y+30,630,18,1.4,C.text,'left',600);
    y+=8;chip('Cách chơi',600,y+2,C.ink,C.ai,15);wrap(f.how,550,y+30,630,18,1.4,C.text,'left',600);
    if(this.i>0){const sk=SKILLS[this.i-1],has=state.skills[sk.id];rr(104,500,392,116,12);ink(has?'rgba(20,40,70,0.92)':'rgba(30,30,50,0.92)',3);txt(has?`Kỹ năng mang theo: ${sk.name}`:`Chưa có kỹ năng «${sk.name}»`,120,528,17,has?C.ai:C.grey,'left',800);wrap(has?sk.desc.replace(/^Dùng ở Trauma \d: /,''):`Thắng Trauma ${this.i} (không bỏ qua) để thu nạp kỹ năng này.`,120,554,360,15,1.3,C.text,'left',600);}
    button('Vào màn',940,580,220,60,()=>{SFX.click();go('cut',this.i);},{key:'Enter'});
    button('Bản đồ',560,580,160,60,()=>go('map'),{color:C.panel2,tc:C.text});
    button('Bỏ qua thử thách',740,580,180,60,()=>skipFrag(this.i),{size:17,color:C.panel2,tc:C.text,key:'N'});
  },
  key(k){if(k==='n'||k==='N')skipFrag(this.i);if(k==='Enter'||k===' ')go(FRAGS[this.i].mg);if(k==='Escape')go('map');}
};

// ---------- RESULT ----------
scenes.result={
  enter(r){this.r=r;this.t=0;state.frags[r.i]=true;state.skills[SKILLS[r.i].id]=true;SFX.win();},
  update(dt){this.t+=dt;if(this.t<1.5&&Math.floor(this.t*20)%3===0)burst(R(300,980),R(150,350),pick([C.gold,C.ai,C.hieu,C.green]),3);},
  draw(){
    const f=FRAGS[this.r.i];drawSky(state.t,'#0d1030','#2b2260');
    const s=ease(clamp(this.t*1.5,0,1));ctx.save();ctx.translate(640,200);ctx.rotate(state.t*0.3);for(let k=0;k<12;k++){ctx.rotate(Math.PI/6);ctx.fillStyle=k%2?'rgba(255,255,255,0.06)':'rgba(255,210,63,0.08)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-40*s,-420);ctx.lineTo(40*s,-420);ctx.closePath();ctx.fill();}ctx.restore();ctx.save();ctx.translate(640,200);ctx.scale(s,s);ctx.rotate(Math.sin(state.t)*0.1);shard(0,0,60,f.col,true);ctx.restore();
    txtO(`Đã vượt qua ${f.title.split('·')[0].trim()}!`,640,330,46,f.col,'center',8);
    const lg=f.lesson.length>90,dy=lg?6:0;
    if(lg){rr(170,380,940,132,20);}else rr(240,380,800,130,20);pnl(3,f.col);
    txt('Bài học Hiếu rút ra',640,414,20,C.gold,'center',800);
    if(lg)wrap(`"${f.lesson}"`,640,446,880,19,1.4,C.text,'center',700);else wrap(`"${f.lesson}"`,640,456,740,24,1.35,C.text,'center',700);
    {const sk=SKILLS[this.r.i];txtS(`Kỹ năng mới: ${sk.name}`,640,540+dy,22,C.ai,'center',900);txtS(sk.desc,640,568+dy,17,C.text,'center',700);}
    txt(this.r.stat||'',640,372,17,C.grey,'center',600);
    drawHieu(160,690,1,'happy');orb(200,520,10,C.ai,state.frags.filter(Boolean).length/4);
    button('Tiếp tục',540,600+dy,200,56,()=>go('map'),{key:'Enter'});
  },
  key(k){if(k==='Enter'||k===' ')go('map');}
};

// ---------- FINALE ----------
scenes.finale={
  enter(){this.t=0;SFX.win();},
  update(dt){this.t+=dt;if(Math.floor(this.t*10)%4===0)burst(R(100,1180),R(80,300),pick([C.gold,C.ai,C.hieu,C.green,'#c48bff']),2,200);},
  draw(){
    drawTown();
    drawDeity(220,470,1.1,'astra');drawDeity(1060,470,1.1,'fable');
    drawHieu(640,620,1.7,'happy',{armR:-2.6,armL:2.6});
    {const g3=E3D.on,cy=g3?255:330,rx=g3?290:170,ry=g3?28:50;for(let i=0;i<4;i++){const a=state.t*1.2+i*Math.PI/2;shard(640+Math.cos(a)*rx,cy+Math.sin(a)*ry,18,FRAGS[i].col,true);}}
    orb(640,240,26,C.ai,1);
    rr(140,30,1000,150,20);pnl(3);
    txtO('MINH HIẾU ĐÃ TRỞ THÀNH AI Vjp Pr0',640,85,38,C.gold,'center',7,900);
    font(24,700);txtO(FANCY,640,140,22,C.ai,'center',5,700);
    txt('Cảm ơn bạn đã giúp Hiếu vượt qua 4 trauma.',640,690,20,C.text,'center',700);
    button('‹ Xem lại video kết',40,620,240,54,()=>go('cut',4),{size:18,color:C.panel2,tc:C.text});
    button('Chơi lại',1060,620,180,54,()=>{state.frags=[false,false,false,false];state.skills={};go('title');},{size:20});
  },
  key(k){if(k==='Enter'){state.frags=[false,false,false,false];state.skills={};go('title');}}
};

// ---------- shared: game over overlay / pause ----------
function overlayLose(title,msg,retry){
  ctx.fillStyle='rgba(8,6,20,0.75)';ctx.fillRect(0,0,W,H);
  rr(340,170,600,380,24);pnl(4,C.threat);
  txtO(title,640,260,48,C.threat,'center',8);
  wrap(msg,640,320,520,22,1.4,C.text,'center',600);
  button('Thử lại',400,420,220,60,retry,{key:'Enter'});
  button('Về bản đồ',660,420,220,60,()=>go('map'),{color:C.panel2,tc:C.text});
  const cur=scenes[state.scene];if(cur.fragIdx!==undefined)txt('hoặc bấm N để bỏ qua thử thách này',640,532,15,C.grey,'center',600);
}
function overlayPause(){
  ctx.fillStyle='rgba(8,6,20,0.7)';ctx.fillRect(0,0,W,H);
  rr(440,200,400,320,24);pnl(4);txtO('Tạm dừng',640,280,48,C.gold,'center',8);
  {const fi=scenes[state.scene].fragIdx;if(fi!==undefined)button('‹ Xem lại video',530,440,220,46,()=>go('cut',fi),{size:17,color:C.ai});}
  button('Chơi tiếp',470,330,160,56,()=>state.paused=false,{size:20,key:'P'});
  button('Bản đồ',650,330,160,56,()=>go('map'),{size:20,color:C.panel2,tc:C.text});
}
function skipFrag(i){state.frags[i]=true;SFX.click();const n=state.frags.indexOf(false);if(n<0)go('cut',4);else go('map');}
function skipBtn(i){button('Bỏ qua ›',1120,666,140,40,()=>skipFrag(i),{size:16,color:C.panel2,tc:C.text});}
function hudTop(title,col){ctx.fillStyle='rgba(8,10,26,0.62)';ctx.fillRect(0,0,W,56);
  ctx.fillStyle=C.ink;ctx.fillRect(0,56,W,3);if(col){ctx.fillStyle=col;ctx.fillRect(0,53,W,3);}
  if(title){const parts=title.split('·');if(parts.length>1){font(15,900);const tw=ctx.measureText(parts[0].trim()).width+24;rr(14,13,tw,30,15);gink(col||C.gold,3,true);txtS(parts[0].trim(),14+tw/2,34,15,'#ffffff','center',900);txtS(parts.slice(1).join('·').trim(),28+tw,36,19,'#ffffff','left',900);}else txtS(title,24,37,20,col,'left',900);}
  button('II',1214,8,44,40,()=>state.paused=!state.paused,{size:18,color:C.panel2,tc:C.text});
  button(state.muted?'Bật tiếng':'Tắt tiếng',1094,8,110,40,()=>state.muted=!state.muted,{size:15,color:C.panel2,tc:C.text});}
