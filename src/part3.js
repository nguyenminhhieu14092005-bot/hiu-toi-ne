// ==================== MG1: ghép thanh chữ ====================
const PHRASES=[
  ['hôm nay tụi','mình','mệt xỉu'],['cảm ơn','mọi người đã','đến'],['lần đầu đứng','trên','sân khấu'],
  ['viết xong','lúc ba giờ','sáng'],['ai đi cùng','thì','comment nha'],['kỷ niệm này','nhớ mãi','luôn'],
  ['team mình','cháy hết mình','rồi'],['thật lòng','mình','hơi sợ đó'],['poster','này tụi mình','tự vẽ'],['chụp hình xong','ai cũng','đói'],
];
const JUNK=['tối ưu hóa','đột phá','nâng tầm','trong bối cảnh','toàn diện','cùng khám phá','không chỉ','mà còn','hành trình','đầy cảm hứng','tiên phong','giá trị','vượt trội'];
const syl=s=>s.split(' ').length;
const PCOL=['#5be37d','#c48bff','#3de0ff'];
const PCTX=['Caption ảnh cả team nằm la liệt sau sự kiện','Lời chào khép lại chương trình, gửi khán giả','Tâm sự của MC tân binh trước giờ diễn','Than thở khi chạy deadline content giữa đêm','Rủ rê mọi người đăng ký đi sự kiện','Bài đăng hoài niệm cuối nhiệm kỳ CLB','Khoe khí thế cả team sau đêm tổng duyệt','Lời thú nhận trước lần pitching đầu tiên','Khoe ấn phẩm truyền thông tự tay làm','Hậu trường buổi chụp ảnh concept'];
const PQ=['Sau sự kiện, cả team thế nào?','Câu cuối cùng MC nói với khán giả là gì?','Trước giờ diễn, MC tân binh nghĩ gì?','Bài này hoàn thành lúc mấy giờ?','Muốn đi cùng thì phải làm gì?','Cảm xúc khi nhìn lại nhiệm kỳ CLB?','Đêm tổng duyệt, team mình ra sao?','Trước buổi pitching, Hiếu thấy sao?','Poster này ai làm?','Chụp xong buổi concept thì sao?'];
const SENT=[
  {kind:'Ca dao',hint:'một mình thì chẳng làm nên chuyện',parts:['Một cây','làm chẳng nên','non']},
  {kind:'Ca dao',hint:'đoàn kết thì làm nên chuyện lớn',parts:['Ba cây chụm lại','nên','hòn núi cao']},
  {kind:'Ca dao',hint:'ơn cha to lớn như núi',parts:['Công cha','như núi','Thái Sơn']},
  {kind:'Ca dao',hint:'cùng một giàn thì thương nhau',parts:['Bầu ơi','thương lấy','bí cùng']},
  {kind:'Tục ngữ',hint:'bạn bè cũng là thầy',parts:['Học thầy','không tày','học bạn']},
  {kind:'Tục ngữ',hint:'đi nhiều thì biết nhiều',parts:['Đi một ngày đàng','học','một sàng khôn']},
  {kind:'Tục ngữ',hint:'nói lời hay không tốn tiền',parts:['Lời nói','chẳng mất','tiền mua']},
  {kind:'Tục ngữ',hint:'kiên trì thì sẽ thành công',parts:['Có công mài sắt','có ngày','nên kim']},
  {kind:'Tục ngữ',hint:'biết ơn người đi trước',parts:['Ăn quả','nhớ kẻ','trồng cây']},
  {kind:'Tục ngữ',hint:'sai rồi sửa mới giỏi',parts:['Thất bại','là mẹ','thành công']},
  {kind:'Thơ',hint:'Truyện Kiều, Nguyễn Du',parts:['Trăm năm','trong cõi','người ta']},
  {kind:'Thơ',hint:'Truyện Kiều: lòng tốt hơn tài giỏi',parts:['Chữ tâm','kia mới bằng','ba chữ tài']},
];
const G1={x:40,y:84,rh:90,sw:180,sg:8,sh:44};
const PILE={x:660,y:170,w:590,h:450};
scenes.mg1={fragIdx:0,
  enter(){
    const n=V('mg1Rows');const order=shuffle([...SENT.keys()]).slice(0,n);
    Object.assign(this,{targets:order,rowsN:n,lost:false,won:false,drag:null,sel:0,help:3,time:V('mg1Time'),flash:Array(n).fill(0),flashCol:Array(n).fill(C.threat),solved:Array(n).fill(false),rowPid:Array(n).fill(-1),done:[],slots:order.map(()=>[null,null,null]),wrong:0});
    const pcs=[];this.targets.forEach(pid=>SENT[pid].parts.forEach((t,idx)=>pcs.push({text:t,pid,idx})));
    shuffle(JUNK.slice()).slice(0,V('mg1Junk')).forEach(t=>pcs.push({text:t,pid:-1,idx:-1}));
    font(18,800);for(const p of pcs){p.w=Math.max(84,ctx.measureText(p.text).width+30);p.slot=null;this.scatter(p,true);}
    this.pieces=shuffle(pcs);
    this.banner={a:`Viết lại bài đăng ${n} câu`,b:'Ghép 6 câu ca dao, tục ngữ, thơ: hàng nào cũng được, miễn đúng câu',t:2.4};
  },
  scatter(p,instant){p.x=R(PILE.x+8,PILE.x+PILE.w-p.w-8);p.y=R(PILE.y+8,PILE.y+PILE.h-52);p.rot=R(-0.4,0.4);p.slot=null;p.glow=0;if(instant){p.dx=p.x;p.dy=p.y;}},
  slotW(r){const n=this.slots[r].length;return (564-(n-1)*G1.sg)/n;},
  slotPos(r,k){return {x:G1.x+14+k*(this.slotW(r)+G1.sg),y:G1.y+r*G1.rh+36};},
  place(p,r,k){const q=this.slots[r][k];if(q&&q!==p){this.scatter(q);}if(p.slot)this.slots[p.slot.r][p.slot.k]=null;this.slots[r][k]=p;p.slot={r,k};const s=this.slotPos(r,k);p.x=s.x;p.y=s.y;p.rot=0;p.glow=0;this.top(p);},
  unslot(p){if(p.slot){this.slots[p.slot.r][p.slot.k]=null;p.slot=null;}},
  top(p){const i=this.pieces.indexOf(p);this.pieces.splice(i,1);this.pieces.push(p);},
  check(r){
    const ps=this.slots[r];if(ps.some(p=>!p))return;
    const rowY=G1.y+r*G1.rh+30;
    const pid=this.targets.find(t=>!this.done.includes(t)&&ps.every((p,k)=>p.text===SENT[t].parts[k]));
    if(pid!==undefined){this.solved[r]=true;this.rowPid[r]=pid;this.done.push(pid);ps.forEach(p=>p.lock=true);SFX.good();burst(G1.x+300,rowY+20,C.gold,24,300);floatText('Chuẩn câu '+SENT[pid].kind.toLowerCase()+'!',G1.x+300,rowY,C.gold);
      const nx=this.solved.indexOf(false);if(nx<0){this.won=true;setTimeout0(()=>go('result',{i:0,stat:`Ghép đủ ${this.rowsN} câu, còn ${Math.round(this.time)} giây · ${this.help} lượt cầu cứu chưa dùng`}),1.2);}else this.sel=nx;return;}
    const same=ps[0].pid>=0&&ps.every(p=>p.pid===ps[0].pid);
    if(same){this.flash[r]=0.9;this.flashCol[r]=C.gold;this.time-=2;SFX.bad();floatText('Đúng câu rồi, sai thứ tự! -2s',G1.x+300,rowY,C.gold);return;}
    const cost=V('mg1WrongCost');this.flash[r]=0.9;this.flashCol[r]=C.threat;this.time-=cost;this.wrong++;SFX.lock();
    floatText(ps.some(p=>p.pid<0)?`Lẫn văn AI sáo rỗng! -${cost}s`:`Râu ông nọ cắm cằm bà kia! -${cost}s`,G1.x+300,rowY,C.threat);
    setTimeout0(()=>{if(this.solved[r])return;for(const p of this.slots[r])if(p){this.unslot(p);this.scatter(p);}},0.5);
  },
  // which sentence a row is heading for: the one its pieces belong to, else one no other row has started
  rowGoal(r){const left=this.targets.filter(t=>!this.done.includes(t));const own=this.slots[r].find(p=>p&&p.pid>=0&&left.includes(p.pid));if(own)return own.pid;
    const taken=[];this.slots.forEach((row,j)=>{if(j!==r&&!this.solved[j]){const q=row.find(p=>p&&p.pid>=0);if(q)taken.push(q.pid);}});return left.find(t=>!taken.includes(t))??left[0];},
  helpRow(){return this.solved[this.sel]?this.solved.indexOf(false):this.sel;},
  useCopy(){if(this.help<=0||this.lost||this.won)return;const r=this.helpRow();if(r<0)return;const pid=this.rowGoal(r);if(pid===undefined)return;this.help--;SFX.ting();
    for(const p of this.pieces)if(p.glow>0&&!p.slot)p.glow=0;
    let x=PILE.x+16;for(let k=0;k<3;k++){const c=this.pieces.find(p=>p.pid===pid&&p.idx===k);if(c.slot&&c.slot.r===r&&c.slot.k===k){x+=c.w+10;continue;}this.unslot(c);c.x=x;c.y=126;c.rot=0;c.glow=8;this.top(c);x+=c.w+10;}
    floatText('Tổ copywriting gửi lại cả câu!',PILE.x+300,100,C.green);},
  update(dt){
    for(const p of this.pieces){if(this.drag&&this.drag.p===p)continue;p.dx+=(p.x-p.dx)*Math.min(1,dt*12);p.dy+=(p.y-p.dy)*Math.min(1,dt*12);if(p.glow>0)p.glow-=dt;}
    if(this.lost||this.won)return;if(this.banner){this.banner.t-=dt;if(this.banner.t<=0)this.banner=null;}
    for(let r=0;r<this.rowsN;r++)if(this.flash[r]>0)this.flash[r]-=dt;
    this.time-=dt;if(this.time<=0){this.time=0;this.lost=true;SFX.lose();}},
  pieceRect(p){const inSlot=!!p.slot;return {x:p.dx,y:p.dy,w:inSlot?this.slotW(p.slot.r):p.w,h:G1.sh};},
  drawPiece(p){const r=this.pieceRect(p);const inSlot=!!p.slot;ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.rotate(inSlot?0:p.rot);
    const lift=this.drag&&this.drag.p===p;ctx.fillStyle='rgba(8,6,24,0.55)';ctx.beginPath();ctx.roundRect(-r.w/2+(lift?6:2),-r.h/2+(lift?10:5),r.w,r.h,12);ctx.fill();
    if(p.glow>0){ctx.save();ctx.shadowColor=C.green;ctx.shadowBlur=20;}
    rr(-r.w/2,-r.h/2,r.w,r.h,12);gink(p.lock?'#bff0c8':p.glow>0?'#e6ffe9':C.cream,3);if(p.glow>0)ctx.restore();
    let fs=18;font(fs,800);while(fs>12&&ctx.measureText(p.text).width>r.w-16){fs--;font(fs,800);}txt(p.text,0,1,fs,C.ink,'center',800,'middle');ctx.restore();},
  draw(){
    drawSky(state.t,'#151a3e','#24285a');
    hudTop(FRAGS[0].title,FRAGS[0].col);skipBtn(0);
    txt(`Câu đúng: ${this.solved.filter(Boolean).length}/${this.rowsN}`,440,37,18,C.green,'left',800);
    bar(620,18,200,22,this.time/V('mg1Time'),this.time>15?C.gold:C.threat,null);txt(`${Math.ceil(this.time)}s`,830,36,18,C.gold,'left',800);
    // rows
    for(let r=0;r<this.rowsN;r++){const y=G1.y+r*G1.rh,sel=r===this.sel&&!this.solved[r];
      rr(G1.x,y,592,G1.rh-8,14);ctx.globalAlpha=E3D.on?0.86:1;gink(this.flash[r]>0?(this.flashCol[r]===C.gold?'#6a5a20':'#7a2a50'):this.solved[r]?'#2f6a42':sel?'#33408a':'#262c66',3,false);ctx.globalAlpha=1;
      if(sel){rr(G1.x-3,y-3,598,G1.rh-2,16);ctx.lineWidth=3;ctx.strokeStyle=C.ai;ctx.stroke();}
      txt(`${r+1}`,G1.x+16,y+24,15,this.solved[r]?C.green:C.gold,'left',900);
      if(this.solved[r]){const S=SENT[this.rowPid[r]];font(14,900);const kw=ctx.measureText(S.kind).width+16;rr(G1.x+34,y+9,kw,20,10);ctx.fillStyle=S.kind==='Thơ'?C.ai:C.gold;ctx.fill();txt(S.kind,G1.x+34+kw/2,y+24,14,C.ink,'center',900);txt('ý: '+S.hint,G1.x+42+kw,y+24,15,'#c9f5d4','left',700);}
      else txt(sel?'Hàng đang chọn · ghép một câu bất kỳ':'Ghép một câu bất kỳ',G1.x+38,y+24,14,sel?C.ai:'#b4bce8','left',700);
      const sw=this.slotW(r);for(let k=0;k<this.slots[r].length;k++){if(this.slots[r][k])continue;const s=this.slotPos(r,k);ctx.setLineDash([6,6]);rr(s.x,s.y,sw,G1.sh,12);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,255,0.3)';ctx.stroke();ctx.setLineDash([]);}}
    // pile panel
    rr(650,76,610,556,18);ctx.globalAlpha=E3D.on?0.86:1;pnl(3,C.green);ctx.globalAlpha=1;
    txt('Đống chữ trộn lẫn',672,106,18,C.gold,'left',900);txt('kéo cụm chữ vào ô · thả lại vào đống để gỡ',1240,106,14,'#9aa0c8','right',600);
    ctx.save();rr(652,120,606,510,16);ctx.clip();for(const p of this.pieces)if(!p.slot&&!(this.drag&&this.drag.p===p))this.drawPiece(p);ctx.restore();
    for(const p of this.pieces)if(p.slot&&!(this.drag&&this.drag.p===p))this.drawPiece(p);
    // help buttons
    const hcol=this.help>0;
    button('Cầu cứu tổ copywriting (phím 1)',G1.x,646,592,48,()=>this.useCopy(),{size:17,color:hcol?C.green:C.greyD});
    txt('Lượt cầu cứu',672,668,15,C.text,'left',800);for(let k=0;k<3;k++){ell(790+k*28,663,10,10);ink(k<this.help?C.gold:C.greyD,2.5);}
    txt('Cầu cứu dùng cho hàng đang chọn (viền xanh). Bấm vào hàng để chọn.',672,692,13,'#9aa0c8','left',600);
    if(this.drag){const p=this.drag.p;const t=this.slotAt(mouse.x,mouse.y);if(t){const s=this.slotPos(t.r,t.k);rr(s.x-3,s.y-3,this.slotW(t.r)+6,G1.sh+6,14);ctx.lineWidth=4;ctx.strokeStyle=C.green;ctx.stroke();}this.drawPiece(p);}
    if(this.banner){ctx.globalAlpha=clamp(this.banner.t*2,0,1);rr(300,300,680,96,16);pop(C.gold);txt(this.banner.a,640,342,30,C.ink,'center',900);txt(this.banner.b,640,376,17,C.ink,'center',700);ctx.globalAlpha=1;}
    if(this.lost)overlayLose('Hết giờ đăng bài!','Fanpage vẫn chưa có bài nào nghe như người thật. Nhẩm lại mấy câu ca dao, tục ngữ quen thuộc rồi lục đống tìm cụm hợp nhé. Bí quá thì cầu cứu tổ copywriting.',()=>go('mg1'));
  },
  slotAt(x,y){for(let r=0;r<this.rowsN;r++){if(this.solved[r])continue;for(let k=0;k<this.slots[r].length;k++){const s=this.slotPos(r,k);if(x>s.x-6&&x<s.x+this.slotW(r)+6&&y>s.y-10&&y<s.y+G1.sh+10)return {r,k};}}return null;},
  pieceAt(x,y){for(let i=this.pieces.length-1;i>=0;i--){const p=this.pieces[i];if(p.lock)continue;const r=this.pieceRect(p);if(x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h)return p;}return null;},
  pdown(x,y){if(this.lost||this.won)return;const p=this.pieceAt(x,y);
    if(p){this.top(p);this.drag={p,ox:x-p.dx,oy:y-p.dy,sx:x,sy:y,moved:false};if(p.slot)this.sel=p.slot.r;return;}
    for(let r=0;r<this.rowsN;r++){const yy=G1.y+r*G1.rh;if(x>G1.x&&x<G1.x+592&&y>yy&&y<yy+G1.rh-8&&!this.solved[r]){this.sel=r;SFX.click();}}},
  pmove(x,y){const d=this.drag;if(!d)return;if(Math.hypot(x-d.sx,y-d.sy)>6)d.moved=true;d.p.dx=x-d.ox;d.p.dy=y-d.oy;},
  pup(x,y){const d=this.drag;if(!d)return;this.drag=null;const p=d.p;
    if(!d.moved){p.dx=p.x;p.dy=p.y;return;}
    const t=this.slotAt(x,y);
    if(t){const old=p.slot;this.place(p,t.r,t.k);p.dx=p.x;p.dy=p.y;SFX.place();this.sel=t.r;this.check(t.r);if(old&&old.r!==t.r)this.check(old.r);return;}
    this.unslot(p);
    if(x>PILE.x-10&&x<PILE.x+PILE.w+10&&y>120&&y<PILE.y+PILE.h+10){p.x=clamp(p.dx,PILE.x,PILE.x+PILE.w-p.w);p.y=clamp(p.dy,124,PILE.y+PILE.h-48);p.rot=R(-0.12,0.12);p.dx=p.x;p.dy=p.y;}
    else this.scatter(p);SFX.place();},
  key(k){if(this.lost&&k==='Enter')go('mg1');if(k==='1'||k==='2')this.useCopy();if(k==='ArrowUp')this.sel=Math.max(0,this.sel-1);if(k==='ArrowDown')this.sel=Math.min(this.rowsN-1,this.sel+1);},
};
let timers=[];function setTimeout0(fn,sec){timers.push({fn,t:sec});}

// ==================== MG2: trốn sếp khóc trong toilet ====================
const STALLS=[640,850,1060],WC_TOP=300;
scenes.mg2={fragIdx:1,
  enter(){Object.assign(this,{stress:100,sus:0,time:V('mg2Time'),hold:false,inten:0,flush:V('mg2Flushes'),flushT:0,noise:0,
    boss:{st:'desk',p:0,x:140,wait:R(3,5),fake:false,say:'',sayT:0,dir:1},phoneT:R(6,10),sobT:0,heelT:0,lost:'',won:false,el:0,
    journal:state.skills.journal?2:0,journalT:0,hs:2,jump:null,ambushed:false,ambushT:0,evT:R(7,10),ring:0,hiccup:0,hicT:0,colleague:-1,collT:0,waterOff:0,banner:null,doors:[0,0,0],lastHeard:-1});},
  planVisit(){const b=this.boss;const n=b.ambush?3:this.el<30?1:this.el<60?2:3;b.ambush=false;b.plan=[{type:'walk',x:430},{type:'wait',t:R(1,2)}];b.opened=[];b.toOpen=n;b.x=140;b.dir=1;b.say=pick(['Hiếu ơi?','Có ai trong này không?','Em Hiếu đâu nhỉ...']);b.sayT=2;},
  escapable(s){return [s-1,s+1].some(j=>j>=0&&j<=2&&j!==this.colleague);},
  pickStall(){const b=this.boss;let left=[0,1,2].filter(i=>!b.opened.includes(i)&&(i===this.colleague||this.escapable(i)));if(!left.length)return -1;
    if(this.lastHeard>=0&&left.includes(this.lastHeard)&&rng()<0.3+0.6*this.sus/100)return this.lastHeard;return pick(left);},
  startJump(d){if(this.lost||this.won||this.jump)return;const to=this.hs+d;if(to<0||to>2)return;if(to===this.colleague){floatText('Khoang này có người!',STALLS[to]+100,300,C.threat);return;}this.jump={from:this.hs,to,t:0};this.inten=0;noise(0.3,800,0.1);},
  update(dt){
    for(let i=0;i<3;i++){const tgt=this.boss.openI===i?1:0;this.doors[i]+=(tgt-this.doors[i])*Math.min(1,dt*10);}
    if(this.lost||this.won)return;this.el+=dt;if(this.journalT>0)this.journalT-=dt;
    const b=this.boss,sp=V('mg2BossSpeed')*(1+this.el/90);
    // jump
    if(this.banner){this.banner.t-=dt;if(this.banner.t<=0)this.banner=null;}
    this.evT-=dt;if(this.evT<=0){this.evT=R(9,14);const opts=['phone','hiccup','water','email'];if(this.colleague<0)opts.push('colleague','colleague');const e=pick(opts);
      if(e==='phone'){this.ring=4;this.banner={a:'Mẹ gọi điện!',b:'Chuông reo to quá, bấm S hoặc nút Tắt chuông ngay!',t:2.2};}
      if(e==='hiccup'&&this.boss.st!=='desk'){this.evT=2;return;}if(e==='hiccup'){this.hiccup=6;this.hicT=0.5;this.banner={a:'Hiếu bị nấc cụt!',b:'Trong 6 giây tới, cứ nấc một cái là có tiếng động',t:2.2};}
      if(e==='water'){this.waterOff=10;this.banner={a:'Cúp nước!',b:'Trong 10 giây tới, không thể xả nước để che tiếng',t:2.2};}
      if(e==='email'){this.stress=Math.min(100,this.stress+6);this.time-=5;this.banner={a:'Sếp gửi mail: "Em check lại slide!"',b:'+6 stress, mất 5 giây nghỉ trưa',t:2.2};SFX.buzz();}
      if(e==='colleague'){const free=[0,2].filter(i=>i!==this.hs&&!(this.jump&&(this.jump.to===i||this.jump.from===i)));if(!free.length||this.boss.st==='inside'){this.evT=2;return;}this.colleague=pick(free);this.collT=10;this.banner={a:'Đồng nghiệp vào toilet!',b:'Anh ấy ở khoang bên 10 giây và nghe hết đấy',t:2.2};}
      SFX.ting();}
    if(this.collT>0){this.collT-=dt;if(this.collT<=0)this.colleague=-1;}
    if(this.waterOff>0)this.waterOff-=dt;
    let extra=0;if(this.ring>0){this.ring-=dt;extra=85;if(Math.floor(this.ring*8)%2===0)tone(1200,0.05,'square',0.03);}
    if(this.hiccup>0){this.hiccup-=dt;this.hicT-=dt;if(this.hicT<=0){this.hicT=R(0.8,1.4);this.hicSpike=0.25;tone(500,0.08,'triangle',0.08,300);floatText('Hức!',(this.jump?STALLS[this.jump.to]:STALLS[this.hs])+120,330,C.gold);}}
    if(this.hicSpike>0){this.hicSpike-=dt;extra=Math.max(extra,38);}
    let jumpNoise=0;if(this.jump){this.jump.t+=dt/V('mg2JumpTime');jumpNoise=V('mg2JumpNoise');if(this.jump.t>=1){this.hs=this.jump.to;this.jump=null;}}
    const holding=!this.jump&&(this.hold||keysDown[' ']);
    if(holding){this.inten=Math.min(1,this.inten+dt/V('mg2SobRamp'));this.stress-=V('mg2CryRate')*(0.4+1.2*this.inten)*dt*(this.journalT>0?2:1);this.sobT-=dt;if(this.sobT<=0){SFX.sob();this.sobT=0.5-0.25*this.inten;}}
    else{this.inten=Math.max(0,this.inten-dt*2);this.stress+=0.3*dt;}
    const noiseRaw=Math.max(jumpNoise,extra,holding?20+80*this.inten:this.inten*40);
    if(this.flushT>0)this.flushT-=dt;
    this.noise=this.flushT>0?noiseRaw*0.15:noiseRaw;
    this.phoneT-=dt;if(this.phoneT<=0){this.phoneT=R(9,13);this.stress+=3;SFX.buzz();floatText('Sếp: "Em đâu rồi???" +3 stress',1000,300,C.threat);}
    if(b.sayT>0)b.sayT-=dt;
    if(b.st==='desk'){b.wait-=dt;if(b.wait<=0){b.st='walk_in';b.fake=rng()<0.15;}}
    else if(b.st==='walk_in'){b.p+=sp*(b.ambush?1.8:1)*dt;this.heelT-=dt;if(this.heelT<=0){SFX.heel(b.p);this.heelT=0.32;}
      if(b.fake&&b.p>0.6){b.st='walk_out';b.say='À quên, họp!';b.sayT=1.5;}
      if(b.p>=1){b.p=1;b.st='inside';this.planVisit();}}
    else if(b.st==='inside'){
      const step=b.plan[0];
      if(!step){const s0=b.opened.length<b.toOpen?this.pickStall():-1;if(s0>=0){const s=s0;b.target=s;b.plan.push({type:'walk',x:STALLS[s]+100},{type:'knock',t:V('mg2OpenTelegraph')},{type:'open'},{type:'wait',t:0.9},{type:'close'});}else b.plan.push({type:'walk',x:140},{type:'leave'});}
      else if(step.type==='walk'){if(Math.abs(b.x-step.x)>4){b.dir=Math.sign(step.x-b.x);b.x+=b.dir*190*dt;this.heelT-=dt;if(this.heelT<=0){SFX.heel(1);this.heelT=0.3;}}else b.plan.shift();}
      else if(step.type==='wait'){step.t-=dt;if(step.t<=0)b.plan.shift();}
      else if(step.type==='knock'){if(!step.started){step.started=true;b.knockI=b.target;b.say='Cộc cộc... chị mở cửa nhé!';b.sayT=V('mg2OpenTelegraph');noise(0.08,300,0.25,'lowpass');noise(0.08,300,0.25,'lowpass',null,0.25);}step.t-=dt;if(step.t<=0)b.plan.shift();}
      else if(step.type==='open'){b.openI=b.target;b.knockI=-1;b.opened.push(b.target);SFX.lock();
        const seen=(!this.jump&&this.hs===b.target)||(this.jump&&(this.jump.to===b.target||(this.jump.from===b.target&&this.jump.t<0.35)));
        if(seen){this.lost='caught';b.say='HIẾU! Em làm gì trong này?';b.sayT=3;SFX.lose();return;}
        b.say=pick(['Hừm, không có ai.','Trống trơn.','Lạ nhỉ...']);b.sayT=1;b.plan.shift();}
      else if(step.type==='close'){b.openI=-1;b.plan.shift();}
      else if(step.type==='leave'){b.plan=[];b.st='walk_out';}
    }
    else if(b.st==='walk_out'){b.p-=sp*1.2*dt;if(b.p<=0){b.p=0;b.st='desk';b.wait=R(V('mg2VisitMin'),V('mg2VisitMax'))*Math.max(0.5,1-this.el/150);this.lastHeard=-1;}}
    if(!this.ambushed&&this.stress<V('mg2AmbushAt')){this.ambushed=true;this.ambushT=2.5;SFX.bad();
      if(b.st==='inside'){b.toOpen=Math.min(3,b.opened.length+2);b.say='Khoan, chị kiểm lại!';b.sayT=2;}
      else if(b.st!=='walk_in'||b.fake){b.st='walk_in';b.fake=false;b.ambush=true;b.p=Math.max(b.p,0.35);}else b.ambush=true;}
    if(this.ambushT>0)this.ambushT-=dt;
    // hearing
    let f=0;if(b.st==='walk_in'||b.st==='walk_out')f=b.p>0.7?0.35:0;
    if(b.st==='inside'){const hx=STALLS[this.hs]+100;f=Math.abs(b.x-hx)<160?1.8:1;}
    const over=this.noise-V('mg2Quiet');
    if(this.colleague>=0&&over>0)this.sus+=over*0.5*V('mg2SusRate')*dt*0.5;
    if(f>0&&over>0){this.sus+=over*f*V('mg2SusRate')*dt*0.5;this.lastHeard=this.jump?this.jump.to:this.hs;}else this.sus=Math.max(0,this.sus-4*dt);
    this.stress=clamp(this.stress,0,100);this.time-=dt;
    if(this.sus>=100){this.sus=100;this.lost='caught';SFX.lose();}
    else if(this.time<=0){this.time=0;this.lost='time';SFX.lose();}
    else if(this.stress<=0){this.won=true;setTimeout0(()=>go('result',{i:1,stat:`Xả hết stress với ${Math.round(this.time)} giây nghỉ trưa còn lại`}),1.0);floatText('Nhẹ cả người!',1000,400,C.green);}
  },
  useJournal(){if(this.journal<=0||this.lost||this.won||this.journalT>0)return;this.journal--;this.journalT=10;SFX.good();floatText('Viết nhật ký: xả stress x2 trong 10 giây',Math.min(1000,STALLS[this.hs]+60),320,C.green);},
  doFlush(){if(this.waterOff>0){floatText('Cúp nước rồi!',300,600,C.threat);return;}if(this.flush>0&&this.flushT<=0&&!this.lost){this.flush--;this.flushT=2.5;SFX.flush();}},
  draw(){
    const b=this.boss;const D3=E3D.want();let zS=0;
    if(D3){E3D.env('wc');const g=E3D.onGround(640,556);zS=g?g.z:2;
      E3D.slab('wcdoor',60,250,150,310,zS-2.6,0.2,'#8a5a3a');E3D.slab('mirror',300,220,260,150,zS-2.6,0.1,'#e8f6ff',{metalness:0.8,roughness:0.05});E3D.slab('sink',290,400,280,40,zS-1.2,1.2,'#f4f8fb');
      E3D.slab('pback',STALLS[0]-6,200,STALLS[2]+210-STALLS[0],360,zS-2.3,0.15,'#2b3a5a');
      E3D.slab('part',STALLS[0]-6,WC_TOP,6,560-WC_TOP,zS,2.3,'#9bb8c8');STALLS.forEach((sx,i)=>{E3D.slab('part',sx+194,WC_TOP,10,560-WC_TOP,zS,2.3,'#9bb8c8');
        const c=E3D.onZ(sx+100,556,zS-1.6);const t=E3D.take('toilet',()=>{const G=new E3D.T.Group();const bw=new E3D.T.Mesh(new E3D.T.CylinderGeometry(0.32,0.26,0.5,16),E3D.mat('#ffffff',{roughness:0.2}));bw.position.y=0.25;G.add(bw);const tk=E3D.box(0.6,0.7,0.25,'#ffffff');tk.position.set(0,0.75,-0.35);G.add(tk);G.traverse(o=>{if(o.isMesh)o.castShadow=true;});return G;});t.position.set(c.x+0.2,0,zS-1.6);
        const o=this.doors[i];E3D.door('door',sx+4,WC_TOP+12,192,544-WC_TOP,zS,o<0.5?0:o,b.knockI===i?'#ff3d6e':'#6aa9c9',o<0.5?0.38:0.95);});}
    else{
    ctx.fillStyle='#cfe3ea';ctx.fillRect(0,150,W,H-150);
    ctx.strokeStyle='#a9c4cf';ctx.lineWidth=2;for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,150);ctx.lineTo(x,560);ctx.stroke();}for(let y=150;y<560;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    ctx.fillStyle='#7d8fb0';ctx.fillRect(0,560,W,160);ctx.strokeStyle='#6a7a9a';for(let x=0;x<W;x+=80){ctx.beginPath();ctx.moveTo(x,560);ctx.lineTo(x-40,720);ctx.stroke();}
    rr(60,250,150,310,6);ink('#8a5a3a',4);ell(185,410,7,7);ink(C.gold,2);txt('WC',135,300,26,'#fff','center',900);
    rr(300,220,260,150,10);ink('#e8f6ff',4);ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(330,330);ctx.lineTo(380,250);ctx.stroke();
    rr(290,400,280,40,8);ink('#f4f8fb',3);rr(410,380,20,24,4);ink('#b0bccc',2);
    // stall interiors
    STALLS.forEach((sx,i)=>{rr(sx,210,200,350,4);ink('#2b3a5a',4);rr(sx+120,420,56,26,8);ink('#fff',3);rr(sx+130,360,36,60,6);ink('#fff',3);txt(`${i+1}`,sx+20,240,18,C.grey,'left',800);
      if(b.opened&&b.opened.includes(i)&&b.st==='inside')txt('đã kiểm',sx+100,250,16,C.green,'center',700);});}
    if(D3)STALLS.forEach((sx,i)=>{if(b.opened&&b.opened.includes(i)&&b.st==='inside')txtO('đã kiểm',sx+100,WC_TOP+40,16,C.green,'center',4);});
    if(this.colleague>=0&&D3){drawMate(STALLS[this.colleague]+120,540,0.9,{shirt:'#6b7394',hair:4,hc:'#2a2030'},'confused',{sit:true,armL:-0.6,armR:0.6,atZ:zS-1.35});}else if(this.colleague>=0){const cx=STALLS[this.colleague]+120;ctx.save();ctx.translate(cx,540);ctx.scale(0.9,0.9);body({pants:'#1f2747',shirt:'#6b7394',sit:true,armL:-0.6,armR:0.6});head({mood:'confused',hair:hy=>hairDraw(4,'#2a2030',hy)});ctx.restore();}
    // Hiếu
    if(this.jump){const a=STALLS[this.jump.from]+120,c=STALLS[this.jump.to]+120,t=this.jump.t;const x=lerp(a,c,t);if(D3){/* climb the partition, straddle the top, drop into the next stall */const dir=c>a?1:-1;const wx=STALLS[Math.min(this.jump.from,this.jump.to)]+199;const zC=zS-1.15;const sq=(yy)=>{const q=E3D.scr(wx,yy);return q;};const q0=sq(540),qt=sq(WC_TOP),qh=sq(540-195);const top=E3D.onZ(qt.x,qt.y,zS).y;const hip=1.0;const g0=E3D.onZ(q0.x,q0.y,zC).y,Hc=E3D.onZ(qh.x,qh.y,zC).y-g0;const Y=Math.max(0,Math.min(top-Hc*0.4+0.05,E3D.onZ(q0.x,120,zC).y-Hc));let px,y3,pose,rotY,snag=0;
      if(t<0.36){const u=t/0.36;px=lerp(a,wx-dir*58,ease(u));y3=Y*ease(clamp((u-0.2)/0.8,0,1));pose='climb';rotY=dir*1.25;}
      else if(t<0.68){const u=(t-0.36)/0.32;px=lerp(wx-dir*30,wx+dir*30,ease(clamp((u-0.45)/0.55,0,1))*0.9+u*0.1);y3=Y+Math.sin(u*Math.PI)*0.1;pose='straddle';rotY=dir*1.4;
        snag=u>0.18&&u<0.62?Math.sin((u-0.18)/0.44*Math.PI):0;if(snag>0&&!this.jump.snagged){this.jump.snagged=true;floatText('Vướng chân!',px,300,C.gold);noise(0.12,180,0.12);}}
      else{const u=(t-0.68)/0.32;px=lerp(wx+dir*58,c,ease(u));y3=Y*(1-u*u);pose=u<0.85?'drop':'climb';rotY=dir*1.1;}
      drawHieu(px,540,0.95,snag>0.3?'cry':'confused',{atZ:zC,y3,pose,rotY,snag,dir});}else{const y=540-Math.sin(t*Math.PI)*190;drawHieu(x,y,0.95,'confused',{armL:2.6,armR:-2.6});}}
    else drawHieu(STALLS[this.hs]+120,540,0.95,this.inten>0.05?'cry':'neutral',{sit:true,armL:-1.2,armR:1.2,atZ:D3?zS-1.35:undefined});
    // partitions + doors
    if(!D3)STALLS.forEach((sx,i)=>{
      const o=this.doors[i];
      if(o<0.5){ctx.globalAlpha=0.33;rr(sx+4,WC_TOP+12,192,544-WC_TOP,2);ctx.fillStyle=b.knockI===i?C.threat:'#6aa9c9';ctx.fill();ctx.globalAlpha=1;ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.strokeStyle=b.knockI===i?C.threat:C.ink;ctx.strokeRect(sx+4,WC_TOP+12,192,544-WC_TOP);ctx.setLineDash([]);ell(sx+170,390,6,6);ink(C.gold,2);}
      else{ctx.beginPath();ctx.moveTo(sx+4,WC_TOP+12);ctx.lineTo(sx-50*o,WC_TOP-10);ctx.lineTo(sx-50*o,580);ctx.lineTo(sx+4,556);ctx.closePath();ink('#6aa9c9',3);}
      if(b.knockI===i&&Math.floor(state.t*6)%2)txtO('!',sx+100,WC_TOP-4,48,C.threat,'center',7);
    });
    if(D3)STALLS.forEach((sx,i)=>{if(b.knockI===i&&Math.floor(state.t*6)%2)txtO('!',sx+100,WC_TOP-4,48,C.threat,'center',7);});
    if(!D3){rr(STALLS[0]-6,WC_TOP,6,560-WC_TOP,2);ink('#9bb8c8',2);for(const sx of STALLS){rr(sx+194,WC_TOP,10,560-WC_TOP,2);ink('#9bb8c8',2);}}
    const hx=this.jump?null:STALLS[this.hs]+120;const nz=this.noise||0;
    if(hx)for(let k=0;k<3;k++){const r=30+k*26+((state.t*60)%26);ctx.globalAlpha=clamp(nz/100,0,1)*(1-k/3);ctx.strokeStyle=nz>V('mg2Quiet')?C.threat:C.ai;ctx.lineWidth=4;ctx.beginPath();ctx.arc(hx,410,r+nz*0.8,Math.PI*0.75,Math.PI*1.25);ctx.stroke();}ctx.globalAlpha=1;
    if(this.flushT>0&&hx){for(let k=0;k<10;k++){ctx.fillStyle='rgba(120,200,255,0.6)';ell(hx+30+Math.sin(state.t*9+k)*20,430-((state.t*120+k*14)%80),6,6);ctx.fill();}txtO('Ràooo',hx-30,330,30,C.ai,'center',6);}
    {const hx2=this.jump?lerp(STALLS[this.jump.from],STALLS[this.jump.to],this.jump.t)+120:STALLS[this.hs]+120;ctx.beginPath();ctx.moveTo(hx2-10,170);ctx.lineTo(hx2+10,170);ctx.lineTo(hx2,184);ctx.closePath();ink(C.hieu,2);txtO('Hiếu',hx2,165,16,C.hieu,'center',4);}
    if(b.st==='inside')drawBoss(b.x,600,1.25,b.knockI>=0||b.openI>=0?'angry':'neutral',{flip:b.dir<0});
    if(b.sayT>0&&(b.st==='inside'||b.p>0.5)){const sx=b.st==='inside'?clamp(b.x,140,1140):200,sy=b.st==='inside'?380:250;font(18,800);const w=Math.max(200,ctx.measureText(b.say).width+30);rr(sx-w/2,sy-60,w,46,12);ink('#fff',3);txt(b.say,sx,sy-30,18,C.ink,'center',800);}
    rr(0,56,W,94,0);ctx.fillStyle='#1d2148';ctx.fill();
    txt('Hành lang công ty',24,86,16,C.grey,'left',700);
    rr(60,96,90,40,8);ink(C.panel2,2.5);txt('Bàn sếp',105,122,16,C.text,'center',700);
    rr(1130,96,90,40,8);ink('#5e98b8',2.5);txt('WC',1175,122,16,'#fff','center',800);
    ctx.setLineDash([6,8]);ctx.strokeStyle=C.grey;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(160,116);ctx.lineTo(1120,116);ctx.stroke();ctx.setLineDash([]);
    const mx=lerp(170,1110,b.p);ctx.save();ctx.translate(mx,140);ctx.scale(0.32,0.32);E3D.hold=true;drawBoss(0,0,1,'angry',{flip:b.st==='walk_out'});E3D.hold=false;ctx.restore();
    if(b.st==='walk_in')txtO('Sếp đang tới!',mx,92,18,C.threat,'center',4);
    hudTop('Trauma 2 · Trốn sếp',C.threat);skipBtn(1);
    bar(300,18,170,22,this.stress/100,C.hieu,null);txt(`Stress ${Math.round(this.stress)}%`,480,36,17,C.hieu,'left',800);
    bar(620,18,170,22,this.sus/100,C.threat,null);txt(`Nghi ngờ ${Math.round(this.sus)}%`,800,36,17,C.threat,'left',800);
    txt(`Nghỉ trưa: ${Math.ceil(this.time)}s`,1075,36,17,C.gold,'right',800);
    button(this.hold||keysDown[' ']?'Đang khóc...':'Giữ để khóc',40,620,220,60,()=>{this.hold=true;audio();},{color:C.hieu});
    button(`Xả nước (${this.flush})`,290,620,200,60,()=>this.doFlush(),{color:this.flush>0?C.ai:C.greyD});
    if(state.skills.journal)button(`Nhật ký (${this.journal})`,740,620,200,60,()=>this.useJournal(),{color:this.journal>0?C.green:C.greyD,key:'phím 1'});
    if(this.ring>0)button('Tắt chuông',520,620,200,60,()=>{this.ring=0;SFX.click();},{color:C.threat,tc:'#fff',key:'S'});
    if(this.banner){ctx.globalAlpha=clamp(this.banner.t*2,0,1);rr(400,214,640,92,16);pop(C.gold);txt(this.banner.a,720,254,26,C.ink,'center',900);txt(this.banner.b,720,288,17,C.ink,'center',700);ctx.globalAlpha=1;}
    {let y=176;const st=[];if(this.journalT>0)st.push(`Nhật ký: xả stress x2 · ${Math.ceil(this.journalT)}s`);if(this.hiccup>0)st.push(`Nấc cụt ${Math.ceil(this.hiccup)}s`);if(this.waterOff>0)st.push(`Cúp nước ${Math.ceil(this.waterOff)}s`);if(this.colleague>=0)st.push(`Đồng nghiệp ở khoang ${this.colleague+1}: ${Math.ceil(this.collT)}s`);for(const s of st){rr(16,y-16,250,24,8);ctx.fillStyle='rgba(20,17,43,0.85)';ctx.fill();txt(s,26,y+2,15,C.gold,'left',800);y+=28;}}
    txt('Space: khóc · ←/→ hoặc bấm khoang: trèo vách sang khoang bên · F: xả nước',800,700,16,C.ink,'center',700);
    if(this.ambushT>0){rr(440,160,620,48,10);ink(C.threat,3);txt('Chị sếp đang rình! Sắp mở hết các khoang!',750,192,20,'#fff','center',900);}
    else if(this.el<6&&!this.banner){rr(560,160,560,40,10);pnl(2);txt('Cửa khoang nháy đỏ: trèo vách sang khoang khác ngay!',840,187,17,C.gold,'center',800);}
    if(this.lost)overlayLose(this.lost==='caught'?'Bị sếp bắt gặp!':'Hết giờ nghỉ trưa!',this.lost==='caught'?'"Hiếu! Ra đây chị hỏi chút." Lần sau thấy cửa nháy đỏ thì trèo vách sang khoang đã kiểm, và khóc nhỏ khi sếp ở gần.':'Stress vẫn còn nguyên mà Hiếu đã phải quay lại bàn làm việc. Lúc sếp đi xa thì khóc to hơn nhé.',()=>go('mg2'));
  },
  pdown(x,y){if(x>40&&x<260&&y>620&&y<680){this.hold=true;return;}
    for(let i=0;i<3;i++)if(x>STALLS[i]&&x<STALLS[i]+200&&y>200&&y<560){const d=i-(this.jump?this.jump.to:this.hs);if(Math.abs(d)===1)this.startJump(d);}},
  pup(){this.hold=false;},
  key(k){if(this.lost&&k==='Enter')go('mg2');if(k==='f'||k==='F')this.doFlush();if((k==='s'||k==='S')&&this.ring>0){this.ring=0;SFX.click();}if(k==='1')this.useJournal();
    if(k==='ArrowLeft'||k==='a'||k==='A')this.startJump(-1);if(k==='ArrowRight'||k==='d'||k==='D')this.startJump(1);},
  realtime:true,
};

