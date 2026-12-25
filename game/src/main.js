// ROOTGRAFT entry: drive the seed-cart, graft root bridges, race the Pruner.
// WASD/arrows drive · 1/2/3 choose priced fork · G graft · M map · E grade
const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let mode = params.get('shot') || 'cover';
let progress = 0.42, speed = 0, chosen = null, grafted = false;
const keys = {};
addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === '1' || e.key === '2' || e.key === '3') {
    chosen = FORKS[Number(e.key) - 1];
    if (chosen.n === 1) { STATE.seed -= 18; grafted = true; STATE.grafts++; mode = 'graft'; }
    if (chosen.n === 2) STATE.cratesLost += 6;
    if (chosen.n === 3) STATE.treesFree = Math.max(0, STATE.treesFree - 1);
  }
  if (e.key.toLowerCase() === 'g' && !grafted) { grafted = true; STATE.grafts++; STATE.seed -= 18; mode = 'graft'; }
  if (e.key.toLowerCase() === 'm') mode = mode === 'map' ? 'cover' : 'map';
  if (e.key.toLowerCase() === 'e') mode = mode === 'grade' ? 'cover' : 'grade';
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
function frame() {
  if (keys.w || keys.arrowup) speed = Math.min(1, speed + .02);
  if (keys.s || keys.arrowdown) speed = Math.max(0, speed - .03);
  progress = Math.min(1, progress + speed * .0006);
  STATE.rivalGapKm = Math.max(0, +(0.4 - progress * .1).toFixed(1));
  drawValley(c, mode);
  drawHud(c, mode);
  if (chosen && mode === 'cover') {
    c.fillStyle = 'rgba(12,46,34,.9)'; c.fillRect(430, 660, 420, 52);
    c.fillStyle = '#fff7dd'; c.font = '900 30px system-ui'; c.textAlign = 'center';
    c.fillText(`${chosen.label}: ${chosen.minutes} min · ${chosen.loss}`, 640, 696); c.textAlign = 'left';
  }
  requestAnimationFrame(frame);
}
frame();
