/* AIと共創：人の脳とチップのあいだを考えが行き来する */
{
const c=document.getElementById('collab'),x=c.getContext('2d'),W=2216,H=1090,OX=180,OY=200;
const img=new Image();img.src=new URL('../images/heads.webp',document.currentScript.src).href;
const ease=t=>t*t*(3-2*t),ss=(a,b,v)=>ease(Math.min(1,Math.max(0,(v-a)/(b-a))));
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
/* 人の側の出発点（脳の表面）→ ロボットの側の到着点（端子） */
const A=[[640,392],[700,408],[752,440],[792,492],[818,545],[822,598],[790,640]],B=[[1857,482],[1848,467],[1824,508],[1824,545],[1846,562],[1894,598],[1920,616]];
const S=A.map((a,i)=>({a,b:B[i],amp:(i-2.6)*40+(R()-.5)*26,ph:R()*6.3,tw:46+R()*40,f:1+R()*.5,
 tg:[.16+R()*.08,.27+R()*.08,.38+R()*.06].map(t=>({t,s:R()<.5?-1:1,l:34+R()*42,c:R()-.5})),t0:i*.83%1*4.6,d:4.4+R()*1.4,hit:0}));
const P=(s,t,T)=>{const X=s.a[0]+(s.b[0]-s.a[0])*t,env=Math.sin(Math.PI*t);
 let y=s.a[1]+(s.b[1]-s.a[1])*ease(t)+env*s.amp;
 const org=env*(Math.sin(t*6.3*s.f+s.ph+T*.35)*s.tw+Math.sin(t*15+s.ph*2-T*.5)*9);
 const k=ss(.5,.86,t),raw=y+org,g=58,q=raw/g,f=Math.floor(q),yq=g*(f+Math.min(1,Math.max(0,(q-f-.3)/.4)));
 return[X-OX,raw*(1-k)+yq*k-OY]};
const line=(s,T,a,b,n)=>{x.beginPath();for(let i=0;i<=n;i++){const p=P(s,a+(b-a)*i/n,T);i?x.lineTo(...p):x.moveTo(...p)}x.stroke()};
let sp=[];const burst=(p,T)=>{for(let i=0;i<15;i++){const a=i/15*6.283+Math.random()*.3,v=60+Math.random()*120;sp.push({x:p[0],y:p[1],a,v,T,l:.55+Math.random()*.5})}};
function draw(T,still){const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(c.clientWidth*dpr);if(c.width!==w){c.width=w;c.height=Math.round(w*H/W)}
 x.setTransform(c.width/W,0,0,c.width/W,0,0);x.clearRect(0,0,W,H);x.lineCap=x.lineJoin='round';
 const thin=c.clientWidth<600?1.7:1;
 for(const s of S){
  for(let i=0;i<60;i++){const t=i/60;x.strokeStyle=`rgba(38,40,43,${.6+.3*Math.abs(t-.5)})`;x.lineWidth=(4.2-1.9*ss(0,.5,t)+.5*ss(.6,1,t))*thin;line(s,T,t,t+1/60,3)}
  /* 人の側は神経のように枝分かれする */
  x.strokeStyle='rgba(38,40,43,.55)';x.lineWidth=2*thin;
  for(const g of s.tg){const p=P(s,g.t,T),e=[p[0]+g.l,p[1]+g.s*g.l*.8+Math.sin(T*.8+g.c*9)*4];x.beginPath();x.moveTo(...p);x.quadraticCurveTo(p[0]+g.l*.7,p[1]+g.c*12,...e);x.stroke();x.beginPath();x.moveTo(p[0]+g.l*.62,p[1]+g.s*g.l*.32);x.lineTo(p[0]+g.l*1.1,p[1]+g.s*g.l*.3);x.stroke()}
  /* ロボットの側は端子で終わる */
  const e=P(s,1,T);x.fillStyle='#faf7f0';x.strokeStyle='#26282b';x.lineWidth=2.4;x.beginPath();x.arc(...e,6,0,7);x.fill();x.stroke();
  /* 両側から考えが出て、途中で出会う */
  const u=(((T+s.t0)/s.d)%1+1)%1,m=.5+.1*Math.sin(s.ph*3),go=Math.min(1,u/.72);
  if(go<1){x.strokeStyle='#e8590c';for(const[from,to]of[[0,m],[1,m]]){const h=from+(to-from)*ease(go);for(let i=0;i<10;i++){const z=from<to?-1:1,t1=h+z*i*.011,t2=t1+z*.011;if(t2<0||t2>1)break;x.globalAlpha=1-i/10;x.lineWidth=(6-i*.4)*thin;line(s,T,t1,t2,2)}x.globalAlpha=1;const p=P(s,h,T);x.fillStyle='#e8590c';x.beginPath();x.arc(...p,6.5*thin,0,7);x.fill()}s.hit=0}
  else if(!s.hit){s.hit=1;burst(P(s,m,T),T)}
 }
 if(still)for(const i of[1,3,5])burst(P(S[i],.5,T),T-.3);
 x.strokeStyle='#e8590c';sp=sp.filter(q=>T-q.T<q.l);for(const q of sp){const k=(T-q.T)/q.l,r=q.v*(1-(1-k)**2),r0=r*.55+8;x.globalAlpha=1-k*k;x.lineWidth=3.4*thin;x.beginPath();x.moveTo(q.x+Math.cos(q.a)*r0,q.y+Math.sin(q.a)*r0);x.lineTo(q.x+Math.cos(q.a)*(r+14),q.y+Math.sin(q.a)*(r+14));x.stroke()}x.globalAlpha=1;
 x.drawImage(img,0,0,W,H)}
img.onload=()=>runAnim(c,draw,()=>draw(2,1));
}
