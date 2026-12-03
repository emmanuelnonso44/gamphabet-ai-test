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
small{color:#666;display:block;margin-top:4px}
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
<label for="tone">Feel</label><select id="tone"><option>Fun</option><option>Warm</option><option>For kids</option><option>Formal</option><option>Pidgin</option></select>
<label for="model">AI model to compare</label><select id="model"><option value="gemma">Gemma 4 26B</option><option value="qwen">Qwen3 30B</option></select>
<button id="go">Make my game plan</button>
</form>
<div id="msg" role="status"></div>
<section id="out"></section>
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
  el('div',p.finale,box('Winner message'));
  el('div',d.model+' | '+d.seconds+' s | '+(d.neurons==null?'usage not reported':'about '+d.neurons+' Neurons'),box('Test details'));
}
$('f').addEventListener('submit',async ev=>{
  ev.preventDefault();$('go').disabled=true;$('msg').textContent='Thinking about your story...';$('out').style.display='none';
  let got=false;
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),60000);
  try{
    const r=await fetch('/api/plan',{method:'POST',signal:stop.signal,headers:{'content-type':'application/json'},
      body:JSON.stringify({code:$('code').value.trim(),story:$('story').value.trim(),tone:$('tone').value,model:$('model').value})});
    const d=await r.json().catch(()=>({}));
    got=true;
    if(!r.ok||!d.plan)throw new Error(d.error||'Something went wrong. Try again.');
    show(d);$('msg').textContent='Done. Check it before you would play it. Press the button again for another version.';
  }catch(e){$('msg').textContent=e.name==='AbortError'?'The AI took too long. Try again.':!got?'No connection. Check your internet.':e.message}
  clearTimeout(timer);
  $('go').disabled=false;
});
</script></body></html>`;
