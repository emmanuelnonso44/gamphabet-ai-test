export default `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>GAMPHABET AI test</title>
<style>
*{box-sizing:border-box}
body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#1d1b4b;color:#fff;padding:14px}
main{max-width:520px;margin:0 auto}
h1{font-size:22px;margin:4px 0}
.card{background:#fff;color:#1c1c28;border-radius:16px;padding:14px;margin:12px 0}
label{display:block;font-weight:600;margin:10px 0 4px}
input,textarea,select{width:100%;font:inherit;padding:10px;border:1px solid #bbb;border-radius:10px;background:#fff;color:#111}
button{width:100%;font:700 17px system-ui;padding:13px;border:0;border-radius:12px;background:#e6337a;color:#fff;margin-top:12px}
button:disabled{opacity:.5}
button.plain{background:#eee;color:#222}
small{color:#666;display:block;margin-top:4px}
.note{background:#fff4d6;border-radius:10px;padding:10px;margin-top:12px;font-size:14px}
.tick{display:flex;gap:10px;align-items:center}.tick input{width:22px;height:22px;flex:none}
#game{display:none;background:#fff;color:#1c1c28;border-radius:16px;padding:12px;margin-top:12px}
.row{display:flex;gap:8px;margin-top:8px}.row input{flex:1;min-width:0}.row select{width:140px;flex:none}
#board{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:10px 0}
#board div{position:relative;height:52px;border:2px solid;border-radius:8px;display:grid;place-items:center;font-weight:800;background:#fff}
#board div.up{background:#d9f7d6}#board div.down{background:#ffdcdc}#board div.star{background:#fff1b8}
#board small{position:absolute;top:0;left:2px;font-size:9px;margin:0}
#board em{position:absolute;top:0;right:1px;font-style:normal;font-size:10px}
#board u{position:absolute;bottom:1px;left:0;right:0;display:flex;justify-content:center;gap:1px;text-decoration:none}
#board u i{width:9px;height:9px;border-radius:50%;border:1px solid #000}
#who{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px}
#who>span{display:flex;align-items:center;gap:4px}
#who i{width:11px;height:11px;border-radius:50%;border:1px solid #000}
#out,#game{overflow-wrap:anywhere}
@media (max-width:360px){body{padding:6px}#game{padding:6px}#board small{font-size:8px;left:1px}#board em{font-size:8px;right:0}}
#panel{position:sticky;bottom:0;background:#fff;padding:8px 0;border-top:1px solid #ddd}
#say{font-weight:600;min-height:3em}
.fall{position:fixed;top:-40px;font-size:26px;pointer-events:none;animation:fall 3s linear forwards}
@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.fall{display:none}}
#msg{min-height:1.4em;margin:8px 0;font-weight:600}
#out{display:none;border-radius:16px;padding:14px;color:#1c1c28}
#out h2{margin:0 0 2px;font-size:21px}
.box{background:#fffffff0;border-radius:12px;padding:10px;margin-top:10px}
.box h3{margin:0 0 6px;font-size:15px}
ul{margin:0;padding-left:20px}
#track{display:flex;flex-wrap:wrap;gap:6px 14px}
#track b{display:flex;flex-wrap:wrap;gap:4px}
#track span{width:30px;height:34px;display:grid;place-items:center;border:2px solid;border-radius:7px;font-weight:800;background:#fff}
</style></head><body><main>
<h1>GAMPHABET AI</h1>
<div>Test page. Not your live app.</div>
<form class="card" id="f">
<label for="code">Access code</label><input id="code" type="password" autocomplete="off" required>
<label for="story">Your story</label>
<textarea id="story" rows="4" maxlength="300" required placeholder="Ada turns 30. She loves jollof, Afrobeats and hates Mondays."></textarea>
<small>Up to 300 letters. It is sent to an online AI, so leave out private or sensitive details.</small>
<label for="tone">Feel</label><select id="tone"><option>Fun</option><option>Warm</option><option>For kids</option><option>Formal</option><option>Pidgin</option><option>Action</option><option>Creative</option><option>Trending</option><option>Faith and Inspiration</option><option>Party</option></select>
<label for="model">AI model to compare</label><select id="model"><option value="gemma">Gemma 4 26B</option><option value="llama">Llama 4 Scout (uses more allowance)</option></select>
<div class="note">GAMPHABET AI is for adults aged 18 and over. Children may play only with a grown-up who types the story and checks the game first. Do not enter private details. AI can make mistakes.</div>
<label class="tick"><input type="checkbox" id="agree" required> <span>I am 18 or over and I agree</span></label>
<button id="go">Make my game plan</button>
</form>
<div class="card" id="saved" hidden>
<b id="savedName"></b>
<small>Saved on this phone. Continuing uses no AI. Tick the 18+ box first. On a shared phone, delete it when you finish.</small>
<button type="button" id="resume">Continue saved game</button>
<button type="button" id="forget" class="plain">Delete saved game</button>
</div>
<div id="msg" role="status"></div>
<section id="out"></section>
<section id="game"></section>
</main>
<script>
const $=id=>document.getElementById(id);
function el(tag,text,parent){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e}
function box(title){const b=el('div',null,$('out'));b.className='box';el('h3',title,b);return b}
function list(title,items){const u=el('ul',null,box(title));items.forEach(t=>el('li',t,u))}
function show(d){
  const p=d.plan,o=$('out');o.textContent='';o.style.display='block';
  o.style.background='linear-gradient(160deg,'+p.colors[0]+','+p.colors[1]+')';
  const head=box(p.title);el('div',p.mood,head);el('div','Background: '+p.background,head);el('div','Decorations: '+p.decorations.join(' '),head);
  const t=el('div',null,box('Track preview'));t.id='track';
  for(const word of d.story.toUpperCase().split(' ')){const w=el('b',null,t);for(const ch of word.normalize('NFC').match(/\\P{M}\\p{M}*/gu)||[]){if(/^[\\p{L}\\p{N}]/u.test(ch)){el('span',ch,w).style.borderColor=p.colors[2]}}}
  list('Ladders (go up)',p.ladders);list('Snakes (slide down)',p.snakes);list('Challenges',p.challenges);
  setup(d);
  el('div',p.finale,box('Winner message'));
  el('div',d.model+' | '+d.seconds+' s | '+(d.neurons==null?'usage not reported':'about '+d.neurons+' Neurons'),box('Test details'));
}
// ---------- Save the last game on this phone (never the access code) ----------
const KEY='gamphabet-ai-last';
function save(d,game){try{localStorage.setItem(KEY,JSON.stringify({v:1,d,game:game||null}))}catch(e){}}
function load(){
  try{
    const x=JSON.parse(localStorage.getItem(KEY)),p=x.d.plan;
    const ok=x.v===1&&typeof x.d.story==='string'&&[p.colors,p.decorations,p.ladders,p.snakes,p.challenges].every(Array.isArray);
    return ok?x:null;
  }catch(e){return null}
}
function goodGame(g){
  return !!g&&Array.isArray(g.players)&&g.players.length>0&&g.players.length<=4
    &&g.players.every(q=>q&&typeof q.name==='string'&&typeof q.c==='string')
    &&Number.isInteger(g.turn)&&g.turn>=0&&g.turn<g.players.length
    &&!!g.jump&&Object.values(g.jump).every(j=>j&&Number.isInteger(j.to)&&j.to>=0&&(j.kind==='up'||j.kind==='down'));
}
function offer(){const x=load();$('saved').hidden=!x;if(x)$('savedName').textContent=x.d.plan.title}
function forget(){seats=[];try{localStorage.removeItem(KEY)}catch(e){}live++;$('saved').hidden=true;$('out').style.display='none';$('game').style.display='none';$('story').value='';$('msg').textContent='Saved game deleted from this phone.'}
$('forget').onclick=forget;
$('resume').onclick=()=>{
  if(!$('agree').checked){$('msg').textContent='Tick "I am 18 or over and I agree" first.';return}
  const x=load();if(!x){offer();return}
  show(x.d);$('story').value=x.d.story;$('saved').hidden=true;$('msg').textContent='Your saved game is back.';
  const g=x.game;
  if(goodGame(g)){
    seats=Array.isArray(g.seats)?g.seats:[];play(x.d,g.players,g);
  }else{save(x.d)}
  $('game').scrollIntoView();
};
offer();

// ---------- Playable board (runs on the phone, uses no AI) ----------
const COLOURS=['#e6337a','#1769e0','#12913f','#f08c00'];
let live=0; // changes whenever a game is replaced, so old computer turns stop
let seats=[]; // names and types, kept when changing players
function button(text,parent,fn){const b=el('button',text,parent);b.type='button';b.onclick=fn;return b}
// A first tap only asks; a second tap within 4 seconds does it.
function sure(text,parent,fn,needed){
  let armed=0;
  const b=button(text,parent,()=>{
    if(armed||(needed&&!needed())){clearTimeout(armed);fn();return}
    b.textContent='Tap again to confirm';armed=setTimeout(()=>{armed=0;b.textContent=text},4000);
  });
  b.className='plain';return b;
}
function setup(d,keepSaved){
  if(!keepSaved)save(d); // changing players keeps the old game until Start
  const g=$('game');g.textContent='';g.style.display='block';live++;
  el('h2','Play: '+d.plan.title,g);el('div','Read the plan above first. Then choose players.',g);
  const rows=COLOURS.map((c,i)=>{
    const row=el('div',null,g);row.className='row';
    const name=el('input',null,row);name.placeholder='Player '+(i+1)+' name';name.maxLength=12;name.style.borderColor=c;
    const kind=el('select',null,row);kind.setAttribute('aria-label','Player '+(i+1)+' type');
    [['off','Not playing'],['person','Person'],['computer','Computer']].forEach(([v,t])=>{el('option',t,kind).value=v});
    kind.value=seats[i]?seats[i].kind:i===0?'person':i===1?'computer':'off';
    name.value=seats[i]?seats[i].name:'';
    return {name,kind,c,i};
  });
  const warn=el('div',null,g);
  button('Start game',g,()=>{
    seats=rows.map(r=>({kind:r.kind.value,name:r.name.value}));
    const players=rows.filter(r=>r.kind.value!=='off').map(r=>({c:r.c,cpu:r.kind.value==='computer',at:0,
      name:r.name.value.trim()||(r.kind.value==='computer'?'Computer '+(r.i+1):'Player '+(r.i+1))}));
    if(!players.some(x=>!x.cpu)){warn.textContent='Choose at least one person.';return}
    play(d,players);
  });
  sure('Delete saved game',g,forget);
}
function tiles(story){
  const letters=story.toUpperCase().normalize('NFC').match(/[\\p{L}\\p{N}]\\p{M}*/gu)||['G','O'];
  const out=[];while(out.length<30)out.push(...letters); // short stories repeat
  return out;
}
function jumps(n,plan){
  // The board is cut into six zones, one jump inside each, so jumps never chain.
  const map={},zone=Math.floor((n-2)/6),pick=k=>Math.floor(Math.random()*k);
  const kinds=['up','down','up','down','up','down'],names={up:[...plan.ladders],down:[...plan.snakes]};
  kinds.forEach((kind,z)=>{
    if(!names[kind].length)return;
    const low=1+z*zone+pick(2),high=low+2+pick(Math.max(1,Math.min(zone-3,8)));
    const from=kind==='up'?low:high;
    map[from]={to:kind==='up'?high:low,kind,name:names[kind].shift()};
  });
  return map;
}
function play(d,players,old){
  const mine=++live,g=$('game'),p=d.plan,word=tiles(d.story),n=word.length+1,jump=old?old.jump:jumps(n,p);
  g.style.display='block';
  if(old)players.forEach(q=>q.at=Math.max(0,Math.min(n-1,q.at|0)));
  const stars=new Set();for(let i=3,k=0;i<n-1;i+=5){if(!jump[i]&&!Object.values(jump).some(j=>j.to===i))stars.add(i)}
  g.textContent='';el('h2',p.title,g);el('div',p.decorations.join(' '),g);
  el('small','Green = ladder, red = snake, yellow = challenge. Reach END to win.',g);
  const board=el('div',null,g);board.id='board';
  const cells=[];
  for(let i=0;i<n;i++){
    const c=el('div',null,board);c.style.borderColor=p.colors[2];
    el('span',i===0?'GO':i===n-1?'END':word[i-1],c);el('small',i+1,c);
    if(jump[i]){c.className=jump[i].kind;el('em',(jump[i].kind==='up'?'▲':'▼')+(jump[i].to+1),c)}
    else if(stars.has(i)){c.className='star';el('em','★',c)}
    cells.push({c,t:el('u',null,c)});
  }
  const panel=el('div',null,g);panel.id='panel';
  const who=el('div',null,panel);who.id='who';
  players.forEach(q=>{const x=el('span',null,who);el('i',null,x).style.background=q.c;el('span',q.name,x)});
  const say=el('div',null,panel);say.id='say';say.setAttribute('role','status');
  let turn=old?old.turn:0,next=old?old.next|0:0,over=false;
  const keep=(who,task)=>save(d,{players,jump,seats,next,turn:who,task:task||null,over});
  const roll=button('Roll dice',panel,go),done=button('Done',panel,()=>{done.style.display='none';pass()});
  done.style.display='none';
  sure('Change players',g,()=>setup(d,true),()=>!over);
  sure('Delete saved game',g,forget);
  function draw(){cells.forEach(x=>x.t.textContent='');players.forEach(q=>{el('i',null,cells[q.at].t).style.background=q.c})}
  function ready(){
    if(mine!==live)return;
    const q=players[turn];roll.style.display=q.cpu?'none':'block';roll.textContent=q.name+': roll dice';
    if(q.cpu){say.textContent=q.name+' is rolling...';setTimeout(go,900)}
  }
  function pass(){turn=(turn+1)%players.length;keep(turn);ready()}
  function go(){
    if(mine!==live||over)return;
    const q=players[turn],die=1+Math.floor(Math.random()*6);roll.style.display='none';
    q.at=Math.min(n-1,q.at+die);let text=q.name+' rolled '+die+'.';
    const j=jump[q.at];
    if(j){q.at=j.to;text+=' '+(j.kind==='up'?'🪜 ':'🐍 ')+j.name+'! '+(j.kind==='up'?'Up':'Down')+' to '+(j.to+1)+'.'}
    draw();
    // after the message is written, so the panel has its final height
    const spot=cells[q.at].c;queueMicrotask(()=>{spot.style.scrollMarginBottom=(panel.offsetHeight+8)+'px';spot.scrollIntoView({block:'nearest'})});
    if(q.at===n-1){over=true;keep(turn);say.textContent=text+' 🏆 '+q.name+' wins! '+p.finale;confetti(p.decorations);
      roll.style.display='block';roll.textContent='Play again';roll.onclick=()=>play(d,players.map(x=>({...x,at:0})));return}
    if(stars.has(q.at)&&p.challenges.length){
      const task=p.challenges[next++%p.challenges.length];say.textContent=text+' ★ Challenge: '+task;
      // a person must still do the task; a computer's turn is already over
      if(q.cpu){keep((turn+1)%players.length)}else{keep(turn,task)}
      if(q.cpu){setTimeout(()=>{if(mine===live)pass()},2200)}else{done.style.display='block'}
      return;
    }
    say.textContent=text;keep((turn+1)%players.length);setTimeout(pass,700);
  }
  draw();
  const winner=players.find(q=>q.at===n-1);
  if(old&&old.over&&winner){
    over=true;say.textContent='🏆 '+winner.name+' wins! '+p.finale;
    roll.textContent='Play again';roll.onclick=()=>play(d,players.map(x=>({...x,at:0})));
  }else if(old&&old.task){
    say.textContent=players[turn].name+', your ★ Challenge: '+old.task;roll.style.display='none';done.style.display='block';
  }else{keep(turn);say.textContent=old?'Welcome back!':'Let us play!';ready()}panel.scrollIntoView({block:'nearest'});
}
function confetti(set){for(let i=0;i<24;i++){const s=el('span',set[i%set.length],document.body);s.className='fall';s.style.left=Math.random()*95+'vw';s.style.animationDelay=Math.random()+'s';setTimeout(()=>s.remove(),4500)}}

$('f').addEventListener('submit',async ev=>{
  ev.preventDefault();$('go').disabled=true;$('msg').textContent='Thinking about your story...';
  let got=false;
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),60000);
  try{
    const r=await fetch('/api/plan',{method:'POST',signal:stop.signal,headers:{'content-type':'application/json'},
      body:JSON.stringify({agree:$('agree').checked,code:$('code').value.trim(),story:$('story').value.trim(),tone:$('tone').value,model:$('model').value})});
    const d=await r.json().catch(()=>({}));
    got=true;
    if(!r.ok||!d.plan)throw new Error(d.error||'Something went wrong. Try again.');
    show(d);$('saved').hidden=true;$('msg').textContent='Done. Check it before you would play it. Press the button again for another version.';
  }catch(e){$('msg').textContent=e.name==='AbortError'?'The AI took too long. Try again.':!got?'No connection. Check your internet.':e.message}
  clearTimeout(timer);
  $('go').disabled=false;
});
</script></body></html>`;