// ==================== MG3: lật thẻ cốt iu ====================
let _cb=null;
function cardName(n){const ls=wrapLines(n,G3.w-10,12,800);const ys=G3.h-(ls.length>1?24:10);ls.slice(0,2).forEach((l,k)=>txt(l,G3.w/2,ys+k*13,12,C.ink,'center',800));}
function cardBack(sel){
  if(!_cb){_cb=document.createElement('canvas');_cb.width=G3.w;_cb.height=G3.h;const sv=ctx;ctx=_cb.getContext('2d');
    rr(1.5,1.5,G3.w-3,G3.h-3,10);const g=ctx.createLinearGradient(0,0,G3.w,G3.h);g.addColorStop(0,'#3b3f96');g.addColorStop(1,'#1f2260');ctx.fillStyle=g;ctx.fill();
    ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,210,63,0.09)';ctx.lineWidth=6;for(let k=-10;k<20;k++){ctx.beginPath();ctx.moveTo(k*14,0);ctx.lineTo(k*14+G3.h,G3.h);ctx.stroke();}ctx.restore();
    rr(8,8,G3.w-16,G3.h-16,7);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,63,0.75)';ctx.stroke();
    // briefcase icon
    const cx=G3.w/2,cy=G3.h/2-6;rr(cx-9,cy-17,18,10,4);ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();
    rr(cx-22,cy-10,44,30,6);ctx.fillStyle=C.gold;ctx.fill();ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=C.goldD;ctx.fillRect(cx-21,cy+1,42,3);rr(cx-5,cy-1,10,8,2);ctx.fillStyle=C.cream;ctx.fill();ctx.lineWidth=2;ctx.stroke();
    font(13,900);ctx.fillStyle='rgba(255,210,63,0.85)';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('CASE',cx,G3.h-14);
    rr(1.5,1.5,G3.w-3,G3.h-3,10);ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();ctx=sv;}
  ctx.drawImage(_cb,0,0);
  if(sel){rr(1,1,G3.w-2,G3.h-2,10);ctx.lineWidth=3;ctx.strokeStyle=C.ai;ctx.stroke();ctx.fillStyle='rgba(61,224,255,0.12)';ctx.fill();}
}
const GOODS=[['Big corp để ý tụi em 1 tí','Data'],['2 nam nhân này thế mà lại hay','Slide'],['Case này tụi tui chan được không','Pitching'],['Bánh bèo bột tôm','Research'],['Mar sói','Leader'],['Genplay','Excel'],['B0n 4nk N4t k0','Ý tưởng'],['Pos3don','Tài chính'],['Hà','Thiết kế'],['Nam','Hài hước'],['Trang','Deadline'],['Quân','Q&A'],['My','Timeline'],['Phúc','Số liệu']].map((n,i)=>({name:n[0],role:n[1],hair:i%7,hc:['#2a1a12','#6b3a1f','#1a1a2a','#a0522d','#3a2a4a','#c8a060','#222'][(i*3)%7],shirt:['#3fbf8f','#3d7be0','#ff8a3d','#c48bff','#ffd23f','#ff6b9a','#3de0ff'][(i*5)%7],acc:Math.floor(i/2)%5,skin:['#f6c9a0','#e8b58a','#f3d2b3','#d9a27a'][i%4]}));
const BADS=[['Biến mất trước deadline',0],['Chỉ làm slide bìa',1],['Ngủ quên buổi họp',2],['Copy y nguyên AI',3],['Seen không rep',4],['Cãi tay đôi',5],['Lướt điện thoại cả buổi',6],['Nộp trễ 5 phút',7]].map(b=>({trait:b[0],kind:b[1],bad:true}));
function hairDraw(st,hc,hy){
  ctx.beginPath();
  if(st===0){ctx.moveTo(-23,hy);ctx.quadraticCurveTo(-26,hy-30,0,hy-29);ctx.quadraticCurveTo(26,hy-30,23,hy);ctx.quadraticCurveTo(10,hy-16,-23,hy);}
  else if(st===1){ctx.moveTo(-26,hy+24);ctx.quadraticCurveTo(-30,hy-30,0,hy-30);ctx.quadraticCurveTo(30,hy-30,26,hy+24);ctx.lineTo(18,hy+4);ctx.quadraticCurveTo(0,hy-14,-18,hy+4);ctx.closePath();}
  else if(st===2){ctx.moveTo(-22,hy-4);for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;ctx.lineTo(Math.cos(a)*26,hy-8+Math.sin(a)*24-(i%2)*8);}ctx.lineTo(22,hy-4);ctx.closePath();}
  else if(st===3){ctx.moveTo(-23,hy);ctx.quadraticCurveTo(-24,hy-28,0,hy-28);ctx.quadraticCurveTo(24,hy-28,23,hy);ctx.quadraticCurveTo(0,hy-12,-23,hy);ctx.moveTo(-10,hy-26);ctx.arc(0,hy-36,13,0,7);}
  else if(st===4){ctx.moveTo(-24,hy-4);ctx.quadraticCurveTo(-24,hy-30,0,hy-30);ctx.quadraticCurveTo(24,hy-30,24,hy-4);ctx.lineTo(10,hy-14);ctx.lineTo(-24,hy-4);}
  else if(st===5){ctx.moveTo(-24,hy+2);ctx.quadraticCurveTo(-28,hy-28,0,hy-28);ctx.quadraticCurveTo(28,hy-28,24,hy+2);ctx.quadraticCurveTo(26,hy+20,32,hy+30);ctx.lineTo(22,hy+14);ctx.quadraticCurveTo(0,hy-16,-22,hy+14);ctx.lineTo(-32,hy+30);ctx.quadraticCurveTo(-26,hy+20,-24,hy+2);}
  else {ctx.moveTo(-22,hy-6);ctx.lineTo(-20,hy-24);ctx.lineTo(20,hy-24);ctx.lineTo(22,hy-6);ctx.closePath();}
  ink(hc,2.5);
}
function teamPortrait(x,y,w,h,m,mono=false){
  ctx.save();rr(x,y,w,h,10);ctx.clip();ctx.fillStyle=m.bad?'#4a4e6e':'#fff4dc';ctx.fillRect(x,y,w,h);
  const s=Math.min(h/108,w/80);ctx.translate(x+w/2,y+172*s);ctx.scale(s,s);
  if(m.bad){
    ctx.globalAlpha=m.kind===0?0.45:1;
    body({pants:'#333',shirt:'#7a7f9a',armL:0.2,armR:-0.2});
    head({mood:m.kind===5?'angry':m.kind===2?'wise':'neutral',hair:hy=>hairDraw(m.kind%7,'#2a2a38',hy)});
    ctx.globalAlpha=1;
    const hy=-132;
    if(m.kind===1){rr(14,-110,40,30,4);ink('#fff',2);txt('BÌA',34,-90,14,C.ink,'center',900);}
    if(m.kind===2){txtO('Zz',30,hy-30,22,C.ai,'center',4);}
    if(m.kind===3){rr(-24,hy-14,48,24,6);ink(C.ai,2.5);ctx.fillStyle=C.ink;ctx.fillRect(-14,hy-6,8,6);ctx.fillRect(6,hy-6,8,6);}
    if(m.kind===4){rr(8,hy-34,50,26,8);ink('#fff',2);txt('Seen',33,hy-16,14,C.grey,'center',800);}
    if(m.kind===5){ctx.beginPath();ctx.moveTo(34,hy-40);ctx.lineTo(24,hy-18);ctx.lineTo(36,hy-20);ctx.lineTo(28,hy+4);ink(C.gold,2);}
    if(m.kind===6){rr(-10,-80,20,32,4);ink(C.ink,2);ctx.fillStyle=C.threat;ctx.fillRect(-6,-76,12,22);}
    if(m.kind===7){ell(34,hy-14,16,16);ink('#fff',2.5);ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(34,hy-14);ctx.lineTo(34,hy-25);ctx.moveTo(34,hy-14);ctx.lineTo(42,hy-10);ctx.stroke();}
  } else {
    body({pants:'#2b3a6b',shirt:m.shirt,armL:0.2,armR:-0.2});
    ctx.save();const sk=C.skin;C.skin=m.skin;
    head({mood:'happy',glasses:m.acc===1,hair:hy=>hairDraw(m.hair,m.hc,hy)});
    C.skin=sk;ctx.restore();
    const hy=-132;
    if(m.acc===2){ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(0,hy-4,27,Math.PI*1.05,Math.PI*1.95);ctx.stroke();rr(-32,hy-8,10,20,4);ink(C.gold,2);rr(22,hy-8,10,20,4);ink(C.gold,2);}
    if(m.acc===3){ctx.beginPath();ctx.moveTo(-26,hy-14);ctx.quadraticCurveTo(0,hy-46,26,hy-14);ctx.lineTo(40,hy-12);ctx.lineTo(-26,hy-14);ink(m.shirt,2.5);}
    if(m.acc===4){ctx.save();ctx.translate(20,hy-24);for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);ell(0,-6,4,6);ink('#ff9ab8',1.5);}ctx.restore();}
  }
  ctx.restore();
}
const G3={x:40,y:84,w:118,h:140,g:8},G3C=5,G3R=4,G3N=20,G3P=8,G3B=4;
scenes.mg3={fragIdx:2,
  enter(){
    const ids=this.layout();
    this.cards=ids.map((id,k)=>({id,face:false,done:false,gone:false,flip:0}));
    const pool=shuffle([...Array(G3P).keys()]);Object.assign(this,{readN:state.skills.read?1:0,readT:0,carry:pool.slice(0,2),carryN:0,carryFound:false,aim:false,peekAll:0,peekArea:null,fb:V('mg3Feedback'),open:[],wait:0,energy:V('mg3Energy'),time:V('mg3Time'),pairs:0,squad:[],met:[],lost:'',won:false,shuffled:false,banner:0,cur:0,popup:null,shufT:V('mg3ShuffleEvery')});
  },
  update(dt){
    this.cards.forEach((c,i)=>c.flip+=((c.face||c.done||c.gone||this.peeked(i)?1:0)-c.flip)*Math.min(1,dt*14));
    if(this.peekAll>0)this.peekAll-=dt;if(this.readT>0)this.readT-=dt;if(this.peekArea){this.peekArea.t-=dt;if(this.peekArea.t<=0)this.peekArea=null;}
    if(this.lost||this.won)return;
    this.time-=dt;this.shufT-=dt;if(this.shufT<=0){this.shufT=V('mg3ShuffleEvery');if(this.wait<=0&&this.open.length===0)this.doShuffle();else this.shufT=1.5;}if(this.shufAnim>0)this.shufAnim-=dt;for(const c of this.cards)if(c.sh>0){if(c.shDelay>0)c.shDelay-=dt;else c.sh=Math.max(0,c.sh-dt/1.2);}if(this.banner>0)this.banner-=dt;if(this.banner2>0)this.banner2-=dt;if(this.popup)this.popup.t-=dt;
    if(this.wait>0){this.wait-=dt;if(this.wait<=0)this.resolve();}
    if(this.time<=0){this.time=0;this.lost='time';SFX.lose();}
  },
  peeked(i){if(this.peekAll>0)return true;if(this.readT>0&&this.cards[i].id>=100&&!this.cards[i].gone)return true;const a=this.peekArea;if(!a)return false;const c=i%G3C,r=Math.floor(i/G3C);return c>=a.c0&&c<=a.c0+1&&r>=a.r0&&r<=a.r0+1;},
  useFeedback(){if(this.lost||this.won||this.fb<=0||this.peekAll>0)return;this.fb--;this.peekAll=V('mg3PeekAll');SFX.ting();floatText('Bạn bè feedback: nhớ nhanh!',980,520,C.ai);},
  useRead(){if(this.readN<=0||this.lost||this.won)return;this.readN--;this.readT=2.5;SFX.ting();floatText('Đọc vị: teammate tệ lộ diện!',980,520,C.threat);},
  toggleAim(){if(this.carryN>0&&!this.lost&&!this.won){this.aim=!this.aim;SFX.click();}},
  useCarry(i){const c0=Math.min(i%G3C,G3C-2),r0=Math.min(Math.floor(i/G3C),G3R-2);this.carryN--;this.aim=false;this.peekArea={c0,r0,t:V('mg3PeekArea')};SFX.ting();floatText('Người gánh team soi giúp 2x2!',this.cx(i),this.cy(i)-40,C.gold);},
  resolve(){
    const cs=this.open.map(i=>this.cards[i]);
    const bad=cs.find(c=>c.id>=100);
    if(bad){bad.gone=true;bad.face=false;for(const c of cs)if(c!==bad)c.face=false;}
    else if(cs.length===2){cs[0].face=false;cs[1].face=false;}
    this.open=[];
    if(this.energy<=0){this.energy=0;this.lost='energy';SFX.lose();}
  },
  flipCard(i){
    if(this.aim&&!this.lost&&!this.won&&!this.peekArea&&!(this.shufAnim>0)){this.useCarry(i);return;}if(this.lost||this.won||this.wait>0||this.peekAll>0||this.peekArea||this.shufAnim>0)return;const c=this.cards[i];if(!c||c.face||c.done||c.gone)return;
    c.face=true;SFX.flip();this.open.push(i);
    if(c.id>=100){const b=BADS[c.id-100];this.energy-=V('mg3BadCost');this.met.push(b);SFX.bad();this.popup={b,t:1.6};this.wait=1.2;floatText(`-${V('mg3BadCost')} năng lượng`,this.cx(i),this.cy(i),C.threat);return;}
    if(this.open.length===2){
      const [a,b]=this.open.map(k=>this.cards[k]);
      if(a.id===b.id){a.done=b.done=true;a.face=b.face=false;this.open=[];this.pairs++;this.squad.push(GOODS[a.id]);this.energy=Math.min(V('mg3Energy'),this.energy+V('mg3MatchGain'));SFX.good();burst(this.cx(i),this.cy(i),C.gold,16);floatText('Cốt iu!',this.cx(i),this.cy(i)-20,C.gold);
        if(this.carry.includes(a.id)){this.carryN++;this.carryFound=true;this.banner2=2.2;}
        if(this.pairs>=G3P){this.won=true;setTimeout0(()=>go('result',{i:2,stat:`${G3P} cặp cốt iu · gặp ${this.met.length} teammate tệ · còn ${Math.round(this.energy)} năng lượng`}),1.2);}}
      else{this.energy-=V('mg3MissCost');this.wait=0.8;}
    }
  },
  layout(){const ids=[];for(let i=0;i<G3P;i++)ids.push(i,i);for(let j=0;j<G3B;j++)ids.push(100+j);return shuffle(shuffle(ids));},
  doShuffle(){this.shuffled=true;this.banner=2.2;SFX.bad();noise(0.9,1500,0.12,'bandpass',4000);
    const idx=this.cards.map((c,k)=>k).filter(k=>!this.cards[k].done&&!this.cards[k].gone&&!this.cards[k].face);
    const ids=shuffle(idx.map(k=>this.cards[k].id));idx.forEach((k,j)=>{const c=this.cards[k];c.id=ids[j];c.sh=1;c.shDelay=R(0,0.25);});this.shufAnim=1.5;},
  cx(i){return G3.x+(i%G3C)*(G3.w+G3.g)+G3.w/2;},cy(i){return G3.y+Math.floor(i/G3C)*(G3.h+G3.g)+G3.h/2;},
  draw(){
    drawSky(state.t,'#1a1838','#3a2a50');
    this.cards.forEach((c,i)=>{
      const x=G3.x+(i%G3C)*(G3.w+G3.g),y=G3.y+Math.floor(i/G3C)*(G3.h+G3.g);
      const f=c.flip, sx=Math.abs(Math.cos(f*Math.PI));const showFace=f>0.5;
      let ox=0,oy=0,sc=1;if(c.sh>0){const k=c.sh,cxm=G3.x+G3C*(G3.w+G3.g)/2-G3.w/2,cym=G3.y+G3R*(G3.h+G3.g)/2-G3.h/2;const toC=k>0.5?ease((1-k)*2):ease(k*2);ox=(cxm-x)*toC+Math.sin(state.t*20+i)*10*toC;oy=(cym-y)*toC+Math.cos(state.t*17+i)*10*toC;sc=1-0.25*toC;}if(E3D.on){const sel=i===this.cur;let fk,ff;
        if(c.gone&&c.id>=100){fk='g'+c.id;ff=()=>{rr(0,0,G3.w,G3.h,10);ink('#3a3d58',3);teamPortrait(4,4,G3.w-8,G3.h-30,BADS[c.id-100]);txt('đi tiếp',G3.w/2,G3.h-8,14,C.grey,'center',700);ctx.strokeStyle=C.threat;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(10,10);ctx.lineTo(G3.w-10,G3.h-30);ctx.stroke();};}
        else if(c.id>=100){fk='b'+c.id;ff=()=>{rr(0,0,G3.w,G3.h,10);gink(C.threat,3);teamPortrait(4,4,G3.w-8,G3.h-30,BADS[c.id-100]);txt('Ối!',G3.w/2,G3.h-8,16,'#fff','center',900);};}
        else{const m=GOODS[c.id];fk='m'+c.id+(c.done?'d':'');ff=()=>{rr(0,0,G3.w,G3.h,10);gink(c.done?C.gold:C.cream,3);teamPortrait(4,4,G3.w-8,G3.h-44,m);cardName(m.name);};}
        E3D.card(i,x+ox+G3.w*(1-sc)/2,y+oy+G3.h*(1-sc)/2,G3.w*sc,G3.h*sc,f*Math.PI,fk,ff,'back'+(sel?1:0),()=>cardBack(sel),{lift:sel?0.25:0,tilt:Math.sin(state.t*1.5+i)*0.04});return;}
      ctx.save();ctx.translate(x+G3.w/2+ox,y+G3.h/2+oy);ctx.scale(sc,sc);ctx.scale(Math.max(0.04,sx),1);ctx.translate(-G3.w/2,-G3.h/2);
      if(!showFace){cardBack(i===this.cur);}
      else if(c.gone&&c.id>=100){rr(0,0,G3.w,G3.h,10);ink('#3a3d58',3);teamPortrait(4,4,G3.w-8,G3.h-30,BADS[c.id-100]);txt('đi tiếp',G3.w/2,G3.h-8,14,C.grey,'center',700);ctx.strokeStyle=C.threat;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(10,10);ctx.lineTo(G3.w-10,G3.h-30);ctx.stroke();}
      else if(c.id>=100){rr(0,0,G3.w,G3.h,10);gink(C.threat,3);teamPortrait(4,4,G3.w-8,G3.h-30,BADS[c.id-100]);txt('Ối!',G3.w/2,G3.h-8,16,'#fff','center',900);}
      else{const m=GOODS[c.id];rr(0,0,G3.w,G3.h,10);gink(c.done?C.gold:C.cream,3);teamPortrait(4,4,G3.w-8,G3.h-44,m);cardName(m.name);}
      ctx.restore();
    });
    hudTop(FRAGS[2].title,FRAGS[2].col);if(state.skills.read)button(`Đọc vị (${this.readN})`,860,8,190,40,()=>this.useRead(),{size:16,color:this.readN>0?C.threat:C.greyD,tc:'#fff'});
    // right panel
    const px=700;rr(px,72,560,630,18);ctx.globalAlpha=E3D.on?0.88:1;pnl(3,C.gold);ctx.globalAlpha=1;
    bar(px+24,120,250,22,this.energy/V('mg3Energy'),C.green,'Năng lượng',`${Math.round(this.energy)}`);
    bar(px+290,120,246,22,this.time/V('mg3Time'),C.gold,'Deadline nộp bài',`${Math.ceil(this.time)}s`);
    txt(`Đội hình cốt iu: ${this.pairs}/${G3P}`,px+24,182,20,C.gold,'left',800);
    this.squad.forEach((m,k)=>{const x=px+24+(k%4)*130,y=194+Math.floor(k/4)*104;teamPortrait(x+30,y,66,62,m);if(this.carry.includes(GOODS.indexOf(m)))txtO('★',x+88,y+14,20,C.gold,'center',4);wrapLines(m.name,124,12,700).slice(0,2).forEach((l,j)=>txt(l,x+63,y+78+j*14,12,C.text,'center',700));});
    txt(`Teammate đã trải nghiệm: ${this.met.length}/${G3B}`,px+24,420,20,C.threat,'left',800);
    this.met.forEach((b,k)=>txt('· '+b.trait,px+24+(k%2)*270,450+Math.floor(k/2)*28,16,C.text,'left',600));
    button(`Bạn bè feedback (${this.fb})`,px+24,548,250,48,()=>this.useFeedback(),{size:17,color:this.fb>0?C.ai:C.greyD,key:'Q: xem cả bàn 1 giây'});
    if(this.carryFound)button(this.aim?'Chọn 1 thẻ...':`Gánh team (${this.carryN})`,px+290,548,246,48,()=>this.toggleAim(),{size:17,color:this.carryN>0?C.gold:C.greyD,key:'E: soi vùng 2x2 trong 2 giây'});
    else{rr(px+290,548,246,48,14);ink(C.bg1,3);txt('Skill ẩn: ???',px+413,578,17,C.grey,'center',800);txt('ghép đúng người gánh team',px+413,620,15,C.grey,'center',600);}
    skipBtn(2);
    if(!this.lost&&!this.won&&this.shufT<3)chip(`Sắp tráo bài sau ${Math.ceil(this.shufT)}s!`,355,74,'#fff',C.threat,16);
    wrap('Thẻ lẻ = teammate tệ. Bàn bị xào lại toàn bộ sau mỗi 14 giây.',px+24,654,380,15,1.3,C.grey,'left',600);
    
    if(this.popup&&this.popup.t>0){rr(160,330,420,90,16);pop(C.threat);txt('Teammate tệ!',370,365,24,'#fff','center',900);txt(this.popup.b.trait,370,400,20,'#fff','center',700);}
    if(this.aim||this.peekArea){ctx.strokeStyle=C.gold;ctx.lineWidth=5;let c0,r0;if(this.peekArea){c0=this.peekArea.c0;r0=this.peekArea.r0;}else{const i=this.hoverCard();c0=Math.min(i%G3C,G3C-2);r0=Math.min(Math.floor(i/G3C),G3R-2);}const x=G3.x+c0*(G3.w+G3.g),y=G3.y+r0*(G3.h+G3.g);rr(x-5,y-5,2*(G3.w+G3.g)+2,2*(G3.h+G3.g)+2,14);ctx.stroke();if(this.aim)chip('Bấm để soi vùng 2x2 này',x+G3.w+G3.g/2,y-8,C.ink,C.gold,14);}
    if(this.banner2>0){rr(712,296,536,96,16);pop(C.gold);txt('Skill ẩn mở khóa: Gánh team!',980,336,26,C.ink,'center',900);txt('Bấm nút Gánh team hoặc E, rồi chọn vùng 2x2',980,370,18,C.ink,'center',700);}
    if(this.banner>0){rr(100,300,560,100,16);pop(C.gold);txt('Tráo bài!',380,345,32,C.ink,'center',900);txt('Toàn bộ thẻ úp vừa bị xào lại, nhớ lại từ đầu nhé!',380,380,18,C.ink,'center',700);}
    if(this.lost)overlayLose(this.lost==='energy'?'Burnout rồi!':'Trễ deadline!',this.lost==='energy'?'Gặp quá nhiều teammate tệ, Hiếu cạn năng lượng. Nhớ vị trí các thẻ để không lật nhầm nhé.':'Đã hết giờ nộp bài mà Hiếu vẫn chưa gom đủ đội cốt iu.',()=>go('mg3'));
  },
  hoverCard(){for(let i=0;i<G3N;i++){const cx=G3.x+(i%G3C)*(G3.w+G3.g),cy=G3.y+Math.floor(i/G3C)*(G3.h+G3.g);if(mouse.x>cx&&mouse.x<cx+G3.w&&mouse.y>cy&&mouse.y<cy+G3.h)return i;}return this.cur;},
  pdown(x,y){for(let i=0;i<G3N;i++){const cx=G3.x+(i%G3C)*(G3.w+G3.g),cy=G3.y+Math.floor(i/G3C)*(G3.h+G3.g);if(x>cx&&x<cx+G3.w&&y>cy&&y<cy+G3.h){this.cur=i;this.flipCard(i);return;}}},
  key(k){if(this.lost){if(k==='Enter')go('mg3');return;}
    if(k==='ArrowLeft')this.cur=(this.cur+G3N-1)%G3N;if(k==='ArrowRight')this.cur=(this.cur+1)%G3N;if(k==='ArrowUp')this.cur=(this.cur+G3N-G3C)%G3N;if(k==='ArrowDown')this.cur=(this.cur+G3C)%G3N;if(k==='Enter'||k===' ')this.flipCard(this.cur);if(k==='q'||k==='Q')this.useFeedback();if(k==='r'||k==='R')this.useRead();if(k==='e'||k==='E')this.toggleAim();},
  realtime:true,
};

