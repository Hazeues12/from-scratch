// Hands, kitchen tools, and what people eat with. Small models only. world.js moves them.
(() => {
const { builder: B, lt, dk, mix } = MODELS, T = THREE, PI = Math.PI, STEEL = '#d5dbe0', WOOD = '#b8743d', INK = '#2a1a2a';
const add = (...o) => { const g = new T.Group(); g.add(...o); return g; }, done = (M, o) => { const m = M.done({ roughness: .5, ...o }); m.userData.live = true; return m; };

// ---------- your hands. The grip is at 0,0,0 and the arm comes from where you stand ----------
let skin = '#d99a6c', sleeve = '#dc3a24';
const dress = (look, uniform) => { skin = look?.skin || skin; sleeve = uniform || look?.top || sleeve; };
// side: 1 right, -1 left. flat: an open palm, for pushing and holding
function hand(side = 1, flat = false) {
  const M = B(), y = flat ? 0 : -.028; M.s(skin, .092, flat ? .04 : .056, .1, 0, 0, 0); for (let j = 0; j < 4; j++) M.s(skin, .023, flat ? .024 : .034, flat ? .07 : .046, (j - 1.5) * .043, y, flat ? -.13 : -.085);
  M.s(skin, .027, .03, .062, -side * .092, -.008, -.035, 0, side * .5).c(skin, .052, .3, side * .02, .055, .22, PI / 2 - .25, 0, 0).c(sleeve, .086, .9, side * .04, .21, .79, PI / 2 - .25).t(lt(sleeve, .3), .084, .014, 6.3, side * .03, .1, .36, -.25); return done(M, { roughness: .7 });
}
const mitt = side => { const M = B(); M.s('#dc3a24', .12, .07, .16, 0, 0, 0).s('#dc3a24', .045, .05, .09, -side * .12, 0, .02).c('#dc3a24', .1, .2, 0, .04, .2, PI / 2 - .2).c('#fff3dc', .106, .06, 0, .06, .3, PI / 2 - .2).c(sleeve, .086, .9, 0, .18, .77, PI / 2 - .2); return done(M, { roughness: .9 }); };

// ---------- tools for the pan. The working end is at 0,0,0 ----------
const TOOL = {
  spatula() { const M = B(); M.b(STEEL, .2, .012, .2, 0, .01, 0).b(STEEL, .03, .012, .16, 0, .05, .16, -.45); for (const x of [-.05, 0, .05]) M.b('#6a6470', .014, .014, .12, x, .011, 0); M.c(INK, .022, .34, 0, .17, .39, PI / 2 - .45); const h = hand(1); h.position.set(0, .26, .54); return add(done(M), h); },
  tongs() { const g = new T.Group(), arms = [-1, 1].map(s => { const M = B(); M.b(STEEL, .016, .05, .6, 0, 0, .3).s(STEEL, .02, .045, .05, 0, 0, 0); const o = done(M); o.position.set(s * .11, .02, 0); o.rotation.set(-.42, -s * .17, 0); g.add(o); return o; }), h = hand(1); h.position.set(0, .24, .52); g.add(h); g.userData.arms = arms; return g; },
  spoon() { const M = B(); M.s(WOOD, .062, .022, .085, 0, 0, 0).c(lt(WOOD, .1), .018, .62, 0, .29, .1, .32); return add(done(M)); },
  basket() { const M = B(); for (let k = 0; k < 3; k++) M.t(STEEL, .27 - k * .012, .009, 6.3, 0, .13 - k * .055, 0, PI / 2); for (let k = 0; k < 12; k++) { const a = k * PI / 6; M.c(STEEL, .007, .14, Math.cos(a) * .262, .07, Math.sin(a) * .262); } for (let k = -2; k < 3; k++) M.b(STEEL, .008, .008, .5 - Math.abs(k) * .06, k * .09, .005, 0).b(STEEL, .5 - Math.abs(k) * .06, .008, .008, 0, .005, k * .09); M.c(STEEL, .014, .3, 0, .19, .4, PI / 2 - .25).c(INK, .028, .22, 0, .25, .62, PI / 2 - .25); return add(done(M, { metalness: .4 })); },
  ladle() { const M = B(); M.h(STEEL, .1, .08, .1, 0, 0, 0, PI).c(STEEL, .014, .56, 0, .26, .1, .32); const o = done(M); o.material.side = T.DoubleSide; return add(o); },
  spider() { const M = B(); M.t(STEEL, .17, .012, 6.3, 0, 0, 0, PI / 2); for (let k = -3; k < 4; k++) M.b(STEEL, .32 - Math.abs(k) * .03, .008, .008, 0, -.02, k * .045).b(STEEL, .008, .008, .32 - Math.abs(k) * .03, k * .045, -.02, 0); M.c(WOOD, .018, .5, 0, .12, .38, PI / 2 - .3); return add(done(M)); },
  whisk() { const M = B(); for (let k = 0; k < 6; k++) M.t(STEEL, .065, .006, 6.3, 0, .05, 0, 0, k * PI / 6); M.c(STEEL, .018, .42, 0, .3, .05, .16); return add(done(M)); },
  press() { const M = B(); M.b('#38303c', .34, .035, .3, 0, 0, 0).t('#38303c', .09, .02, PI, 0, .02, 0); return add(done(M)); },
  brush() { const M = B(); M.c(WOOD, .018, .36, 0, .2, .14, .5).b(STEEL, .1, .05, .04, 0, .02, 0); for (let k = 0; k < 5; k++) M.b('#f2dfb0', .016, .07, .03, -.04 + k * .02, -.04, 0); return add(done(M)); },
  mill() { const M = B(); M.f('#6a3a22', .05, .065, .24, 0, .12, 0).s('#6a3a22', .055, .05, .055, 0, .28, 0).s(STEEL, .016, .016, .016, 0, .335, 0); return add(done(M)); },
  lid() { const M = B(); M.h('#e6c487', .37, .16, .37, 0, 0, 0).t('#b97c34', .37, .02, 6.3, 0, .01, 0, PI / 2).s('#b97c34', .045, .045, .045, 0, .19, 0); const m = done(M); m.material.transparent = true; m.material.opacity = .5; m.castShadow = false; return add(m); },
};
// something to finish the dish with, held over the bowl
function finisher(name, color) {
  const M = B(); if (name === 'Lemon') M.h('#ffe14a', .12, .1, .12, 0, 0, 0, PI).c('#fff6c0', .115, .012, 0, .005, 0); else if (name === 'Butter') M.b('#ffe9a0', .16, .1, .12, 0, 0, 0).b('#e8edf0', .05, .012, .3, 0, -.06, .1); else M.c(color, .07, .2, 0, 0, 0).c(dk(color, .3), .035, .1, 0, .14, 0).c('#fff3dc', .072, .08, 0, 0, 0).c(INK, .04, .04, 0, .2, 0);
  const g = add(done(M)), h = hand(1); h.position.set(.02, .06, .1); g.add(h); return g;
}

// ---------- at the table: what goes to the mouth. The hand is at the top and the food at the bottom ----------
const BUN = '#dd9a4a', bits = {
  burger: M => M.h(BUN, .15, .1, .15, 0, .03, 0).c('#58a942', .155, .02, 0, .02, 0).c('#6b3a22', .145, .045, 0, -.015, 0).c(BUN, .145, .05, 0, -.06, 0),
  sandwich: M => M.b('#e0a860', .28, .05, .17, 0, .05, 0).b('#58a942', .29, .02, .18, 0, .015, 0).b('#e08a7a', .27, .03, .16, 0, -.01, 0).b('#e0a860', .28, .05, .17, 0, -.05, 0),
  'hot dog': M => M.s(BUN, .19, .06, .08, 0, -.02, 0).s('#b8482a', .2, .035, .035, 0, .03, 0).b('#ffc52e', .26, .012, .014, 0, .066, 0),
  burrito: M => M.s('#eed9a8', .2, .075, .075, 0, 0, 0).c('#cfd6da', .08, .17, .09, 0, 0, 0, 0, PI / 2),
  toast: M => M.b('#d9964f', .2, .035, .2, 0, 0, 0), pizza: M => M.b('#f0b34a', .15, .022, .2, 0, 0, 0).b('#c9803a', .19, .05, .045, 0, .005, .11).c('#c8402a', .03, .02, -.03, .015, -.02).c('#c8402a', .03, .02, .04, .015, .05),
  tacos: M => { M.h('#f0c462', .15, .12, .03, 0, -.03, .035, PI).h('#f0c462', .15, .12, .03, 0, -.03, -.035, PI); for (let k = 0; k < 6; k++) M.s(['#58a942', '#7a3f22', '#e2452e'][k % 3], .03, .025, .03, -.1 + k * .04, -.02, 0); },
  wings: M => M.s('#b8562a', .085, .055, .055, -.03, 0, 0).c('#f4ead8', .014, .1, .09, 0, 0, 0, 0, PI / 2), skewers: M => { M.c('#d9b070', .008, .4, 0, 0, 0, 0, 0, PI / 2); for (let k = 0; k < 4; k++) M.b(['#8a4a2a', '#58a942', '#8a4a2a', '#e2452e'][k], .055, .06, .06, -.12 + k * .065, 0, 0); },
  fries: M => { for (let k = 0; k < 3; k++) M.b('#f5c64a', .02, .02, .14, (k - 1) * .025, 0, -.02, 0, (k - 1) * .2); }, rolls: M => M.c('#dba050', .04, .19, 0, 0, 0, 0, 0, PI / 2), balls: M => M.s('#a8622e', .055, .055, .055, 0, 0, 0),
}, SAME = { tostada: 'tacos', flatbread: 'toast', 'hand pies': 'burrito', fritters: 'balls' }, WHOLE = new Set(['burger', 'sandwich', 'hot dog', 'burrito', 'toast', 'hand pies', 'flatbread']);
const morsel = style => { const M = B(); (bits[style] || bits[SAME[style]] || bits.balls)(M); return done(M); };
function cutlery(tool, color = '#d98a4a') {
  const M = B(), F = B(); if (tool === 'spoon') { M.c(STEEL, .009, .2, 0, .02, 0).s(STEEL, .036, .05, .014, 0, -.11, 0); F.s(color, .03, .036, .022, 0, -.11, .014); } else if (tool === 'sticks') { for (const s of [-1, 1]) M.c('#8a3a24', .007, .34, s * .014, -.03, 0, 0, 0, s * .05); for (let k = 0; k < 5; k++) F.c(color, .008, .13, (k - 2) * .013, -.24, (k % 2) * .014 - .007); F.s(color, .034, .022, .025, 0, -.185, 0); }
  else { M.c(STEEL, .009, .2, 0, .02, 0).b(STEEL, .044, .03, .008, 0, -.085, 0); for (let k = -1; k < 2; k++) M.b(STEEL, .008, .06, .008, k * .017, -.125, 0); F.s(color, .034, .03, .03, 0, -.14, 0); }
  const f = done(F), g = add(done(M, { metalness: .3, roughness: .3 }), f); g.userData.food = f; return g;
}
const cup = (color = '#e2452e') => { const M = B(); M.f(lt(color, .15), .062, .05, .15, 0, 0, 0).c('#ffffff', .064, .012, 0, .075, 0).c(color, .054, .005, 0, .083, 0); return done(M, { roughness: .25 }); };
const bag = color => { const M = B(); M.b('#c99a62', .3, .34, .18, 0, -.2, 0).b(dk('#c99a62', .12), .3, .05, .185, 0, -.05, 0).b(color, .16, .12, .19, 0, -.22, 0).t('#8a6038', .07, .01, PI, 0, -.03, 0); return done(M, { roughness: .9 }); };
const umbrella = color => { const M = B(); for (let k = 0; k < 8; k++) M.s(k % 2 ? color : lt(color, .18), .3, .035, .17, Math.cos(k * PI / 4) * .3, 2.22, Math.sin(k * PI / 4) * .3, 0, -k * PI / 4, -.38); M.s(color, .2, .06, .2, 0, 2.3, 0).c(INK, .014, 1.1, .1, 1.76, .1); return done(M); };
globalThis.TOOLS = { dress, hand, mitt, TOOL, finisher, morsel, WHOLE, cutlery, cup, bag, umbrella };
})();
