/* となりの先輩：四つの場面。構想を見せるための台本で、AIは動いていない */
{
const $=s=>document.querySelector(s);
const S=[
 {k:'始める前',h:'手を動かす前に、三十秒。',n:'装置と作業を見分け、その人の言葉で、今日の手順と、前回つまずいた所を伝える。',
  talk:[['ai',{ja:'ゲートバルブのI/Oチェックですね。開けて、閉めて、信号が一つずつ変わるのを見ます。前回は、端子の番号で手が止まりました。先に、配線図を開いておきましょう。',en:'This is the gate valve I/O check. Open it, close it, and watch the signals change one at a time. Last time you got stuck on the terminal numbers, so open the wiring diagram first.',vi:'Đây là bước kiểm tra I/O của van cổng. Hãy mở, rồi đóng, và xem từng tín hiệu thay đổi. Lần trước bạn bị vướng ở số đầu nối, nên hãy mở sơ đồ đấu dây trước.'}]]},
 {k:'作業中',h:'間違える前に、一度だけ聞く。',n:'手順書や過去の経験と違うものが見えたら、手を動かす前に声をかける。見えたものと根拠を分けて言う。',lamps:1,
  talk:[['ai','待ってください。OPENとCLOSEが、同時にONになっています。ふつうは、片方だけです。'],['ai','線には触らずに、センサーの＋と−がどの端子に入っているか、配線図と見比べてください。'],['me','……図面と、逆です。'],['ai','分かりました。自分では直さず、電気担当を呼びます。ほかのセンサーも、まだ確かめていません。']],
  ev:['見えているもの：表示は二つともON、センサーのランプは消灯','根拠：配線図のセンサー端子の欄','原因：まだ決まっていない']},
 {k:'終わったあと',h:'ひとことが、記録になる。',n:'つぶやいた言葉に写真をつけて、整理しておく。書くために手を止めなくてよい。',
  talk:[['me','ここ、固かった。']],memo:[['何の作業？','ゲートバルブ　カバーの取り外し'],['メモ','右下のねじが固い。'],['疑問・気付き','次回、工具を確認する？（本人の確認待ち）']]},
 {k:'一週間後',h:'直すのは、人ではないかもしれない。',n:'同じ所で何人も止まっていたら、指導者に知らせる。誰が止まったかは出さない。',
  talk:[['ai','今週、三人が同じ手順で止まりました。見直すのは、人ではなく手順書かもしれません。']]}];
const tab=$('#tab'),out=$('#scene4');let i=0,lang='ja';
tab.innerHTML=S.map((s,k)=>`<button type="button" data-k="${k}"><small>${k+1}</small>${s.k}</button>`).join('');
const draw=()=>{const s=S[i];tab.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 const multi=typeof s.talk[0][1]==='object';
 out.innerHTML=`<h2>${s.h}</h2><p>${s.n}</p>${s.lamps?'<div class="mini" role="img" aria-label="OPENとCLOSEがどちらもON"><span><i></i>OPEN</span><span><i></i>CLOSE</span></div>':''}${multi?`<div class="lg" role="group" aria-label="話す言葉">${[['ja','日本語'],['en','English'],['vi','Tiếng Việt']].map(([a,b])=>`<button type="button" data-l="${a}" lang="${a}" aria-pressed="${a===lang}">${b}</button>`).join('')}</div>`:''}<div class="talk">${s.talk.map(([w,t])=>`<p class="${w}"${multi?` lang="${lang}"`:''}><small lang="ja">${w==='ai'?'となりの先輩':'作業者'}</small>${multi?t[lang]:t}</p>`).join('')}</div>${s.ev?`<ul class="ev">${s.ev.map(e=>`<li>${e}</li>`).join('')}</ul>`:''}${s.memo?`<dl class="memo"><div class="ph" aria-hidden="true"><svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#e6dfd0"/><circle cx="84" cy="54" r="12" fill="none" stroke="#26282b" stroke-width="3"/><path d="M77 47l14 14M91 47L77 61" stroke="#26282b" stroke-width="3"/></svg></div><div>${s.memo.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</div></dl>`:''}`;
 $('#nx').textContent=i<S.length-1?'次の場面 →':'最初から見る'};
tab.onclick=e=>{const b=e.target.closest('button');if(b){i=+b.dataset.k;draw()}};
out.onclick=e=>{const b=e.target.closest('[data-l]');if(b){lang=b.dataset.l;draw();out.querySelector(`[data-l="${lang}"]`).focus()}};
$('#nx').onclick=()=>{i=(i+1)%S.length;draw()};draw();
}
