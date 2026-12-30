// Plataformas espacial. Usa C, K, S, M, ph, esc, beep de index.html
const PAL={K:"#140a1e",h:"#1c1220",H:"#56356b",s:"#f0b992",d:"#c4825f",P:"#ff4f9a",p:"#a82566",W:"#ffffff",g:"#a9a6c4",k:"#2b2540",G:"#5ee08a",D:"#1f8a63",C:"#59e1ff",B:"#2767b8",V:"#b56cff",v:"#6b2fb3",Y:"#ffd23f"};
function sprite(rows){const c=document.createElement("canvas");c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext("2d");rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(PAL[k]){x.fillStyle=PAL[k];x.fillRect(i,j,1,1)}}));return c}
const HEAD=["....KKKKKKK.....","..KKhhHHHhhKK...",".KhhHHhhhhHhhK..",".KhHhhhhhhhhhK..","KhhhhhsssshhhK..","KhHhhsssssssKK..","KhhhsssKsssKsK..","KhHhsssKsssKsK..","KhhhdsssssPssK..","KhHhKdssssssK...","KhhhhKKsppKK...."];
const BODY=["KhHhKPPWPPPWK...","KhhKPPPWYPkPPK..","KhKsKkPWPPPKsK..",".KKWWKkkkkkKWWK.","..KKKPPWWPPKKK..","....KPPPKPPPK..."];
const ARMS=["KhHKKPPWPPPWKKWK","KhhKPPPWYPkPPPK.","KhhKKkPWPPPKKK..",".KhKKKkkkkkKK...","..KKKPPWWPPK....","....KPPPKPPPK..."];
const LEGS={
 stand:["....KPWK.KWPK...","....KPWK.KWPK...","....KkkK.KkkK...","....KWWK.KWWK...","....KkkkKKkkkK..","....KKKKKKKKKK.."],
 walk1:["...KPWPK.KPWPK..","..KPWK.....KWPK.",".KkkK.......KkkK",".KWWK.......KWWK",".KkkkK......Kkkk",".KKKKK......KKKK"],
 walk2:[".....KPWPWPK....",".....KPWKWPK....","....KkkKKPWK....","....KWWKKkkK....","....KkkKKWWkK...",".....KK.KKKKK..."],
 jump:["...KPWPKKPWPK...","..KPWKK..KPWKK..",".KWWkkK...KkkK..",".KkkkK....KWWK..","..KKK.....KkkkK.","...........KKKK."],
 fall:["....KPWK.KWPK...","...KPWK...KWPK..","..KkkK.....KkkK.","..KWWK.....KWWK.","..KKKK.....KKKK.","................"]};
const girl=(legs,b=BODY)=>sprite([...HEAD,...b,...LEGS[legs]]);
const A={idle:[girl("stand")],walk:[girl("walk1"),girl("stand"),girl("walk2"),girl("stand")],jump:[girl("jump",ARMS)],fall:[girl("fall",ARMS)],hurt:[girl("fall")],win:[girl("stand",ARMS),girl("jump",ARMS)]};
const EN={
 alien:[["....KKKKKK....","..KKGGGGGGKK..",".KGGWWGGWWGGK.",".KGWKKWWKKWGK.",".KGWKKGGKKWGK.","..KGGGDDGGGK..","...KKDDDDKK...","..KGGKDDKGGK..","..KKKKKKKKKK..",".KDDK....KDDK."]],
 robot:[[".......YY.....",".......KK.....","..KKKKKKKKKK..",".KggWWggggggK.",".KgKCCKKCCKgK.",".KgKCBKKCBKgK.",".KggggggggggK.","..KKBBBBBBKK..","...KggggggK...","....KYYYYK....",".....KYYK....."]],
 slime:[[".....KKKK.....","...KKVVVVKK...","..KVWWVVVVVK..",".KVWVVVVVVVVK.",".KVVKKVVKKVVK.","KVVVKWVVKWVVVK","KVVVVVKKVVVVvK","KvVVVVVVVVVvvK","KvvvvvvvvvvvvK",".KKKKKKKKKKKK."]]};