let _off=null;function officeBg(){if(_off)return _off;_off=document.createElement('canvas');_off.width=W;_off.height=H;const sv=ctx;ctx=_off.getContext('2d');
  ctx.fillStyle='#1c2150';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(255,255,255,0.025)';for(let x=0;x<W;x+=24)ctx.fillRect(x,0,12,H);
  const r=mulberry32(31);
  for(let i=0;i<5;i++){const x=40+i*246,y=96,w=226,h=420;
    ctx.save();rr(x,y,w,h,6);ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#16245a');g.addColorStop(1,'#2b3f7a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
    let bx=x-10;while(bx<x+w){const bw=30+r()*50,bh=120+r()*240;ctx.fillStyle=r()<0.5?'#1b2350':'#222b5e';ctx.fillRect(bx,y+h-bh,bw,bh);for(let wy=y+h-bh+10;wy<y+h-8;wy+=18)for(let wx=bx+6;wx<bx+bw-8;wx+=14)if(r()<0.4){ctx.fillStyle=r()<0.6?'rgba(255,210,122,0.8)':'rgba(125,232,255,0.7)';ctx.fillRect(wx,wy,6,8);}bx+=bw+4;}
    ctx.fillStyle='rgba(255,255,255,0.06)';ctx.beginPath();ctx.moveTo(x+20,y);ctx.lineTo(x+80,y);ctx.lineTo(x,y+130);ctx.lineTo(x,y+60);ctx.closePath();ctx.fill();ctx.restore();
    rr(x,y,w,h,6);ctx.lineWidth=8;ctx.strokeStyle='#0c1230';ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();ctx.fillStyle='#0c1230';ctx.fillRect(x+w/2-3,y,6,h);ctx.fillRect(x,y+h*0.55,w,6);}
  // dim it so slicing targets pop
  ctx.fillStyle='rgba(10,14,40,0.45)';ctx.fillRect(0,0,W,H);
  // floor
  const g=ctx.createLinearGradient(0,540,0,H);g.addColorStop(0,'#26305e');g.addColorStop(1,'#121633');ctx.fillStyle=g;ctx.fillRect(0,540,W,H-540);ctx.fillStyle=C.ink;ctx.fillRect(0,538,W,4);
  ctx.strokeStyle='rgba(255,255,255,0.05)';ctx.lineWidth=2;for(let x=-400;x<W+400;x+=90){ctx.beginPath();ctx.moveTo(640+(x-640)*0.35,542);ctx.lineTo(x,H);ctx.stroke();}
  ctx=sv;return _off;}
