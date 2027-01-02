/* どのページでも使う小さな仕組み */
/* 動きは、見えているときだけ。動きを減らす設定の人には止まった絵を出す */
const animOK=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData;
function runAnim(el,draw,still){if(!animOK()){still();addEventListener('resize',still);return}
  let raf=0,seen=false;const f=n=>{draw(n/1000);raf=requestAnimationFrame(f)},go=()=>{const on=seen&&!document.hidden;if(on&&!raf)raf=requestAnimationFrame(f);else if(!on&&raf){cancelAnimationFrame(raf);raf=0}};
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(el);document.addEventListener('visibilitychange',go)}
/* 自分のパソコンでファイルを開いて確かめるときも、リンクが動くようにする */
if(!/(^|\.)(evalist\.ai|github\.io)$/.test(location.hostname))addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(/^(\w+:|#)/.test(h))return;const m=h.match(/^([^#?]*\/)([#?].*)?$/);if(m){e.preventDefault();location.href=m[1]+'index.html'+(m[2]||'')}},true);