for(const k in EN)EN[k]=sprite(EN[k][0]);
function layer(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"));return c}
const rnd=i=>Math.abs(Math.sin(i*91.7)*1e4)%1;
const TILE=layer(16,16,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};r("#3b2a68",0,0,16,16);r("#5a46a0",1,1,14,7);r("#241748",0,15,16,1);r("#241748",15,0,1,16);r("#2d1f55",1,9,14,1);r("#8f7ad6",2,3,2,2);r("#8f7ad6",12,11,2,2);r("#1a1035",3,4,1,1)});
const STARS=layer(200,320,x=>{for(let i=0;i<110;i++){x.fillStyle=["#fff","#ffd23f","#59e1ff","#ff9ccb"][i%4];const s=i%13?1:2;x.fillRect(rnd(i)*198|0,rnd(i+200)*300|0,s,s)}});
const NEB=layer(360,320,x=>{[[60,90,"#ff4f9a"],[190,180,"#4361ee"],[290,70,"#9d4edd"]].forEach(([a,b,c])=>{for(let r=70;r>8;r-=10){x.globalAlpha=.07;x.fillStyle=c;x.beginPath();x.ellipse(a,b,r*1.3,r*.7,.4,0,7);x.fill()}})});
const PLAN=layer(420,320,x=>{[[60,80,26,"#ff8a3d","#8a2f55"],[250,120,16,"#59e1ff","#28458f"],[370,60,34,"#c77dff","#46207a"]].forEach(([a,b,r,l,d],i)=>{const g=x.createRadialGradient(a-r/2,b-r/2,2,a,b,r);g.addColorStop(0,l);g.addColorStop(1,d);x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,7);x.fill();if(i!=1){x.strokeStyle="#ffd9a8";x.lineWidth=3;x.beginPath();x.ellipse(a,b,r*1.7,r*.35,-.35,-.2,3.35);x.stroke()}})});
const CITY=layer(320,320,x=>{for(let i=0;i<10;i++){const h=40+rnd(i)*80|0,a=i*32;x.fillStyle="#23154a";x.fillRect(a+3,250-h,24,h+70);x.fillRect(a+13,238-h,3,12);x.fillStyle="#ffd23f88";for(let j=256-h;j<236;j+=12)x.fillRect(a+8+(j%3)*5,j,3,4)}});