// ==================== MG4: chém token ====================
const WASTE=[
  {name:'Prompt lê thê',draw(r){ctx.beginPath();ctx.moveTo(-r*0.7,-r*0.9);ctx.lineTo(r*0.5,-r*0.9);ctx.quadraticCurveTo(r*0.8,-r*0.9,r*0.8,-r*0.6);ctx.lineTo(r*0.8,r*1.1);ctx.lineTo(-r*0.5,r*1.1);ctx.quadraticCurveTo(-r*0.8,r*1.1,-r*0.8,r*0.8);ctx.closePath();ink('#fff4dc',3);ell(-r*0.7,-r*0.75,r*0.18,r*0.18);ink(C.creamD,2);for(let i=0;i<6;i++){ctx.fillStyle=C.greyD;ctx.fillRect(-r*0.5,-r*0.55+i*r*0.27,r*1.1-(i%3)*8,4);}}},
  {name:'Hỏi đi hỏi lại',draw(r){ctx.lineWidth=r*0.32;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(0,0,r*0.7,0.3,Math.PI*1.7);ctx.stroke();ctx.lineWidth=r*0.2;ctx.strokeStyle='#c48bff';ctx.stroke();ctx.beginPath();ctx.moveTo(r*0.75,-r*0.85);ctx.lineTo(r*1.05,-r*0.2);ctx.lineTo(r*0.35,-r*0.35);ctx.closePath();ink('#c48bff',3);txt('?',0,r*0.25,r*0.9,'#fff','center',900);}},
  {name:'Dán nguyên file',draw(r){for(let i=3;i>=0;i--){rr(-r*0.8+i*5,-r*0.9-i*6,r*1.5,r*1.8,6);ink(i?'#d8dcf0':'#fff',3);}txt('500',-r*0.05,r*0.15,r*0.55,C.threat,'center',900);txt('trang',-r*0.05,r*0.6,r*0.32,C.ink,'center',800);}},
  {name:'Chat lan man',draw(r){ctx.beginPath();ctx.moveTo(-r,-r*0.6);ctx.quadraticCurveTo(-r,-r,-r*0.5,-r);ctx.lineTo(r*0.6,-r);ctx.quadraticCurveTo(r,-r,r,-r*0.5);ctx.lineTo(r,r*0.3);ctx.quadraticCurveTo(r,r*0.7,r*0.5,r*0.7);ctx.lineTo(-r*0.2,r*0.7);ctx.lineTo(-r*0.7,r*1.1);ctx.lineTo(-r*0.55,r*0.7);ctx.quadraticCurveTo(-r,r*0.7,-r,r*0.3);ctx.closePath();ink(C.green,3);ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-r*0.6,-r*0.15);for(let i=0;i<7;i++)ctx.lineTo(-r*0.6+i*r*0.2,-r*0.15+(i%2?r*0.25:0));ctx.stroke();}},
  {name:'Ảnh 8K thừa',draw(r){rr(-r,-r*0.75,r*2,r*1.5,8);ink('#7dd3ff',3);ctx.beginPath();ctx.moveTo(-r*0.9,r*0.65);ctx.lineTo(-r*0.3,-r*0.2);ctx.lineTo(r*0.1,r*0.3);ctx.lineTo(r*0.4,0);ctx.lineTo(r*0.9,r*0.65);ctx.closePath();ink('#2fae55',2.5);ell(r*0.5,-r*0.4,r*0.18,r*0.18);ink(C.gold,2);rr(-r*0.95,-r*0.7,r*0.7,r*0.4,4);ink(C.threat,2);txt('8K',-r*0.6,-r*0.42,r*0.32,'#fff','center',900);}},
  {name:'Retry vô tội vạ',draw(r){ell(0,r*0.2,r,r*0.55);ink(C.threatD,3);ell(0,0,r*0.95,r*0.55);ink(C.threat,3);txt('RETRY',0,r*0.12,r*0.42,'#fff','center',900);}},
  {name:'Mở tab chat mới',draw(r){for(let i=2;i>=0;i--){rr(-r*0.9+i*8,-r*0.8+i*8,r*1.6,r*1.3,8);ink(i?'#b9c2e6':'#e6e9f7',3);ctx.fillStyle=C.ai;ctx.fillRect(-r*0.9+i*8+3,-r*0.8+i*8+3,r*1.6-6,r*0.24);}txtO('+',r*0.05+16,r*0.3+16,r*0.9,C.hieu,'center',5);}},
  {name:'Dán cả log lỗi',draw(r){rr(-r,-r*0.8,r*2,r*1.6,8);ink('#14172e',3);for(let i=0;i<6;i++){ctx.fillStyle=i%2?C.threat:'#7de8ff';ctx.fillRect(-r*0.8,-r*0.5+i*r*0.22,r*(1.6-(i*0.37)%0.9),r*0.1);}ell(-r*0.75,-r*0.65,4,4);ctx.fillStyle=C.threat;ctx.fill();}},
  {name:'VIẾT HOA HÉT',draw(r){ctx.beginPath();ctx.moveTo(-r*0.9,-r*0.3);ctx.lineTo(r*0.4,-r*0.9);ctx.lineTo(r*0.4,r*0.9);ctx.lineTo(-r*0.9,r*0.3);ctx.closePath();ink('#ff6b9a',3);rr(-r*1.05,-r*0.35,r*0.3,r*0.7,4);ink(C.threatD,3);for(let i=-1;i<=1;i++){ctx.strokeStyle=C.gold;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(r*0.6,i*r*0.45);ctx.lineTo(r*1.0,i*r*0.7);ctx.stroke();}txt('!!',-r*0.15,r*0.2,r*0.6,'#fff','center',900);}},
  {name:'Spam emoji',draw(r){ell(0,0,r*0.9,r*0.9);ink(C.gold,3);ctx.fillStyle=C.ink;ell(-r*0.3,-r*0.2,r*0.1,r*0.16);ctx.fill();ell(r*0.3,-r*0.2,r*0.1,r*0.16);ctx.fill();ctx.strokeStyle=C.ink;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,r*0.1,r*0.45,0.2,Math.PI-0.2);ctx.stroke();[[r*0.9,-r*0.8],[-r*0.95,-r*0.7],[r*0.8,r*0.8]].forEach(([x,y])=>{ell(x,y,r*0.28,r*0.28);ink('#ffd0e0',2.5);});}},
  {name:'Hỏi mà không cho bối cảnh',draw(r){ctx.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ctx.arc(Math.cos(a)*r*0.6,Math.sin(a)*r*0.4,r*0.38,a-1.2,a+1.2);}ctx.closePath();ink('#c9cde6',3);txt('???',0,r*0.2,r*0.62,C.greyD,'center',900);}},
  {name:'"Làm lại từ đầu"',draw(r){rr(-r*0.8,-r*0.9,r*1.6,r*1.8,8);ink('#fff',3);ctx.strokeStyle=C.threat;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-r*0.6,-r*0.6);ctx.lineTo(r*0.6,r*0.6);ctx.moveTo(r*0.6,-r*0.6);ctx.lineTo(-r*0.6,r*0.6);ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.beginPath();ctx.arc(0,0,r*0.95,-0.4,1.2);ctx.stroke();}},
];
const GOODI=[
  {name:'Câu hỏi rõ ràng',draw(r){ell(0,-r*0.2,r*0.75,r*0.8);ink(C.gold,3);rr(-r*0.35,r*0.5,r*0.7,r*0.45,5);ink('#b0bccc',3);ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-r*0.2,r*0.2);ctx.lineTo(0,-r*0.2);ctx.lineTo(r*0.2,r*0.2);ctx.stroke();for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/2;ctx.beginPath();ctx.moveTo(Math.cos(a)*r*0.95,-r*0.2+Math.sin(a)*r*1.0);ctx.lineTo(Math.cos(a)*r*1.2,-r*0.2+Math.sin(a)*r*1.25);ctx.stroke();}}},
  {name:'Context gọn',draw(r){rr(-r*0.9,-r*0.65,r*1.8,r*1.3,10);ink('#fff',3);ctx.fillStyle=C.ai;ctx.fillRect(-r*0.9+3,-r*0.65+3,r*1.8-6,r*0.3);ctx.strokeStyle=C.greenD;ctx.lineWidth=r*0.18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-r*0.35,r*0.15);ctx.lineTo(-r*0.05,r*0.42);ctx.lineTo(r*0.45,-r*0.1);ctx.stroke();ctx.lineCap='butt';}},
  {name:'Mục tiêu rõ',draw(r){for(const [k,c] of [[1,'#fff'],[0.68,C.threat],[0.36,'#fff']]){ell(0,0,r*0.9*k,r*0.9*k);ink(c,3);}ell(0,0,r*0.12,r*0.12);ctx.fillStyle=C.threat;ctx.fill();ctx.strokeStyle=C.ink;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(r*1.1,-r*1.0);ctx.lineTo(0,0);ctx.stroke();ctx.fillStyle=C.gold;ctx.fillRect(r*0.95,-r*1.15,r*0.3,r*0.3);}},
  {name:'Tóm tắt 3 dòng',draw(r){rr(-r*0.8,-r*0.9,r*1.6,r*1.8,8);ink('#fffbe6',3);for(let i=0;i<3;i++){ell(-r*0.45,-r*0.4+i*r*0.42,r*0.09,r*0.09);ctx.fillStyle=C.green;ctx.fill();ctx.fillStyle=C.greyD;ctx.fillRect(-r*0.28,-r*0.44+i*r*0.42,r*0.85,r*0.1);}}},
  {name:'Tự thử trước rồi hỏi',draw(r){ctx.save();ctx.rotate(-0.7);rr(-r*0.18,-r*1.0,r*0.36,r*1.6,4);ink(C.gold,3);ctx.beginPath();ctx.moveTo(-r*0.18,r*0.6);ctx.lineTo(0,r*0.95);ctx.lineTo(r*0.18,r*0.6);ctx.closePath();ink(C.skin,2.5);rr(-r*0.18,-r*1.1,r*0.36,r*0.22,3);ink('#ff8aa8',2.5);ctx.restore();ell(r*0.55,r*0.5,r*0.38,r*0.38);ink(C.green,3);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(r*0.38,r*0.5);ctx.lineTo(r*0.52,r*0.64);ctx.lineTo(r*0.74,r*0.36);ctx.stroke();}},
];
const POWI=[
  {name:'Pin token +20',draw(r){rr(-r*0.55,-r*0.85,r*1.1,r*1.7,8);ink('#2b3a5a',3);rr(-r*0.2,-r*1.05,r*0.4,r*0.22,3);ink('#2b3a5a',2);rr(-r*0.4,-r*0.1,r*0.8,r*0.8,5);ctx.fillStyle=C.green;ctx.fill();txtO('+',0,-r*0.25,r*0.8,C.gold,'center',4);}},
  {name:'Tập trung (chậm)',draw(r){ctx.beginPath();ctx.moveTo(-r*0.6,-r*0.9);ctx.lineTo(r*0.6,-r*0.9);ctx.lineTo(0,0);ctx.lineTo(r*0.6,r*0.9);ctx.lineTo(-r*0.6,r*0.9);ctx.lineTo(0,0);ctx.closePath();ink('#cfe8ff',3);ctx.beginPath();ctx.moveTo(-r*0.35,r*0.85);ctx.lineTo(r*0.35,r*0.85);ctx.lineTo(0,r*0.4);ctx.closePath();ctx.fillStyle=C.gold;ctx.fill();rr(-r*0.75,-r*1.05,r*1.5,r*0.2,4);ink('#8a5a2b',2);rr(-r*0.75,r*0.88,r*1.5,r*0.2,4);ink('#8a5a2b',2);}},
  {name:'Hộp bí ẩn',draw(r){rr(-r*0.8,-r*0.6,r*1.6,r*1.4,6);ink(C.gold,3);rr(-r*0.9,-r*0.8,r*1.8,r*0.35,5);ink(C.goldD,3);ctx.fillStyle=C.threat;ctx.fillRect(-r*0.12,-r*0.8,r*0.24,r*1.6);txtO('?',0,r*0.45,r*0.9,'#fff','center',5);}},
  {name:'Cà phê sữa đá (học x2)',draw(r){ctx.beginPath();ctx.moveTo(-r*0.6,-r*0.6);ctx.lineTo(r*0.6,-r*0.6);ctx.lineTo(r*0.45,r*0.95);ctx.lineTo(-r*0.45,r*0.95);ctx.closePath();ink('#e8f6ff',3);ctx.fillStyle='#b5713a';ctx.fillRect(-r*0.48,-r*0.05,r*0.96,r*0.95);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fillRect(-r*0.3,r*0.05,r*0.22,r*0.22);ctx.fillRect(r*0.08,r*0.25,r*0.22,r*0.22);rr(-r*0.7,-r*0.8,r*1.4,r*0.25,5);ink(C.hieu,3);ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(r*0.2,-r*0.8);ctx.lineTo(r*0.5,-r*1.3);ctx.stroke();}},
  {name:'Bàn phím thần tốc',draw(r){rr(-r,-r*0.55,r*2,r*1.1,8);ink('#3a3f6e',3);for(let y=0;y<3;y++)for(let x=0;x<5;x++){rr(-r*0.85+x*r*0.35,-r*0.4+y*r*0.32,r*0.28,r*0.24,3);ink(y===2&&x>0&&x<4?'#7de8ff':'#e6e9f7',1.5);}}},
];
const BOSSI={name:'Prompt 10.000 chữ',draw(r){ctx.beginPath();ctx.moveTo(-r*0.8,-r);ctx.lineTo(r*0.8,-r);ctx.lineTo(r*0.8,r);ctx.lineTo(-r*0.8,r);ctx.closePath();ink('#fff4dc',4);rr(-r*0.95,-r*1.1,r*1.9,r*0.28,r*0.14);ink('#c8a060',4);rr(-r*0.95,r*0.85,r*1.9,r*0.28,r*0.14);ink('#c8a060',4);for(let i=0;i<9;i++){ctx.fillStyle=C.greyD;ctx.fillRect(-r*0.6,-r*0.7+i*r*0.17,r*1.2-(i%4)*10,5);}txtO('10.000 chữ',0,r*0.1,r*0.3,C.threat,'center',5);}};
scenes.mg4={fragIdx:3,
  enter(){Object.assign(this,{squadN:state.skills.squad?2:0,squadT:0,squadHit:0,evT:9,ev:null,evLeft:0,banner:null,slowT:0,wave:0,waveT:0,objs:[],halves:[],trail:[],token:100,learn:0,el:0,spawnT:1.2,lost:'',won:false,bossDone:false,combo:0,comboT:0,cut:0,miss:0});},
  spawn(kind){
    const x=R(220,1060),toC=(640-x)/640;
    if(kind==='boss'){this.objs.push({k:'boss',x:640,y:780,vx:R(-40,40),vy:-640,r:84,hp:V('mg4BossHP'),rot:0,vr:0.4,g:0.42,cd:0});return;}
    if(kind==='power'){this.objs.push({k:'power',t:RI(0,POWI.length-1),x,y:770,vx:toC*R(60,160),vy:-R(820,940),r:40,rot:0,vr:R(-2,2),g:1,cd:0});return;}
    if(kind==='waste'){this.objs.push({k:'waste',t:RI(0,WASTE.length-1),x,y:770,vx:toC*R(60,200)+R(-40,40),vy:-R(800,960),r:42,rot:0,vr:R(-3,3),g:1,cd:0});return;}
    const good=rng()<V('mg4GoodChance');
    this.objs.push({k:good?'good':'waste',t:good?RI(0,GOODI.length-1):RI(0,WASTE.length-1),x,y:770,vx:toC*R(60,200)+R(-40,40),vy:-R(800,960),r:42,rot:0,vr:R(-3,3),g:1,cd:0});
  },
  update(dt){
    for(const h of this.halves){h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=V('mg4Gravity')*dt;h.rot+=h.vr*dt;h.life-=dt;}this.halves=this.halves.filter(h=>h.life>0);
    this.trail=this.trail.filter(p=>state.t-p.t<0.18);
    if(this.lost||this.won)return;
    this.el+=dt;if(this.comboT>0)this.comboT-=dt;else this.combo=0;if(this.squadT>0)this.squadTick(dt);
    if(this.banner){this.banner.t-=dt;if(this.banner.t<=0)this.banner=null;}
    if(this.slowT>0)this.slowT-=dt;const ts=this.slowT>0?0.4:1;
    if(this.ev){this.evLeft-=dt;if(this.evLeft<=0)this.ev=null;}
    this.evT-=dt;if(this.evT<=0){this.evT=R(10,15);const e=pick(['frenzy','hallu','double']);
      if(e==='frenzy'){this.wave=7;this.waveT=0;this.banner={a:'Sếp giao deadline gấp!',b:'Một loạt prompt rác đang bay tới',t:2};}
      else{this.ev=e;this.evLeft=6;this.banner=e==='hallu'?{a:'AI bị ảo giác!',b:'Trong 6 giây, tên và ánh sáng biến mất: nhìn hình mà chém',t:2}:{a:'Claude vừa được nâng cấp!',b:'Học x2 trong 6 giây',t:2};}
      SFX.ting();}
    if(this.wave>0){this.waveT-=dt;if(this.waveT<=0){this.wave--;this.waveT=0.16;this.spawn('waste');}}
    dt*=ts;
    const k=clamp(this.el/V('mg4RampSec'),0,1);
    this.spawnT-=dt;if(this.spawnT<=0){this.spawnT=lerp(V('mg4SpawnStart'),V('mg4SpawnEnd'),k);if(this.el>8&&rng()<V('mg4PowerChance'))this.spawn('power');else this.spawn();if(k>0.5&&rng()<0.35)this.spawn();}
    if(!this.bossDone&&this.learn>=50&&!this.objs.some(o=>o.k==='boss')){this.spawn('boss');this.bossDone=true;floatText('Cảnh báo: Prompt 10.000 chữ!',640,200,C.threat);SFX.bad();}
    for(const o of this.objs){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=V('mg4Gravity')*o.g*dt;o.rot+=o.vr*dt;if(o.cd>0)o.cd-=dt;if(o.x<o.r||o.x>W-o.r)o.vx*=-1;}
    for(const o of this.objs){if(o.vy>0&&o.y>760+o.r){o.dead=true;
      if(o.k==='waste'){this.token-=V('mg4MissCost');this.miss++;floatText(`-${V('mg4MissCost')} token`,o.x,690,C.threat);SFX.bad();}
      else if(o.k==='good'){this.learn+=V('mg4GoodGain')*(this.ev==='double'?2:1);floatText('+ học được',o.x,690,C.green);SFX.ting();}
      else if(o.k==='boss'){this.token-=25;floatText('-25 token!',o.x,660,C.threat);SFX.lose();}}}
    this.objs=this.objs.filter(o=>!o.dead);
    this.token=clamp(this.token,0,100);this.learn=clamp(this.learn,0,100);
    if(this.token<=0){this.lost='token';SFX.lose();}
    else if(this.learn>=100){this.won=true;setTimeout0(()=>go('result',{i:3,stat:`Chém ${this.cut} thứ tốn token · đồng nghiệp còn ${Math.round(this.token)}% token`}),1.0);}
  },
  slashSeg(x1,y1,x2,y2){
    if(this.lost||this.won)return;
    const L=Math.hypot(x2-x1,y2-y1);if(L<6)return;
    for(const o of this.objs){if(o.cd>0||o.dead)continue;
      const t=clamp(((o.x-x1)*(x2-x1)+(o.y-y1)*(y2-y1))/(L*L),0,1);const d=Math.hypot(x1+(x2-x1)*t-o.x,y1+(y2-y1)*t-o.y);
      if(d<o.r){
        const ang=Math.atan2(y2-y1,x2-x1);
        if(o.k==='boss'){o.hp--;o.cd=0.18;o.vy=Math.min(o.vy,-120);burst(o.x,o.y,C.cream,10);SFX.slash();if(o.hp<=0){o.dead=true;this.learn+=15;this.cut++;this.split(o,ang);floatText('+15 học!',o.x,o.y,C.gold);SFX.good();}continue;}
        o.dead=true;this.split(o,ang);SFX.slash();
        if(o.k==='power'){burst(o.x,o.y,C.gold,16);SFX.good();
          if(o.t===0){this.token+=20;floatText('+20 token!',o.x,o.y-30,C.green);}
          else if(o.t===1){this.slowT=4;this.banner={a:'Chế độ tập trung',b:'Mọi thứ chậm lại 4 giây',t:1.5};}
          else if(o.t===3){this.ev='double';this.evLeft=6;this.banner={a:'Cà phê sữa đá!',b:'Tỉnh cả người: học x2 trong 6 giây',t:1.5};}
          else if(o.t===4){let n=0;for(const q of this.objs)if(q.k==='waste'&&!q.dead){q.dead=true;n++;this.cut++;this.learn+=V('mg4SlashGain');this.split(q,R(0,3));burst(q.x,q.y,C.ai,10);}this.banner={a:'Bàn phím thần tốc!',b:`Chém sạch ${n} thứ tốn token trên màn hình`,t:1.5};}
          else if(o.t===2){const r=RI(0,2);if(r===0){this.learn+=15;floatText('Mở ra: kiến thức mới +15!',o.x,o.y-30,C.gold);}else if(r===1){this.wave=6;this.waveT=0.3;floatText('Mở ra: bom spam!',o.x,o.y-30,C.threat);}else{this.token+=12;floatText('Mở ra: +12 token',o.x,o.y-30,C.green);}}
          continue;}
        if(o.k==='waste'&&o.t===6&&!o.small){for(const sx of[-1,0,1])this.objs.push({k:'waste',t:6,small:true,x:o.x+sx*30,y:o.y,vx:sx*200,vy:-460,r:26,rot:0,vr:3,g:1,cd:0.2});floatText('Thêm 3 tab nữa!',o.x,o.y-40,C.threat);}
        if(o.k==='waste'&&o.t===1&&!o.small&&this.el>25){for(const s of[-1,1])this.objs.push({k:'waste',t:1,small:true,x:o.x+s*30,y:o.y,vx:s*180,vy:-420,r:28,rot:0,vr:3,g:1,cd:0.2});floatText('Hỏi lại thêm 2 lần!',o.x,o.y-40,C.threat);}
        if(o.k==='waste'){this.cut++;this.combo++;this.comboT=0.4;const g=V('mg4SlashGain')*(this.combo>=3?1.5:1)*(this.ev==='double'?2:1);this.learn+=g;burst(o.x,o.y,C.ai,12);if(this.combo>=3)floatText(`Combo x${this.combo}!`,o.x,o.y-40,C.gold);}
        else{this.token-=V('mg4GoodCost');floatText(`Chém nhầm! -${V('mg4GoodCost')} token`,o.x,o.y-30,C.threat);burst(o.x,o.y,C.threat,12);SFX.bad();}
      }}
    this.objs=this.objs.filter(o=>!o.dead);
  },
  useSquad(){if(this.lost||this.won)return;if(!state.skills.squad){floatText('Chưa có hội cốt iu: thắng Trauma 3 (không bỏ qua) để mở',640,120,C.grey);SFX.lock();return;}if(this.squadN<=0||this.squadT>0)return;this.squadN--;this.squadT=6;this.squadHit=0;this.banner={a:'Hội cốt iu tới!',b:'Cả team chém sạch màn hình và chém hộ trong 6 giây',t:1.6};SFX.good();
    for(const o of this.objs)this.squadCut(o);},
  squadCut(o){if(o.dead)return false;if(o.k==='waste'){o.dead=true;this.cut++;this.learn+=V('mg4SlashGain')*1.5;this.split(o,R(0,3));burst(o.x,o.y,C.gold,10);floatText('+'+(V('mg4SlashGain')*1.5)+' học',o.x,o.y-30,C.gold);return true;}
    if(o.k==='boss'&&o.cd<=0){o.hp-=2;o.cd=0.6;burst(o.x,o.y,C.gold,14);if(o.hp<=0){o.dead=true;this.learn+=15;this.cut++;this.split(o,1);floatText('+15 học!',o.x,o.y,C.gold);}return true;}return false;},
  squadTick(dt){this.squadT-=dt;this.squadHit-=dt;if(this.squadHit>0)return;for(const o of this.objs)if(o.y<720&&this.squadCut(o)){SFX.slash();this.squadHit=0.12;break;}},
  split(o,ang){for(const s of[-1,1])this.halves.push({...o,side:s,ang,vx:o.vx+Math.cos(ang+Math.PI/2)*s*160,vy:o.vy*0.3-100,vr:s*4,life:1.2});},
  drawObj(o,half){
    ctx.save();ctx.translate(o.x,o.y);
    if(half){ctx.rotate(o.ang);ctx.beginPath();ctx.rect(-o.r*2,o.side<0?-o.r*2:0,o.r*4,o.r*2);ctx.clip();ctx.rotate(-o.ang);}
    ctx.rotate(o.rot*0.3);
    const def=o.k==='boss'?BOSSI:o.k==='good'?GOODI[o.t]:o.k==='power'?POWI[o.t]:WASTE[o.t];const hal=this.ev==='hallu';
    if(o.k==='good'&&!half&&!hal){ctx.shadowColor=C.green;ctx.shadowBlur=18;}if(o.k==='power'&&!half){ctx.shadowColor=C.gold;ctx.shadowBlur=22;}
    def.draw(o.r);ctx.shadowBlur=0;ctx.restore();
    if(!half&&o.k!=='boss'&&!(this.ev==='hallu'&&o.k!=='power'))txtO(def.name,o.x,o.y+o.r+26,16,o.k==='good'?C.green:o.k==='power'?C.gold:'#fff','center',4,800);
    if(!half&&o.k==='boss'){for(let i=0;i<V('mg4BossHP');i++){rr(o.x-60+i*24,o.y-o.r-34,20,10,4);ink(i<o.hp?C.threat:C.greyD,2);}}
  },
  draw(){
    drawSky(state.t,'#0f1838','#1c3a5a');
    ctx.drawImage(officeBg(),0,0);
    // Hiếu + coworker at desk bottom-left
    if(E3D.on)desk(20,600,360);else{rr(20,600,360,24,6);gink('#8a5f36',3);ctx.fillStyle=C.ink;ctx.fillRect(40,624,8,60);ctx.fillRect(352,624,8,60);}
    drawHieu(110,700,0.75,'happy');drawRobot(280,700,0.75,this.token<30?'tired':'happy',this.token/100);
    for(const h of this.halves){ctx.globalAlpha=clamp(h.life,0,1);this.drawObj(h,true);}ctx.globalAlpha=1;
    if(E3D.on){this.objs.forEach((o,i)=>{const def=o.k==='boss'?BOSSI:o.k==='good'?GOODI[o.t]:o.k==='power'?POWI[o.t]:WASTE[o.t];const hal=this.ev==='hallu';const key='o'+o.k+o.t+(hal?'h':'');const R=48;
        const fn=()=>{ctx.translate(R*1.6,R*1.6);if(o.k==='good'&&!hal){ctx.shadowColor=C.green;ctx.shadowBlur=14;}if(o.k==='power'){ctx.shadowColor=C.gold;ctx.shadowBlur=16;}def.draw(R);ctx.shadowBlur=0;};
        E3D.card('ob'+i,o.x-o.r*1.6,o.y-o.r*1.6,o.r*3.2,o.r*3.2,Math.sin(o.rot*0.9)*0.9,key,fn,key,fn,{noEdge:true,roll:-o.rot*0.3,d:8});
        if(o.k!=='boss'&&!(hal&&o.k!=='power'))txtO(def.name,o.x,o.y+o.r+26,16,o.k==='good'?C.green:o.k==='power'?C.gold:'#fff','center',4,800);
        if(o.k==='boss'){for(let j=0;j<V('mg4BossHP');j++){rr(o.x-60+j*24,o.y-o.r-34,20,10,4);ink(j<o.hp?C.threat:C.greyD,2);}}});}
    else for(const o of this.objs)this.drawObj(o,false);
    // trail
    if(this.trail.length>1){ctx.lineCap='round';for(let i=1;i<this.trail.length;i++){const a=this.trail[i-1],b=this.trail[i];const w=2+i/this.trail.length*10;ctx.strokeStyle='rgba(61,224,255,0.9)';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();this.trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.lineCap='butt';}
    if(this.ev==='hallu'){ctx.fillStyle='rgba(160,60,200,0.18)';ctx.fillRect(0,0,W,H);}
    if(this.slowT>0){ctx.fillStyle='rgba(120,200,255,0.12)';ctx.fillRect(0,0,W,H);}
    if(this.banner){ctx.globalAlpha=clamp(this.banner.t*2,0,1);rr(340,150,600,96,16);pop(C.gold);txt(this.banner.a,640,192,30,C.ink,'center',900);txt(this.banner.b,640,226,18,C.ink,'center',700);ctx.globalAlpha=1;}
    if(this.ev){txt(this.ev==='hallu'?`Ảo giác: ${Math.ceil(this.evLeft)}s`:`Học x2: ${Math.ceil(this.evLeft)}s`,1240,140,18,this.ev==='hallu'?'#d9a0ff':C.green,'right',800);}
    if(this.squadT>3.2&&E3D.on){const k=(6-this.squadT)/2.8;for(let i=0;i<6;i++){const m=GOODS[i%GOODS.length];const x=lerp(-260,W+420,k)-i*120;const sw=Math.sin(k*40+i*1.7)*0.9;if(x>-120&&x<W+120){drawMate(x,560+(i%2)*70,0.62,m,'happy',{walk:true,armL:sw,armR:-sw,dz:0.6+(i%2)*0.5});ctx.fillStyle='rgba(255,230,140,0.35)';for(let d=1;d<5;d++){ctx.beginPath();ctx.arc(x-40-d*26,640+(i%2)*70-d*4,10-d*1.6,0,7);ctx.fill();}}}}
    else if(this.squadT>4.6){const k=(6-this.squadT)/1.4;for(let i=0;i<5;i++){teamPortrait(lerp(-120,W+560,k)-i*110,180+i*80+Math.sin(k*9+i)*10,90,84,GOODS[i]);}}
    if(this.squadT>0){ctx.fillStyle='rgba(255,210,80,0.08)';ctx.fillRect(0,0,W,H);for(let i=0;i<4;i++)teamPortrait(20+i*70,600,62,58,GOODS[(i+4)%8]);chip(`Hội cốt iu đang chém hộ · ${Math.ceil(this.squadT)}s`,160,586,C.ink,C.gold,15);}
    hudTop(FRAGS[3].title,FRAGS[3].col);skipBtn(3);button(state.skills.squad?`Hội cốt iu (${this.squadN}) · Space`:'Hội cốt iu (khóa)',850,8,230,40,()=>this.useSquad(),{size:16,color:state.skills.squad&&this.squadN>0&&!(this.squadT>0)?C.gold:C.greyD,key:''});
    bar(360,22,240,22,this.token/100,this.token>30?C.ai:C.threat,null);txt(`Token đồng nghiệp ${Math.round(this.token)}%`,612,40,18,C.ai,'left',800);
    rr(820,66,440,58,14);pnl(2);bar(838,92,404,20,this.learn/100,C.green,'Hiếu học được',`${Math.round(this.learn)}%`);
    txt('Giữ chuột và vuốt để chém · P: tạm dừng',640,706,16,C.grey,'center',600);
    if(this.el<5){rr(400,250,480,110,16);pnl(3);txt('Chém thứ tốn token!',640,290,26,C.gold,'center',900);txt('Đừng chém thứ phát sáng xanh lá',640,328,20,C.green,'center',700);}
    if(this.lost)overlayLose('Đồng nghiệp hết token!','Đồng nghiệp Claude cạn token giữa buổi học. Chém nhanh hơn và đừng chém nhầm câu hỏi hay nhé.',()=>go('mg4'));
  },
  pdown(x,y){this.trail=[{x,y,t:state.t}];},
  pmove(x,y){if(!mouse.down)return;const l=this.trail[this.trail.length-1];this.trail.push({x,y,t:state.t});if(l)this.slashSeg(l.x,l.y,x,y);},
  pup(){},
  key(k){if(this.lost&&k==='Enter')go('mg4');if(k===' ')this.useSquad();},
  realtime:true,
};

// ==================== FIGURES ====================
scenes.figures={update(){},draw(){
  ctx.fillStyle='#2a2f66';ctx.fillRect(0,0,W,H);
  txt('Figures: mọi nhân vật / vật thể',20,30,20,C.gold,'left',800);
  const row1=[['Hiếu',x=>drawHieu(x,230,0.9)],['Hiếu khóc',x=>drawHieu(x,230,0.9,'cry')],['Chị sếp',x=>drawBoss(x,230,0.9)],['Marketer',x=>drawMarketer(x,230,0.9)],['Developer',x=>drawDev(x,230,0.9)],['Thầy bói',x=>drawFortune(x,230,0.9)],['ChatGPT Astra 6',x=>drawDeity(x,240,0.6,'astra')],['Claude Fable 5.2',x=>drawDeity(x,240,0.6,'fable')],['Đồng nghiệp Claude',x=>drawRobot(x,230,0.9)]];
  row1.forEach(([n,f],i)=>{const x=70+i*140;f(x);txt(n,x,258,14,C.text,'center',700);});
  const items=[...WASTE.map(w=>['waste',w]),...GOODI.map(g=>['good',g]),...POWI.map(g=>['power',g]),['boss',BOSSI]];
  items.forEach(([k,d],i)=>{const x=56+i*106,y=340;ctx.save();ctx.translate(x,y);d.draw(k==='boss'?44:36);ctx.restore();txt(d.name,x,y+66,14,k==='good'?C.green:C.text,'center',700);});
  GOODS.forEach((m,i)=>{teamPortrait(20+i*89,450,80,80,m);txt(m.name,60+i*89,548,14,C.text,'center',700);});
  BADS.forEach((m,i)=>{teamPortrait(20+i*155,580,80,80,m);wrap(m.trait,60+i*155,682,150,14,1.2,C.threat,'center',700);});
}};

// ==================== LOOP & INPUT ====================
const keysDown={};
function handleKey(k){
  audio();
  if(k==='m'||k==='M'){state.muted=!state.muted;return;}
  if(state.tut){if(k==='Enter'||k===' '||k==='ArrowRight')tutNext();if(k==='Escape')endTut();return;}
  const sc=scenes[state.scene];
  if((k==='p'||k==='P'||k==='Escape')&&sc.realtime&&!sc.lost&&!sc.won){state.paused=!state.paused;return;}
  if((k==='n'||k==='N')&&sc.fragIdx!==undefined){skipFrag(sc.fragIdx);return;}
  if(state.paused)return;
  sc.key&&sc.key(k);
}
function tick(){
  state.t+=DT;
  for(const t of timers)t.t-=DT;const due=timers.filter(t=>t.t<=0);timers=timers.filter(t=>t.t>0);due.forEach(t=>t.fn());
  state.trans=Math.max(0,(state.trans||0)-0.06);
  if(state.paused)return;
  const sc=scenes[state.scene];if(!state.tut)sc.update&&sc.update(DT);updFx(DT);
}
function render(){
  buttons=[];ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
  {const sc=scenes[state.scene];if(state.tut){const b=sc.banner;sc.banner=null;sc.draw();sc.banner=b;}else sc.draw();}drawFx();
  ctx.drawImage(vignette(),0,0);
  if(state.tut)drawTut();
  if(state.paused)overlayPause();
  if(state.trans>0){const k=state.trans;ctx.fillStyle=`rgba(8,6,22,${k})`;ctx.fillRect(0,0,W,H);}
}
let _vig=null;function vignette(){if(_vig)return _vig;_vig=document.createElement('canvas');_vig.width=W;_vig.height=H;const c=_vig.getContext('2d');const g=c.createRadialGradient(W/2,H/2,H*0.45,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,2,18,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);return _vig;}
let acc=0,last=performance.now(),autoRun=true;
function frame(now){acc+=Math.min(0.25,(now-last)/1000);last=now;if(autoRun){while(acc>=DT){tick();acc-=DT;}}render();requestAnimationFrame(frame);}
function toLogical(e){const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};}
cv.addEventListener('pointerdown',e=>{audio();try{cv.setPointerCapture(e.pointerId);}catch(_){}const p=toLogical(e);mouse.x=p.x;mouse.y=p.y;mouse.down=true;
  for(let i=buttons.length-1;i>=0;i--){const b=buttons[i];if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){b.cb();return;}}
  if(state.paused||state.tut)return;const sc=scenes[state.scene];sc.pdown&&sc.pdown(p.x,p.y);});
