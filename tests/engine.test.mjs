import test from 'node:test';
import assert from 'node:assert/strict';
import {ingredients,methods,orders,initial,validState,orderFor,evaluate,serve,nextShift} from '../engine.mjs';
test('all orders can be perfectly matched',()=>{for(const o of orders){let best=0;for(let i=0;i<ingredients.length;i++)for(let j=i+1;j<ingredients.length;j++)for(const m of methods)best=Math.max(best,evaluate(o,[ingredients[i].id,ingredients[j].id],m.id).score);assert.equal(best,3,o.name)}});
test('perfect order pays, includes tip and earns regular',()=>{const s=serve(initial(),['beef','chilli'],'grill');assert.equal(s.cash,75);assert.equal(s.regulars,1);assert.equal(s.served,1);assert.equal(s.lastResult.score,3)});
test('shift closes and rent deducted exactly once',()=>{let s=initial();s=serve(s,['beef','chilli'],'grill');s=serve(s,['noodles','lemon'],'simmer');s=serve(s,['shrimp','lemon'],'fry');assert.equal(s.closed,true);assert.equal(s.cash,60+s.revenue+s.tips-s.spent-16);assert.throws(()=>serve(s,['shrimp','lemon'],'fry'));let n=nextShift(s);assert.equal(n.shift,2);assert.equal(n.served,0);assert.equal(n.cash,s.cash);assert.equal(n.regulars,3);assert.ok(validState(n))});
test('vegetarian request cannot be matched with meat',()=>{assert.ok(!evaluate(orders[4],['beef','chilli'],'fry').matched.includes('veggie'))});
test('invalid selections rejected',()=>{assert.throws(()=>evaluate(orders[0],['beef','beef'],'grill'));assert.throws(()=>evaluate(orders[0],['beef','chilli'],'invalid'));assert.equal(orderFor(initial()).name,'Maya');assert.equal(validState({}),false)});
