/* ホームの小さなロボットたち */
{
const $=s=>document.querySelector(s);
const OB=[{t:.2},{t:.42},{t:.63},{t:.86},{t:1.45,cry:'え？'}];
const cv=$('#scene'),c=cv.getContext('2d'),hero=$('#hero'),say=$('#say');
const INK='#26282b',ORG='#e8590c',CARD='#fffdf8',FONT=getComputedStyle(document.body).fontFamily;
let W=0,H=0,G=0,FX=0,top0=0,S=50,N=4,run=[],shouts=[],clock=0,next=0,last=0,raf=0,seq=0,seen=true,stopped=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),lite=!!navigator.connection?.saveData;
const lerp=(a,b,t)=>a+(b-a)*t;
/* 糸 i の位置 t。いちばん下の糸だけが工場の床へ続く */
const at=(i,t)=>{
  if(t>1)return[lerp(FX,W,t-1),G];
  const R=G-top0,q=i/(N-1),a=top0+R*(.14+.62*q),b=lerp(G-R*.42,G,q);
  return[lerp(-20,FX,t),lerp(a,b,t)+Math.sin(Math.PI*t)*R*.05*(1-q*.6)];
};
const spawn=()=>{
  const ob=[4,1,3,0,2,4,2,3,1][seq%9],i=ob===4?N-1:[0,2,1][seq%3]%N;seq++;
  run.push({i,t:-.02,o:ob,s:0,ph:seq*1.7,v:.075+(seq*7%5)*.006,k:.9+(seq*3%4)*.07,j:(seq*5%7-3)*.018});
};
const step=dt=>{
  clock+=dt;if(clock>next){spawn();next=clock+(W<700?1.25:.85)}
  for(const r of run){
    r.ph+=dt*13;
    if(r.s===0){r.t+=r.v*dt*(W<700?1.15:1);[r.x,r.y]=at(r.i,r.t);
      if(r.t>=OB[r.o].t+(r.o<4?r.j:0)){r.s=1;r.vy=-130;r.vx=r.t>1?14:34;r.a=0;r.d=seq%2?1:-1;r.z=0;
        if(OB[r.o].cry&&shouts.length<(W<700?1:2)&&!shouts.some(b=>Math.abs(b.x-r.x)<200))shouts.push({x:r.x,y:r.y-S*1.5,s:OB[r.o].cry,z:0})}}
    else if(r.s===1){r.vy+=760*dt;r.y+=r.vy*dt;r.x+=r.vx*dt;r.a=Math.min(1,r.a+dt*2.1);if(r.y>=G&&r.vy>0){r.y=G;r.s=2;r.a=1}}
    else r.z+=dt;
  }
  run=run.filter(r=>r.z===undefined||r.z<13);
  shouts.forEach(b=>b.z+=dt);shouts=shouts.filter(b=>b.z<1.9);
};
const line=(...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
/* 原点は足元。a=0 走る、a=1 倒れている */
const puppet=r=>{
  const s=S*r.k,down=r.s>0,col=down?ORG:INK,A=down?r.a:0;
  c.save();c.globalAlpha=r.z>11?Math.max(0,(13-r.z)/2):1;
  c.translate(r.x,r.y-(down?A*s*.2:0));c.rotate(down?r.d*A*Math.PI/2:.16);
  c.strokeStyle=c.fillStyle=col;c.lineWidth=s*.085;c.lineCap=c.lineJoin='round';
  const w=down?.55:Math.sin(r.ph),w2=down?-.4:-w,hip=[0,-s*.4],sh=[0,-s*.68];
  const leg=q=>{const k=[q*s*.19,-s*.2];line(hip,k,[q*s*.2-(q<0?s*.13:0),q<0?-s*.1:0])},arm=q=>line(sh,[q*s*.17,-s*.52],[q*s*.17+s*.13,-s*.6]);
  leg(w);leg(w2);arm(w2);
  c.beginPath();c.moveTo(-s*.13,-s*.72);c.lineTo(s*.13,-s*.72);c.lineTo(s*.09,-s*.37);c.lineTo(-s*.09,-s*.37);c.fill();
  arm(w);
  rr(-s*.19,-s*1.12,s*.38,s*.34,s*.09);
  /* 切れた糸、または背中から後ろへ伸びる糸 */
  c.lineWidth=1;c.beginPath();c.moveTo(0,-s*1.12);down?c.bezierCurveTo(s*.1,-s*1.4,-s*.2,-s*1.35,-s*.06,-s*1.6):c.quadraticCurveTo(-s*.1,-s*1.5,-s*.5,-s*1.62);c.stroke();
  c.strokeStyle=CARD;c.lineWidth=s*.05;
  for(const e of[-.03,.11]){const x=e*s,y=-s*.96;if(down){const u=s*.035;line([x-u,y-u],[x+u,y+u]);line([x+u,y-u],[x-u,y+u])}else line([x,y-s*.045],[x,y+s*.045])}
  c.restore();
};
const back=()=>{
  /* 遠景の工場群 */
  const h=(G-top0);c.fillStyle='#f1eadc';
  c.beginPath();c.moveTo(0,G);
  [[0,.2],[.08,.2],[.08,.36],[.11,.36],[.11,.2],[.2,.28],[.2,.16],[.3,.26],[.3,.14],[.42,.14],[.42,.42],[.45,.42],[.45,.2],[.56,.3],[.56,.18],[.68,.28],[.68,.16],[1,.16]].forEach(([x,y])=>c.lineTo(x*W,G-y*h));
  c.lineTo(W,G);c.fill();
  /* 工場（断面） */
  const fw=W-FX,fh=Math.min(h*1.02,Math.max(fw*1.15,S*5.4)),t=G-fh*.72;
  c.fillStyle='#d9ceb8';c.beginPath();c.moveTo(FX,G);c.lineTo(FX,t);
  for(let i=0;i<3;i++){c.lineTo(FX+fw*(i+.06)/2.6,t-fh*.24);c.lineTo(FX+fw*(i+1)/2.6,t)}
  c.lineTo(W+9,G);c.fill();
  c.fillStyle='#c6b99f';c.fillRect(FX,t,fw,fh*.05);
  c.fillStyle=CARD;c.fillRect(FX,t+fh*.17,fw,G-t-fh*.17);
  c.fillStyle=INK;c.fillRect(FX,t,5,fh*.17);
  c.font=`700 ${Math.max(15,Math.min(24,fw*.08))}px ${FONT}`;c.textAlign='left';c.textBaseline='middle';c.fillText('現場',FX+18,t+fh*.115);
  /* 装置と、両方点いたランプ */
  const mw=fw*.4,mx=W-mw,mh=(G-t-fh*.17)*.74,my=G-mh;
  c.fillStyle='#3b3e42';c.fillRect(mx,my,mw+4,mh);c.fillStyle='#26282b';c.fillRect(mx,my,mw*.08,mh);
  c.fillStyle='#e6dfd0';c.fillRect(mx+mw*.2,my+mh*.42,mw*.58,mh*.4);c.strokeStyle='#8b877d';c.lineWidth=1.5;c.strokeRect(mx+mw*.28,my+mh*.5,mw*.42,mh*.24);
  const lr=Math.max(5,mw*.075);c.fillStyle=ORG;for(const q of[.33,.66]){c.beginPath();c.arc(mx+mw*q,my+mh*.2,lr,0,7);c.fill()}
};
/* 助けを待つ人 */
const human=()=>{
  const fw=W-FX,x=W-fw*.52,s=S*1.35;c.save();c.translate(x,G);c.strokeStyle=c.fillStyle='#6d6a62';c.lineCap='round';
  c.lineWidth=s*.12;line([-s*.07,0],[-s*.05,-s*.42]);line([s*.07,0],[s*.05,-s*.42]);
  c.lineWidth=s*.09;const wv=Math.sin(clock*5)*s*.05;line([-s*.08,-s*.68],[-s*.24,-s*.82],[-s*.2+wv,-s*1.05]);line([s*.08,-s*.68],[s*.17,-s*.48]);
  rr(-s*.13,-s*.74,s*.26,s*.38,s*.06);c.beginPath();c.arc(0,-s*.88,s*.12,0,7);c.fill();
  c.fillStyle='#fffdf8';c.strokeStyle='#6d6a62';c.lineWidth=2;c.beginPath();c.arc(0,-s*.92,s*.15,Math.PI,0);c.lineTo(-s*.2,-s*.92);c.closePath();c.fill();c.stroke();c.restore();
};
const draw=()=>{
  c.clearRect(0,0,W,H);back();
  c.strokeStyle='#8b877d';c.lineWidth=1.4;
  for(let i=0;i<N;i++){c.beginPath();for(let q=0;q<=50;q++){const t=q/50,p=at(i,t);q?c.lineTo(...p):c.moveTo(...p)}c.stroke();
    if(i<N-1){c.fillStyle=INK;c.beginPath();c.arc(...at(i,1),4,0,7);c.fill()}
  }
  human();
  run.filter(r=>r.s===2).forEach(puppet);
  c.fillStyle=INK;c.fillRect(0,G,W,H-G);
  run.filter(r=>r.s!==2).forEach(puppet);
  /* 叫び */
  c.font=`700 ${W<700?14:16}px ${FONT}`;c.textBaseline='middle';
  for(const b of shouts){const w=c.measureText(b.s).width+22,x=Math.max(8,Math.min(W-w-8,b.x-w/2)),y=Math.max(top0-6,b.y-18-Math.min(b.z*30,10));
    c.globalAlpha=Math.min(1,b.z*8,(1.9-b.z)*4);c.fillStyle='#b9410a';rr(x,y,w,30,3);c.fillStyle='#fff';c.textAlign='center';c.fillText(b.s,x+w/2,y+16);c.globalAlpha=1}
};
const size=()=>{
  const r=hero.getBoundingClientRect();if(!r.width)return;
  const d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  N=W<700?3:4;G=H-40;FX=W*(W<700?.66:.72);top0=Math.min(say.getBoundingClientRect().bottom-r.top+16,G-150);
  S=Math.max(30,Math.min(62,(G-top0)*.145+W*.006));
  run=[];shouts=[];seq=0;clock=next=0;for(let i=0;i<560;i++)step(.05);draw();
};
const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);draw();raf=requestAnimationFrame(loop)};
function play(){const go=seen&&!stopped&&!calm.matches&&!lite&&!document.hidden&&W;
  if(go&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}else if(!go&&raf){cancelAnimationFrame(raf);raf=0}}
const pb=$('#pause');pb.hidden=calm.matches||lite;
pb.onclick=()=>{stopped=!stopped;pb.textContent=stopped?'動かす':'動きを止める';play()};
calm.addEventListener('change',()=>{pb.hidden=calm.matches||lite;play()});
document.addEventListener('visibilitychange',play);
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;play()});io.observe(hero);
let pw=0,ph=0;const ro=new ResizeObserver(()=>{const w=hero.clientWidth,h=hero.clientHeight;if(w&&(w!==pw||Math.abs(h-ph)>90)){pw=w;ph=h;size();play()}});ro.observe(hero);
document.fonts?.ready.then(()=>{if(hero.clientWidth){size();play()}});
}