cv.addEventListener('pointermove',e=>{const p=toLogical(e);mouse.x=p.x;mouse.y=p.y;if(state.paused||state.tut)return;const sc=scenes[state.scene];sc.pmove&&sc.pmove(p.x,p.y);});
cv.addEventListener('pointerup',e=>{const p=toLogical(e);mouse.down=false;const sc=scenes[state.scene];sc.pup&&sc.pup(p.x,p.y);});
cv.addEventListener('pointercancel',()=>{mouse.down=false;const sc=scenes[state.scene];sc.pup&&sc.pup();});
window.addEventListener('keydown',e=>{if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(!e.repeat){keysDown[e.key]=true;handleKey(e.key);}});
window.addEventListener('keyup',e=>{keysDown[e.key]=false;});
window.addEventListener('blur',()=>{for(const k in keysDown)keysDown[k]=false;const sc=scenes[state.scene];if(sc.realtime&&!sc.lost&&!sc.won)state.paused=true;});

window.game={get scene(){return state.scene;},state,scenes,go,
  press(k,holdFrames=0){keysDown[k]=true;handleKey(k);for(let i=0;i<holdFrames;i++)tick();keysDown[k]=false;},
  step(n=1){for(let i=0;i<n;i++)tick();render();},
  pause(v){autoRun=!v;}};
const qs=new URLSearchParams(location.search);const startScene=qs.get('scene');
if(startScene&&scenes[startScene]){if(startScene.startsWith('mg')){const i=+startScene[2]-1;for(let k=0;k<i;k++)state.frags[k]=true;}go(startScene,startScene==='story'?0:undefined);}
requestAnimationFrame(frame);
