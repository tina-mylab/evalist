/* L001 */
{
const $=s=>document.querySelector(s);
/* 作業者の流れ。[見出し, 説明, 種類]　stop＝行きづまり、key＝決め手 */
const STEPS=[
 ['ゲートを動かした。','開・閉とも、指示どおりに動く。ゲートの動作は正常。それでも信号は、四つともONのまま。'],
 ['センサーを見た。','四つのセンサーの表示ランプは、ゲートの位置に関係なく、すべて消えていた。'],
 ['正常なゲートと比べた。','基板に問題はない。途中のコネクタにも、緩みや抜けはない。'],
 ['センサーの故障を疑った。','交換には手間がかかり、別の装置との調整も必要。作業は、ここで止まった。','stop'],
 ['図面を確かめた。','待っている間に、ベテランが端末の図面を見ようと言った。センサーの線が、すべて＋と−で逆になっていた。','key'],
 ['つなぎ直した。','ランプも信号も、正常に戻った。上のゲートも直りました。もう一度、動かしてみてください。']];
/* ゲート。直すまでは、どちらもONのまま */
const g=$('#gate');let open=false,fixed=false,tm;
const lamps=(o,c)=>{for(const[id,on]of[['#lo',o],['#lc',c]]){$(id).classList.toggle('off',!on);$(id+' em').textContent=on?'ON':'OFF'}$('#s1').classList.toggle('on',fixed&&o);$('#s2').classList.toggle('on',fixed&&c)};
const move=o=>{clearTimeout(tm);if(fixed&&o!==open)lamps(false,false);open=o;g.classList.toggle('open',o);$('#gs').textContent=o?'開いています…':'閉じています…';
 tm=setTimeout(()=>{if(fixed){lamps(o,!o);$('#gs').textContent=o?'ゲートは開いた。I/O信号はOPENだけがON。正常です':'ゲートは閉じた。I/O信号はCLOSEだけがON。正常です'}else $('#gs').textContent=(o?'ゲートは開いた。':'ゲートは閉じた。')+'でも、I/O信号はどちらもONのまま'},950)};
$('#op').onclick=()=>move(true);$('#cl').onclick=()=>move(false);
let n=0;const add=()=>{const[h,t,k]=STEPS[n++];$('#steps').insertAdjacentHTML('beforeend',`<li data-n="${n}"${k?` class="${k}"`:''}><div><b>${h}</b><p>${t}</p></div></li>`);
 if(n===STEPS.length){fixed=true;lamps(open,!open);$('#gs').textContent='直りました。もう一度、動かしてみてください';$('#answer').hidden=false;$('#ctl2').hidden=true}};
add();$('#more').onclick=()=>{add();if(n===STEPS.length)$('#answer h3').focus({preventScroll:true})};$('#all').onclick=()=>{while(n<STEPS.length)add();$('#answer h3').focus({preventScroll:true})};
}
