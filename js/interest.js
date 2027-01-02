/* 記事の一覧と、ハッシュタグの分類 */
{
const L=Object.assign({all:'すべて',read:'原文を読む',comment:'Evalistのコメント',none:'まだ記事がありません。'},window.INTEREST_LABELS||{}),root=document.querySelector('#list'),bar=document.querySelector('#tags'),img=new URL('../images/interest/',document.currentScript.src).href;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 大文字・小文字、全角・半角、先頭の # のちがいは同じ分類とみなす */
const key=s=>String(s).normalize('NFKC').replace(/^#/,'').trim().toLowerCase(),name=new Map();
INTEREST.forEach(a=>(a.tags||[]).forEach(t=>{if(!name.has(key(t)))name.set(key(t),String(t).replace(/^[#＃]/,'').trim())}));
const show=k=>{if(!name.has(k))k='';bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
  root.innerHTML=INTEREST.filter(a=>!k||(a.tags||[]).some(t=>key(t)===k)).map(a=>`<article class="item${a.image?' pic':''}"><div><h2>${esc(a.title)}</h2><p style="margin-top:6px">${esc(a.note)}</p><p class="ht">${(a.tags||[]).map(t=>'#'+esc(name.get(key(t)))).join('　')}</p><div class="ln">${a.comment?`<a class="tap" href="${esc(a.comment)}"><b>${L.comment}</b></a>`:''}${a.url?`<a class="tap" href="${esc(a.url)}" rel="noopener">${L.read}</a>`:''}</div></div>${a.image?`<figure><img src="${img+esc(a.image)}" alt="${esc(a.imageNote)}" loading="lazy">${a.imageNote?`<figcaption>${esc(a.imageNote)}</figcaption>`:''}</figure>`:''}</article>`).join('')||`<p>${L.none}</p>`};
bar.innerHTML=(name.size?[['',L.all],...name]:[]).map(([k,n])=>`<button type="button" data-k="${esc(k)}">${k?'#':''}${esc(n)}</button>`).join('');
const now=()=>{try{return key(decodeURIComponent(location.hash))}catch{return''}};
bar.onclick=e=>{const b=e.target.closest('button');if(b){history.replaceState(null,'',b.dataset.k?'#'+encodeURIComponent(b.dataset.k):location.pathname+location.search);show(b.dataset.k)}};
addEventListener('hashchange',()=>show(now()));show(now());
}
