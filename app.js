import {ingredients,methods,initial,validState,orderFor,evaluate,serve,nextShift} from './engine.mjs';
const $=id=>document.getElementById(id), key="from-scratch-kitchen-v1";
let state=initial(),selected=[],method=null,notice='',noticeClass='';
try{const saved=JSON.parse(localStorage.getItem(key));if(validState(saved))state=saved}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const money=n=>(n<0?'−':'')+'$'+Math.abs(n);
const title=t=>t.charAt(0).toUpperCase()+t.slice(1);
function button(label, cls, action){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=action;return b;}
function render(){
 $('shiftLabel').textContent='Shift '+state.shift+' · '+(state.closed?'Closed':'Service');
 $('cash').textContent=money(state.cash);$('regulars').textContent=state.regulars;$('served').textContent=state.served+'/3';
 $('board').hidden=state.closed;$('summary').hidden=!state.closed;
 if(state.closed){
  const profit=state.revenue+state.tips-state.spent-16;
  $('shiftResult').textContent='Sales '+money(state.revenue)+' · Tips '+money(state.tips)+' · Food costs '+money(state.spent)+' · Rent $16. Net '+money(profit)+'. You finished with '+money(state.cash)+'.';
  return;
 }
 const o=orderFor(state);
 $('guestNumber').textContent=(state.served+1)+' / 3';$('guestIcon').textContent=o.icon;$('guestName').textContent=o.name;$('guestQuote').textContent=o.quote;
 $('clues').replaceChildren(...o.traits.map(t=>{const el=document.createElement('span');el.className='clue-tag';el.textContent=title(t);return el;}));
 $('price').textContent=money(o.price);
 let cost=selected.reduce((a,id)=>a+ingredients.find(i=>i.id===id).cost,0);$('cost').textContent=money(cost);$('margin').textContent=money(o.price-cost);
 $('pickCount').textContent=selected.length+' / 2 selected';
 $('ingredients').replaceChildren(...ingredients.map(i=>{
  const b=button('', 'ingredient'+(selected.includes(i.id)?' selected':''),()=>{
   if(selected.includes(i.id))selected=selected.filter(id=>id!==i.id);
   else if(selected.length<2)selected.push(i.id);
   else {notice='Remove an ingredient before adding another.';noticeClass='bad';render();return;}
   notice='';noticeClass='';render();
  });
  b.setAttribute('aria-pressed',String(selected.includes(i.id)));b.setAttribute('aria-label',i.name+', '+money(i.cost)+', '+i.traits.join(', '));
  const icon=document.createElement('b');icon.textContent=i.icon;const name=document.createElement('span');name.textContent=i.name;const small=document.createElement('small');small.textContent=money(i.cost)+' · '+i.traits[0];b.append(icon,name,small);return b;
 }));
 $('methods').replaceChildren(...methods.map(m=>{const b=button(m.name,'method'+(m.id===method?' selected':''),()=>{method=m.id;notice='';noticeClass='';render();});b.setAttribute('aria-pressed',String(method===m.id));return b;}));
 const chosen=selected.map(id=>ingredients.find(i=>i.id===id)),plate=$('plate');plate.replaceChildren();
 const icons=document.createElement('span');icons.textContent=chosen.length?chosen.map(i=>i.icon).join(''):'✦';const caption=document.createElement('small');caption.textContent=chosen.length?chosen.map(i=>i.name).join(' + '):'Your plate is empty';plate.append(icons,caption);
 $('feedback').className='feedback '+noticeClass;$('feedback').textContent=notice||(selected.length===2&&method?'Ready for the guest!':'Select two ingredients and a cooking method.');
 $('serve').disabled=selected.length!==2||!method;
}
$('serve').onclick=()=>{
 try{
 const newState=serve(state,selected,method),r=newState.lastResult;
 notice=(r.score===3?'Perfect order! A new regular and ':r.score===2?'Nice work! ':r.score===1?'A partial match. ':'The guest wanted different flavors. ')+money(r.payment+r.tip)+' earned ('+r.score+'/3 clues matched).';
 noticeClass=r.score>=2?'good':'bad';
 state=newState;selected=[];method=null;save();render();
 if(state.closed) $('shiftResult').textContent=notice+' '+$('shiftResult').textContent;
 }catch(e){notice=e.message;noticeClass='bad';render();}
};
$('next').onclick=()=>{state=nextShift(state);selected=[];method=null;notice='New guests are waiting!';noticeClass='good';save();render();};
$('reset').onclick=()=>{if(!confirm('Reset your kitchen preview progress?'))return;state=initial();selected=[];method=null;notice='';noticeClass='';save();render();};
render();
// The real game must provide an explicit release manifest and an available entry point.
(async()=>{try{
 const res=await fetch('./game/release.json',{cache:'no-store'});if(!res.ok)return;const release=await res.json();
 if(release.ready!==true||release.kind!=='full-3d-game')return;
 const play=await fetch('./game/index.html',{method:'HEAD',cache:'no-store'});if(!play.ok||!play.headers.get('content-type')?.includes('text/html'))return;
 const launch=$('fullGame');launch.href='./game/index.html';launch.target='_self';launch.textContent='Play full game';launch.className='btn primary';
 $('releaseTitle').textContent='The kitchen is open.';$('releaseText').textContent='Launch the full 3D browser game.';
 document.querySelectorAll('[data-play]').forEach(a=>{a.href='./game/index.html';a.textContent='Play full game';});
}catch{}})();
