// Where the Play buttons go. The game sits next to this page in game/ unless PLAY_URL says otherwise.
const PLAY = window.PLAY_URL || 'game/';
document.querySelectorAll('[data-play]').forEach(a => { a.href = PLAY; if (window.PLAY_URL) { a.target = '_blank'; a.rel = 'noopener'; } });

// Names and stories are the game's own (web/facts.js, web/book.js).
const DISHES = [
  ["poutine","Poutine","From rural Quebec in the 1950s. Several snack bars claim it. The cheese curds should squeak when you bite them."],
  ["tacos","Street tacos","Silver miners may have named the first tacos: a taco was also a paper plug of gunpowder. They reached the United States with Mexican families in the early 1900s."],
  ["nigiri","Nigiri sushi","Hanaya Yohei made it a fast street snack in Tokyo in the 1820s. Raw salmon came much later: Norway talked Japan into it in the 1980s."],
  ["pizza","Margherita pizza","The story says Raffaele Esposito made it for Queen Margherita in Naples in 1889. Historians doubt the royal letter, but not the pizza."],
  ["bibimbap","Bibimbap","Bibim is mix, bap is rice. Jeonju’s is the famous one, and you are supposed to stir it until it is ugly."],
  ["lobster","Lobster roll","Maine likes it cold with mayonnaise, Connecticut hot with butter. In colonial times lobster was so common it was fed to prisoners and servants."],
  ["shakshuka","Shakshuka","Tunisian Jews brought it to Israel in the 1950s. North Africa has been eating it far longer."],
  ["ramen","Miso ramen","Ramen came from China. The miso version is from Sapporo, where a customer in the 1950s asked for noodles in his miso soup."],
  ["tiramisu","Tiramisu","Means pick me up. It is younger than you would think: Treviso, around 1970, though a neighboring region disputes it."],
  ["wings","Buffalo wings","Teressa Bellissimo is usually credited, at the Anchor Bar in Buffalo in 1964. Nothing to do with buffalo."],
  ["baklava","Baklava","Palace cooks in Istanbul baked it by the tray for the sultan’s soldiers every Ramadan. Gaziantep makes the most famous one now."],
  ["cobb","Cobb salad","From the Brown Derby in Hollywood in the 1930s. The story goes that owner Bob Cobb raided his own icebox late one night."],
];
const tray = document.getElementById('tray'), big = document.getElementById('big');
const show = k => {
  const [id, name, fact] = DISHES[k];
  big.src = `art/dish-${id}.webp`; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop');
  document.getElementById('dname').textContent = name; document.getElementById('dfact').textContent = fact;
  [...tray.children].forEach((b, j) => b.setAttribute('aria-pressed', j === k));
};
DISHES.forEach(([id, name], k) => {
  const b = document.createElement('button'), i = new Image(400, 400); i.src = `art/dish-${id}.webp`; i.alt = '';
  b.type = 'button'; b.append(i, name); b.setAttribute('aria-pressed', !k); b.onclick = () => show(k); tray.append(b);
});
