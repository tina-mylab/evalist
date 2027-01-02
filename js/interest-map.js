/* Something of Interest：虫めがねが、関係のあるものを探す */
{
const c=document.getElementById('map'),x=c.getContext('2d'),INK='#26282b',OR='#e8590c';let W,H,I=[],sm,sd=11;
const R=()=>(sd=(sd*16807)%2147483647)/2147483647,ease=t=>t*t*(3-2*t),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function build(){const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);sm=W<600;sd=11;I=[];
 const n=sm?34:78,gap=sm?50:68;let k=0;while(I.length<n&&k++<6000){const p={x:24+R()*(W-48),y:28+R()*(H-56)};if(I.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>gap*(.72+.28*q.z)))I.push({...p,z:.55+R()*.6,k:R()<.68?Math.floor(R()*6):6+Math.floor(R()*3),r:(R()-.5)*.22,ph:R()*6.3,on:0})}
 plan(0)}
/* 資料のかけら */
const S={0(){b(-13,-17,26,34);l([-7,-8,7,-8],[-7,-1,7,-1],[-7,6,2,6])},1(){x.beginPath();x.moveTo(-14,-14);x.lineTo(14,-14);x.lineTo(14,7);x.lineTo(7,14);x.lineTo(-14,14);x.closePath();x.fill();x.stroke();l([14,7,7,7],[7,7,7,14],[-8,-5,8,-5],[-8,2,3,2])},2(){b(-20,-14,40,28);l([-14,8,14,8],[-14,-9,-14,8]);x.beginPath();x.moveTo(-12,4);x.lineTo(-4,-3);x.lineTo(2,1);x.lineTo(12,-8);x.stroke()},3(){b(-16,-12,32,24);x.beginPath();x.arc(-5,-2,5,0,7);x.stroke();l([-16,12,2,-1],[2,-1,16,10])},4(){b(-15,-18,30,36);b(-9,-12,8,8);l([3,-10,9,-10],[3,-5,9,-5],[-9,3,9,3],[-9,9,4,9])},5(){b(-18,-10,36,20);l([-12,-3,12,-3],[-12,3,4,3]);x.beginPath();x.arc(-18,-10,2.5,0,7);x.stroke()},6(){for(let i=0;i<7;i++){x.beginPath();x.arc((i%3)*8-8,Math.floor(i/3)*8-8,1.6,0,7);x.stroke()}},7(){l([-9,0,-3,0],[3,0,9,0],[0,-9,0,-3],[0,3,0,9])},8(){l([-10,-3,10,-3],[-10,3,3,3])}};
const b=(...a)=>{x.beginPath();x.rect(...a);x.fill();x.stroke()},l=(...a)=>a.forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()});
/* 筋書き：一枚が気になる → 近くと比べる（ちがう／関係ある）→ つながりが見える → 忘れて次へ */
let st=[],t0=0,end=0,lens={x:0,y:0},from;
function plan(T){t0=T;from={...lens};if(!lens.x){lens={x:W*.15,y:H*.3};from={...lens}}
 const docs=I.filter(i=>i.k<6),s=docs[Math.floor(Math.random()*docs.length)],near=docs.filter(i=>i!==s).sort((p,q)=>Math.hypot(p.x-s.x,p.y-s.y)-Math.hypot(q.x-s.x,q.y-s.y));
 const pool=near.slice(0,sm?9:15),pick=[];while(pick.length<(sm?5:7)&&pool.length)pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 const no=new Set([pick[1],pick[sm?3:4]]);st=[];let cur=s,t=0;st.push({to:s,a:0,d:1.1,first:1});t=1.5;const good=[s];
 for(const p of pick){const src=good.reduce((m,g)=>Math.hypot(g.x-p.x,g.y-p.y)<Math.hypot(m.x-p.x,m.y-p.y)?g:m);st.push({src,to:p,a:t,d:.75,ok:!no.has(p)});t+=no.has(p)?1.25:1.05;if(!no.has(p))good.push(p)}
 if(good.length>3)st.push({src:good[good.length-1],to:good[0],a:t,d:.7,ok:1,extra:1});end=t+4.2}
