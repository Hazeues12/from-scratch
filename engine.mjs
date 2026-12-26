export const ingredients = [
{id:'beef',name:'Beef',icon:'🥩',cost:3,traits:['hearty','meaty']},
{id:'shrimp',name:'Shrimp',icon:'🍤',cost:3,traits:['seafood']},
{id:'noodles',name:'Noodles',icon:'🍜',cost:2,traits:['noodle']},
{id:'greens',name:'Greens',icon:'🥬',cost:1,traits:['veggie']},
{id:'chilli',name:'Chilli',icon:'🌶️',cost:1,traits:['spicy','veggie']},
{id:'cheese',name:'Cheese',icon:'🧀',cost:2,traits:['rich']},
{id:'bread',name:'Bread',icon:'🍞',cost:1,traits:['bready']},
{id:'lemon',name:'Lemon',icon:'🍋',cost:1,traits:['tangy','veggie']}
];
export const methods = [
{id:'grill',name:'🔥 Grill',traits:['smoky']},
{id:'simmer',name:'🥣 Simmer',traits:['brothy']},
{id:'fry',name:'🍳 Fry',traits:['crispy']}
];
export const orders = [
{name:'Maya',icon:'M',quote:'“I want something that bites back, with a little char.”',traits:['meaty','spicy','smoky'],price:16},
{name:'Eli',icon:'E',quote:'“Cold day. A bowl I can slurp, with a little brightness.”',traits:['noodle','tangy','brothy'],price:15},
{name:'June',icon:'J',quote:'“Something from the coast, golden and crunchy.”',traits:['seafood','tangy','crispy'],price:18},
{name:'Sam',icon:'S',quote:'“A toasted bite with something decadent inside.”',traits:['bready','rich','smoky'],price:15},
{name:'Alex',icon:'A',quote:'“Just the garden today, but make it kick.”',traits:['veggie','spicy','crispy'],price:14},
{name:'Riley',icon:'R',quote:'“Give me seafood in a cozy bowl with long strands.”',traits:['seafood','noodle','brothy'],price:18},
{name:'Bea',icon:'B',quote:'“I am celebrating. Something rich with a crisp crust.”',traits:['rich','meaty','crispy'],price:17},
{name:'Lou',icon:'L',quote:'“Something bright and fresh off the grill, please.”',traits:['veggie','tangy','smoky'],price:14},
{name:'Charlie',icon:'C',quote:'“A hearty bowl with plenty of noodles.”',traits:['meaty','noodle','brothy'],price:17}
];
export const initial = () => ({version:1,shift:1,cash:60,regulars:0,served:0,revenue:0,spent:0,tips:0,closed:false,lastResult:null});
export function validState(s) {
 return s && s.version===1 && ['shift','cash','regulars','served','revenue','spent','tips'].every(k=>Number.isInteger(s[k])) && s.shift>=1&&s.regulars>=0&&s.served>=0&&s.served<=3&&typeof s.closed==='boolean'&&(s.closed=== (s.served===3));
}
export const orderFor = s => orders[((s.shift-1)*3+s.served)%orders.length];
export function evaluate(order, ids, methodId) {
 if(ids.length!==2 || new Set(ids).size!==2) throw new Error('Select two different ingredients');
 const food=ids.map(id=>ingredients.find(i=>i.id===id)), method=methods.find(m=>m.id===methodId);
 if(food.some(i=>!i)||!method) throw new Error('Choose ingredients and a cooking method');
 const traits=new Set([...food.flatMap(i=>i.traits),...method.traits]);
 // The veggie preference is only valid with no meat or seafood.
 if(traits.has('meaty')||traits.has('seafood')) traits.delete('veggie');
 const matched=order.traits.filter(t=>traits.has(t)),cost=food.reduce((a,i)=>a+i.cost,0),score=matched.length;
 const payment=Math.round(order.price*(.55+score*.15)),tip=score===3?3:score===2?1:0;
 return {score,matched,cost,payment,tip,regular:score===3};
}
export function serve(s, ids, methodId) {
 if(s.closed)throw new Error('Shift is closed');
 const r=evaluate(orderFor(s),ids,methodId),served=s.served+1, rent=served===3?16:0;
 return {...s,cash:s.cash+r.payment+r.tip-r.cost-rent,served,regulars:s.regulars+Number(r.regular),revenue:s.revenue+r.payment,spent:s.spent+r.cost,tips:s.tips+r.tip,closed:served===3,lastResult:r};
}
export function nextShift(s) {if(!s.closed)throw new Error('Finish your shift');return {...s,shift:s.shift+1,served:0,revenue:0,spent:0,tips:0,closed:false,lastResult:null}}