function startGame(done){
 const W=180,H=320,END=1900;
 S.innerHTML=`<canvas width="${W}" height="${H}"></canvas><div id="pad">${[["arrowleft","◀"],["arrowright","▶"],["shift","⚡"],[" ","⬆"]].map(b=>`<button data-k="${b[0]}">${b[1]}</button>`).join("")}</div><style>#pad{position:absolute;bottom:2cqh;left:3cqw;right:3cqw;display:flex;gap:3cqw;touch-action:none}#pad button{height:11cqh;width:20cqw;font-size:8cqw;border-radius:18px;background:#ff4f9a88;padding:0}#pad button:last-child{margin-left:auto;width:26cqw}</style>`;
 S.className="";
 const cv=S.querySelector("canvas"),x=cv.getContext("2d");x.imageSmoothingEnabled=false;
 const clear=()=>{for(const k in K)K[k]=0};clear();
 S.querySelectorAll("[data-k]").forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[b.dataset.k]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>K[b.dataset.k]=0});
 const ground=[[0,330],[380,300],[730,330],[1120,260],[1440,460]].map(([a,w])=>({x:a,y:232,w,h:88}));
 const plats=[[110,184,48],[220,148,64],[450,188,32],[530,150,48],[800,180,48],[870,150,40],[930,120,64],[1190,176,48],[1300,140,48],[1520,180,32],[1580,140,64]].map(([a,b,w])=>({x:a,y:b,w,h:16}));
 const movers=[{x:335,y:200,w:40,h:10,a:325,b:345,v:.5},{x:1060,y:196,w:40,h:10,a:1055,b:1085,v:.6},{x:1385,y:196,w:40,h:10,a:1380,b:1405,v:.6}];
 const spikes=[[490,48],[860,32],[1660,32]];
 const solids=[...ground,...plats,...movers];
 const items=[[250,126],[962,98],[1610,118]].map(([a,b],i)=>({x:a,y:b,i,got:false}));
 const mk=()=>[["alien",150,232,110,210],["slime",580,232],["robot",700,170,680,740],["alien",810,232,780,840],["alien",945,120,934,990],["slime",1240,232],["robot",1350,110,1320,1400],["alien",1560,232,1500,1630],["slime",1730,232]].map(([t,a,b,l,r])=>({t,x:a,y:b,y0:b,l,r,v:.4,vy:0,w:14,dead:0}));
 let en,p,hp,cp=30,cam=0,f=0,inv=0,pause=false,msg="",mt=0,win=0,prev=false,coy=0,fx=[],acc=0,last=performance.now();
 const spawn=()=>{p={x:cp,y:200,vx:0,vy:0,ground:false,face:1}};
 const reset=()=>{hp=3;en=mk();spawn();inv=90};reset();
 const say=t=>{msg=t;mt=150};
 const burst=(a,b,c)=>{for(let i=0;i<18;i++)fx.push({x:a,y:b,vx:Math.cos(i/3)*(1+i%3*.5),vy:Math.sin(i/3)*(1+i%3*.5),t:35,c})};
 const modal2=(html,label,then)=>{pause=true;clear();M.innerHTML=html+`<button>${label}</button>`;M.style.display="flex";M.querySelector("button").onclick=()=>{M.style.display="none";clear();pause=false;then&&then()}};
 function hurt(dir,fell){
  if(inv&&!fell)return;hp--;beep(120);inv=90;
  if(hp<=0)return modal2('<p class="px">SIN VIDA</p><h2>Vuelve, piloto. Te espero.</h2>',"Reintentar",reset);
  if(fell)spawn();else{p.vx=dir*2.5;p.vy=-3}
 }
 function step(){
  f++;if(inv)inv--;if(mt)mt--;
  fx=fx.filter(o=>(o.x+=o.vx,o.y+=o.vy,--o.t>0));
  if(win){if(++win==150)modal2(`<p class="px">¡NIVEL COMPLETADO!</p><div class="col">${C.recuerdos.map(r=>`<div>${ph(r[2])}<p>${r[0]} ${esc(r[1])}</p></div>`).join("")}</div>`,"Seguir nuestra historia",done);return}
  movers.forEach(m=>{const on=p.ground&&p.y==m.y&&p.x+5>m.x&&p.x-5<m.x+m.w;m.x+=m.v;if(m.x<m.a||m.x>m.b)m.v*=-1;if(on)p.x+=m.v});
  const dir=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0),max=K.shift?2.4:1.5,jk=!!(K[" "]||K.arrowup||K.w);
  if(dir){p.vx+=dir*.14;p.face=dir}else p.vx*=.84;
  if(inv<70)p.vx=Math.max(-max,Math.min(max,p.vx));
  coy=p.ground?7:coy-1;
  if(jk&&!prev&&coy>0){p.vy=-5.2;coy=0;beep(520)}
  if(!jk&&p.vy<-2)p.vy=-2;prev=jk;
  p.vy=Math.min(6,p.vy+.24);
  const hit=s=>p.x+5>s.x&&p.x-5<s.x+s.w&&p.y>s.y&&p.y-22<s.y+s.h;
  p.x=Math.max(6,Math.min(END-6,p.x+p.vx));
  solids.forEach(s=>{if(hit(s)){p.x=p.vx>0?s.x-5:s.x+s.w+5;p.vx=0}});
  p.y+=p.vy;p.ground=false;
  solids.forEach(s=>{if(hit(s)){if(p.vy>=0){p.y=s.y;p.ground=true}else p.y=s.y+s.h+22;p.vy=0}});
  if(p.y>H+30)hurt(0,true);
  if(spikes.some(([a,w])=>p.x>a&&p.x<a+w&&p.y>225&&p.y<=233))hurt(-p.face);
  if(cp<900&&p.x>900&&p.x<1040){cp=900;say("¡Checkpoint! 💗");burst(900,210,"#59e1ff")}
  en.forEach(e=>{if(e.dead)return;
   if(e.t=="alien"){e.x+=e.v;if(e.x<e.l||e.x>e.r)e.v*=-1}
   if(e.t=="robot"){e.x+=e.v;if(e.x<e.l||e.x>e.r)e.v*=-1;e.y=e.y0+Math.sin(f/40)*38}
   if(e.t=="slime"){if(f%110==0)e.vy=-4.2;e.vy+=.2;e.y=Math.min(e.y0,e.y+e.vy)}
   if(Math.abs(p.x-e.x)<11&&p.y>e.y-10&&p.y-20<e.y){
    if(p.vy>0&&p.y<e.y-1){e.dead=1;p.vy=jk?-5:-3.5;burst(e.x,e.y-5,"#ffd23f");beep(760)}else hurt(p.x<e.x?-1:1)}});
  items.forEach(o=>{if(o.got||pause||Math.abs(p.x-o.x)>12||Math.abs(p.y-12-o.y)>18)return;
   o.got=true;burst(o.x,o.y,"#ff4f9a");beep(990);const r=C.recuerdos[o.i];
   modal2(`<p class="px">${r[0]} ${esc(r[1])}</p>${ph(r[2],"","big")}<p>${esc(r[3])}</p>${o.i==2?`<p>${esc(C.secreto[1])}</p>`:""}`,"Continuar")});
  if(p.x>1830){const falta=items.filter(o=>!o.got).map(o=>C.recuerdos[o.i][1]);
   if(falta.length){say("Falta: "+falta.join(", "));p.x=1828;p.vx=-2}else if(p.ground){win=1;p.vx=0;beep(660);burst(1850,190,"#ffd23f")}}
  cam+=(Math.max(0,Math.min(END-W,p.x-W/2+p.face*20))-cam)*.09;
 }
 const par=(img,k)=>{const o=-(cam*k%img.width)|0;x.drawImage(img,o,0);x.drawImage(img,o+img.width,0)};
 const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a|0,b|0,w,h)};
 const txt=(t,a,b,s=8,c="#fff")=>{x.font=s+"px 'Press Start 2P',monospace";x.textAlign="center";x.fillStyle="#140a1e";x.fillText(t,a+1,b+1,W-8);x.fillStyle=c;x.fillText(t,a,b,W-8)};
 const img=(s,a,b,flip)=>{x.save();x.translate(a|0,b|0);if(flip)x.scale(-1,1);x.drawImage(s,-s.width/2|0,-s.height);x.restore()};
 function paint(){
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#090524");g.addColorStop(1,"#4b1b6b");R(g,0,0,W,H);
  par(STARS,.08);par(NEB,.15);par(PLAN,.28);par(CITY,.5);
  x.save();x.translate(-Math.round(cam),0);
  [...ground,...plats].forEach(s=>{x.save();x.beginPath();x.rect(s.x,s.y,s.w,s.h);x.clip();for(let a=s.x;a<s.x+s.w;a+=16)for(let b=s.y;b<s.y+s.h;b+=16)x.drawImage(TILE,a,b);x.restore();R("#ff4f9a",s.x,s.y,s.w,3);R("#ffc2dc",s.x,s.y,s.w,1)});
  movers.forEach(m=>{R("#140a1e",m.x,m.y,m.w,m.h);R("#59e1ff",m.x+1,m.y+1,m.w-2,3);R("#2767b8",m.x+1,m.y+4,m.w-2,5);R("#ffd23f",m.x+m.w/2-4,m.y+10,8,3+f%6/2)});
  spikes.forEach(([a,w])=>{for(let i=a;i<a+w;i+=8){x.fillStyle="#cfe9ff";x.beginPath();x.moveTo(i,232);x.lineTo(i+4,220);x.lineTo(i+8,232);x.fill();R("#59e1ff",i+3,224,2,8)}});
  R("#a9a6c4",900,202,3,30);R(cp>=900?"#ff4f9a":"#2b2540",903,202,16,11);
  const open=items.every(o=>o.got);
  for(let r=30;r>5;r-=6){x.strokeStyle=open?["#ff4f9a","#ffd23f","#59e1ff"][(r/6+f/10|0)%3]:"#56506e";x.lineWidth=4;x.beginPath();x.ellipse(1855,200,r*.7,r,0,0,7);x.stroke()}
  if(!open)txt("🔒",1855,204,14);
  items.forEach(o=>{if(!o.got){const b=o.y+Math.sin(f/15)*3;x.globalAlpha=.25;R("#ffd23f",o.x-10,b-10,20,20);x.globalAlpha=1;txt(C.recuerdos[o.i][0],o.x,b+6,15)}});
  en.forEach(e=>{if(!e.dead){const sq=e.t=="alien"?f/12&1:0;img(EN[e.t],e.x,e.y+sq,e.v>0&&e.t!="slime")}});
  const st=win?"win":inv>60?"hurt":!p.ground?(p.vy<0?"jump":"fall"):Math.abs(p.vx)>.3?"walk":"idle";
  const fr=A[st][(f/(win?18:K.shift?5:8)|0)%A[st].length];
  if(!(inv&&f%8<4))img(fr,p.x,p.y+(st=="idle"&&f%60<30?1:0),p.face<0);
  fx.forEach(o=>R(o.c,o.x,o.y,2,2));x.restore();
  txt("♥".repeat(hp),30,62,10,"#ff4f9a");
  items.forEach((o,i)=>{x.globalAlpha=o.got?1:.3;txt(C.recuerdos[i][0],110+i*22,62,13)});x.globalAlpha=1;
  if(mt)txt(msg,W/2,86,7,"#ffd23f");
 }
 (function loop(now){
  if(!cv.isConnected)return;requestAnimationFrame(loop);
  acc+=Math.min(100,now-last||0);last=now;
  while(acc>=16.6){if(!pause)step();acc-=16.6}
  paint();
 })(last);
}