const bend=(p,q)=>{const dx=q.x-p.x,dy=q.y-p.y;return[(p.x+q.x)/2-dy*.16,(p.y+q.y)/2+dx*.16]},at=(p,q,t)=>{const m=bend(p,q),u=1-t;return[u*u*p.x+2*u*t*m[0]+t*t*q.x,u*u*p.y+2*u*t*m[1]+t*t*q.y]};
function draw(T,still){let t=T-t0;if(t>end){plan(T);t=0}x.clearRect(0,0,W,H);x.lineCap=x.lineJoin='round';const out=1-cl((t-end+1.1)/1.1);
 let tgt=null,pr=from;const lit=new Map();
 for(const s of st){const k=cl((t-s.a)/s.d);if(t>=s.a){if(!s.extra)tgt={s,k};if(k>=1&&(s.first||s.ok))lit.set(s.to,cl((t-s.a-s.d)/.3)*out)}}
 if(tgt){const q=tgt.s.src||pr,e=ease(tgt.k),p=tgt.s.src?at(q,tgt.s.to,e):[q.x+(tgt.s.to.x-q.x)*e,q.y+(tgt.s.to.y-q.y)*e];lens={x:lens.x+(p[0]-lens.x)*(still?1:.2),y:lens.y+(p[1]-lens.y)*(still?1:.2)}}
 const LR=sm?34:46;
 /* つながり */
 for(const s of st){if(!s.src||t<s.a)continue;const k=ease(cl((t-s.a)/s.d)),after=t-s.a-s.d,bad=!s.ok;const al=bad?1-cl(after/.55):out;if(al<=0)continue;const n=26;x.globalAlpha=al*(bad?.6:1);x.strokeStyle=bad||after<0?INK:OR;x.lineWidth=bad||after<0?1.3:2.2;x.setLineDash(bad||after<0?[3,6]:[]);x.beginPath();for(let i=0;i<=n;i++){const p=at(s.src,s.to,i/n*k);i?x.lineTo(...p):x.moveTo(...p)}x.stroke();x.setLineDash([])}
 /* かけら */
 for(const i of I){const d=Math.hypot(i.x-lens.x,i.y-lens.y),n=cl(1-d/(LR*1.7)),o=lit.get(i)||0,z=i.z*(1+.34*ease(n)+.12*o)*(sm?.8:1);x.save();x.translate(i.x+Math.sin(T*.5+i.ph)*2.5,i.y+Math.cos(T*.4+i.ph)*2.5);x.rotate(i.r*(1-.8*Math.max(n,o)));x.scale(z,z);x.globalAlpha=cl(.2+.24*i.z+.6*n);x.fillStyle='#faf7f0';x.strokeStyle=INK;x.lineWidth=1.4/z;S[i.k]();if(o){x.globalAlpha=o;x.strokeStyle=OR;x.lineWidth=2/z;S[i.k]()}x.restore()}
 x.globalAlpha=1;
 /* 虫めがね */
 x.strokeStyle=INK;x.lineWidth=2.6;x.beginPath();x.arc(lens.x,lens.y,LR,0,7);x.stroke();x.lineWidth=7;x.beginPath();const q=LR*.75;x.moveTo(lens.x+q+3,lens.y+q+3);x.lineTo(lens.x+q+LR*.62,lens.y+q+LR*.62);x.stroke()}
build();runAnim(c,draw,()=>draw(t0+end-1.6,1));
let pw=W;addEventListener('resize',()=>{if(c.clientWidth!==pw){pw=c.clientWidth;lens={x:0,y:0};build();t0=performance.now()/1000;if(!animOK())draw(t0+end-1.6,1)}});
}
