// ROOTGRAFT valley renderer: perspective canopy valley, river, root-roads,
// Mother Trees on the horizon, hero seed-cart and the Pruner rival cart.
const W = 1280, H = 800;
function poly(c, pts, fill) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = fill; c.fill(); }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function crown(c, x, y, s, kind, claimed) {
  const g = claimed ? '#5f7a63' : '#1e6b3c', g2 = claimed ? '#7d9a7e' : '#2f9455', g3 = claimed ? '#a3b89b' : '#57b96e';
  if (kind === 'split') { ell(c, x - s * .45, y, s * .55, s * .42, g); ell(c, x + s * .45, y - s * .1, s * .55, s * .46, g2); ell(c, x, y - s * .35, s * .4, s * .3, g3); }
  else if (kind === 'bell') { poly(c, [[x - s * .7, y + s * .25], [x, y - s * .85], [x + s * .7, y + s * .25]], g); ell(c, x, y + s * .1, s * .62, s * .3, g2); }
  else if (kind === 'comb') { for (let i = -2; i <= 2; i++) ell(c, x + i * s * .34, y - Math.abs(i) * -s * .12, s * .3, s * .48, i % 2 ? g2 : g); }
  else if (kind === 'lantern') { ell(c, x, y, s * .5, s * .72, g); ell(c, x, y - s * .2, s * .34, s * .5, g3); }
  else { ell(c, x, y, s * .85, s * .55, g); ell(c, x - s * .3, y - s * .25, s * .5, s * .38, g2); ell(c, x + s * .35, y - s * .2, s * .45, s * .34, g3); }
  ell(c, x, y + s * .28, s * .72, s * .3, 'rgba(8,50,24,.28)');
  for (let i = 0; i < 22; i++) circ(c, x + (rnd() - .5) * s * 1.35, y + (rnd() - .5) * s * .75, s * .05 + rnd() * s * .07, rnd() > .45 ? g2 : g3);
  for (let i = 0; i < 10; i++) circ(c, x - s * .3 + rnd() * s * .6, y - s * .35 + rnd() * s * .3, s * .035, '#cdeea0');
}
function motherTree(c, t, horizonY, scale) {
  const x = t.x * W, topY = horizonY - 128 * scale, trunkW = 30 * scale;
  poly(c, [[x - trunkW, horizonY + 34 * scale], [x - trunkW * .3, topY + 30 * scale], [x + trunkW * .3, topY + 30 * scale], [x + trunkW, horizonY + 34 * scale]], t.claimed ? '#6d6257' : '#5d3d24');
  c.strokeStyle = 'rgba(40,22,10,.5)'; c.lineWidth = 3 * scale;
  for (const o of [-.5, -.18, .18, .5]) { c.beginPath(); c.moveTo(x + o * trunkW, horizonY + 30 * scale); c.quadraticCurveTo(x + o * trunkW * .6, (topY + horizonY) / 2, x + o * trunkW * .35, topY + 44 * scale); c.stroke(); }
  // root buttresses
  for (const d of [-1, 1]) poly(c, [[x, horizonY - 10 * scale], [x + d * 70 * scale, horizonY + 34 * scale], [x + d * 18 * scale, horizonY + 34 * scale]], t.claimed ? '#7a6e60' : '#6e4a2c');
  c.strokeStyle = t.claimed ? '#6d6257' : '#5d3d24'; c.lineWidth = 11 * scale; c.lineCap='round'; for (const d of [-1,0,1]) { c.beginPath(); c.moveTo(x, topY + 52*scale); c.lineTo(x + d*58*scale, topY - 6*scale); c.stroke(); } crown(c, x, topY, 102 * scale, t.crown, t.claimed);
  if (t.name === 'Mother Ash') { // gate arch in roots at vanishing point
    c.beginPath(); c.arc(x, horizonY + 26 * scale, 34 * scale, Math.PI, 0); c.lineWidth = 13 * scale; c.strokeStyle = '#4a2f1a'; c.stroke();
    ell(c, x, horizonY + 24 * scale, 26 * scale, 30 * scale, '#ffe9a8');
  }
}
function smallTree(c, x, y, s, tone) {
  poly(c, [[x - 4 * s, y], [x - 1.5 * s, y - 34 * s], [x + 1.5 * s, y - 34 * s], [x + 4 * s, y]], '#5d3d24');
  ell(c, x, y - 52 * s, 30 * s, 24 * s, tone); ell(c, x - 16 * s, y - 40 * s, 20 * s, 16 * s, tone);
  ell(c, x + 17 * s, y - 42 * s, 19 * s, 15 * s, tone); ell(c, x, y - 66 * s, 18 * s, 14 * s, '#57b96e');
}
function wheel(c, x, y, r) {
  circ(c, x, y, r, '#3a2716'); circ(c, x, y, r * .82, '#8a5a33'); circ(c, x, y, r * .2, '#3a2716');
  c.strokeStyle = '#5d3d24'; c.lineWidth = r * .09;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); c.stroke(); }
}
function cart(c, x, y, s, opt) {
  // contact shadow + dust
  ell(c, x, y + 6 * s, 120 * s, 16 * s, 'rgba(20,40,20,.35)');
  for (let i = 0; i < 9; i++) ell(c, x - (90 + rnd() * 90) * s, y - rnd() * 26 * s, (14 + rnd() * 22) * s, (7 + rnd() * 9) * s, 'rgba(240,225,190,.55)');
  c.save(); c.translate(x, y); c.rotate(opt.lean || 0); c.scale(s, s);
  wheel(c, -62, -34, 40); wheel(c, 58, -30, 34);
  poly(c, [[-95, -78], [88, -84], [72, -38], [-78, -34]], '#7a4e28'); // bed
  poly(c, [[-95, -78], [88, -84], [84, -70], [-90, -64]], '#96652f');
  for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#a97a3f' : '#8a5f30'; c.fillRect(-82 + i * 34, -66, 28, 26); }
  // crates + seed sacks
  c.fillStyle = '#c98f45'; c.fillRect(-78, -112, 46, 36); c.strokeStyle = '#7a4e28'; c.lineWidth = 3; c.strokeRect(-78, -112, 46, 36);
  c.beginPath(); c.moveTo(-78, -112); c.lineTo(-32, -76); c.moveTo(-32, -112); c.lineTo(-78, -76); c.stroke();
  ell(c, -8, -92, 30, 20, '#d9b96a'); ell(c, 30, -90, 26, 18, '#c9a854');
  circ(c, -55, -122, 13, '#57b96e'); circ(c, -38, -118, 10, '#2f9455'); // seedlings
  // canopy cloth on poles
  c.strokeStyle = '#4a2f1a'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-84, -76); c.lineTo(-80, -150); c.moveTo(76, -80); c.lineTo(72, -150); c.stroke();
  poly(c, [[-98, -146], [-30, -172], [40, -172], [94, -146], [72, -132], [0, -150], [-80, -132]], opt.cloth);
  poly(c, [[-98, -146], [-30, -172], [0, -172], [0, -150], [-80, -132]], 'rgba(255,255,255,.25)');
  c.strokeStyle = 'rgba(120,60,10,.55)'; c.lineWidth = 4;
  for (const o of [-56, -18, 20, 56]) { c.beginPath(); c.moveTo(o, -168 + Math.abs(o) * .18); c.lineTo(o - 4, -140 + Math.abs(o) * .12); c.stroke(); }
  // driver standing at tiller, scarf streaming
  const dx = 38;
  poly(c, [[dx - 8, -84], [dx - 5, -116], [dx + 3, -116], [dx + 4, -84]], opt.coat); poly(c, [[dx + 5, -84], [dx + 6, -116], [dx + 14, -116], [dx + 16, -84]], opt.coat);
  poly(c, [[dx - 12, -114], [dx + 15, -114], [dx + 11, -146], [dx - 9, -146]], opt.coat); // torso
  circ(c, dx + 1, -158, 12, '#e8b58a'); // head
  circ(c, dx + 5, -160, 2, '#21301f'); c.strokeStyle = '#8a5a33'; c.lineWidth = 2;
  c.beginPath(); c.arc(dx + 4, -153, 4, .2, 2.4); c.stroke();
  ell(c, dx - 6, -162, 6, 9, '#4a2f1a'); // hair
  poly(c, [[dx - 16, -166], [dx + 18, -166], [dx + 7, -179], [dx - 6, -179]], opt.hat);
  c.strokeStyle = opt.coat; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(dx + 8, -138); c.lineTo(dx + 40, -116); c.stroke(); // arm to tiller
  c.strokeStyle = '#4a2f1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(dx + 40, -116); c.lineTo(94, -94); c.stroke();
  poly(c, [[dx - 6, -150], [dx - 54, -142], [dx - 62, -130], [dx - 8, -136]], opt.scarf); // scarf
  c.restore();
}
function drawValley(c, mode) {
  seed = 7;
  const sky = c.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#7ec8f2'); sky.addColorStop(.7, '#cdeffd'); sky.addColorStop(1, '#fff3c4');
  c.fillStyle = sky; c.fillRect(0, 0, W, 340);
  circ(c, 1120, 74, 40, '#fff2b0'); circ(c, 1120, 74, 58, 'rgba(255,242,176,.35)');
  for (const [x, y, s] of [[180, 70, 1], [430, 46, .7], [900, 96, .8], [640, 60, .55]]) {
    ell(c, x, y, 74 * s, 20 * s, 'rgba(255,255,255,.9)'); ell(c, x + 44 * s, y + 6 * s, 52 * s, 16 * s, 'rgba(255,255,255,.85)');
  }
  // distant hills + horizon mother trees
  poly(c, [[0, 330], [220, 252], [470, 318], [720, 246], [980, 316], [1280, 258], [1280, 340], [0, 340]], '#8fce8f');
  poly(c, [[0, 340], [300, 288], [640, 336], [960, 284], [1280, 332], [1280, 360], [0, 360]], '#69b96f');
  for (const t of MOTHER_TREES) motherTree(c, t, 330, t.name === 'Mother Ash' ? 1.25 : .92);
  // ground valley
  const gnd = c.createLinearGradient(0, 330, 0, H);
  gnd.addColorStop(0, '#79c46a'); gnd.addColorStop(.5, '#4da653'); gnd.addColorStop(1, '#2e7d43');
  c.fillStyle = gnd; c.fillRect(0, 330, W, H - 330);
  for (let i = 0; i < 60; i++) ell(c, rnd() * W, 350 + rnd() * 420, 30 + rnd() * 90, 6 + rnd() * 12, rnd() > .5 ? 'rgba(255,255,180,.10)' : 'rgba(10,60,25,.12)');
  // river band crossing mid-frame
  const riv = c.createLinearGradient(0, 430, 0, 512);
  riv.addColorStop(0, '#54d8d2'); riv.addColorStop(1, '#1d9db8');
  poly(c, [[0, 452], [340, 432], [760, 446], [1280, 428], [1280, 500], [820, 518], [380, 504], [0, 516]], riv);
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3;
  for (let i = 0; i < 22; i++) { const x = rnd() * W, y = 445 + rnd() * 55; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26 + rnd() * 40, y); c.stroke(); }
  // root-road ribbons: main convergence + three fork routes on terrain
  const road = (pts, w0, w1, fill) => { // tapered ribbon through points
    const left = [], right = [];
    pts.forEach((p, i) => { const w = w0 + (w1 - w0) * i / (pts.length - 1); left.push([p[0] - w, p[1]]); right.unshift([p[0] + w, p[1]]); });
    poly(c, [...left, ...right], fill);
  };
  road([[540, 800], [585, 640], [615, 540], [634, 452], [640, 356]], 88, 14, '#e8d9ae');
  road([[540, 800], [585, 640], [615, 540], [634, 452], [640, 356]], 68, 9, '#f4e8c4');
  // fork ribbons from junction (640,452): amber straight, red low vine, green long right
  road([[640, 452], [642, 410], [640, 356]], 15, 8, FORKS[0].color);
  road([[640, 452], [520, 486], [400, 470], [330, 404], [300, 348]], 14, 7, FORKS[1].color);
  road([[640, 452], [790, 492], [940, 478], [1010, 410], [1030, 350]], 14, 7, FORKS[2].color);
  // grafted root bridge scar left-mid: pale roots over river + carts crossing
  c.strokeStyle = '#e9dfc8'; c.lineWidth = 15; c.lineCap = 'round';
  c.beginPath(); c.moveTo(352, 512); c.quadraticCurveTo(392, 452, 430, 500); c.stroke();
  c.strokeStyle = '#cbb98f'; c.lineWidth = 5;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(360 + i * 13, 500 - Math.sin(i) * 18); c.lineTo(356 + i * 14, 528); c.stroke(); }
  // instanced side trees, depth-scaled
  const tones = ['#2f9455', '#1e6b3c', '#43a85e'];
  for (let i = 0; i < 34; i++) {
    const depth = rnd(), y = 356 + depth * depth * 400, s = .25 + depth * 1.5;
    const side = rnd() > .5 ? 1 : -1, x = 640 + side * (150 + rnd() * 520) * (0.35 + depth);
    if (x > -40 && x < W + 40 && !(y > 430 && y < 525)) smallTree(c, x, y, s, tones[i % 3]);
  }
  for (let i = 0; i < 46; i++) {
    const bx = rnd() * W, by = 540 + rnd() * 230, bs = 8 + rnd() * 22;
    if (Math.abs(bx - 560) < 170 && by > 600) continue;
    ell(c, bx, by, bs, bs * .55, rnd() > .5 ? '#1e6b3c' : '#2f9455');
    if (rnd() > .55) circ(c, bx + bs * .3, by - bs * .3, 4, rnd() > .5 ? '#ffd166' : '#ff8fab');
  }
  // root segments across main road
  c.strokeStyle = 'rgba(122,78,40,.65)'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const y = 470 + i * 46, w = 16 + i * 13, x = 634 - i * 13; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 8, x + w, y); c.stroke(); }
  // harvest carts queued behind hero, left
  cart(c, 268, 668, .62, { cloth: '#7fb069', coat: '#38618c', hat: '#5d3d24', scarf: '#f2a81d', lean: -.02 });
  cart(c, 140, 606, .44, { cloth: '#d9b96a', coat: '#7a4e28', hat: '#38618c', scarf: '#e2483d', lean: .015 });
  // rival Pruner cart mid-right on parallel road, racing
  road([[1010, 800], [950, 650], [900, 540], [880, 452], [900, 360]], 52, 9, '#dcc491');
  cart(c, 885, 545, .72, { cloth: '#8c3b34', coat: '#33363f', hat: '#191b20', scarf: '#e2483d', lean: .045 });
  // hero seed-cart lower-centre, large, leaning into turn
  cart(c, 525, 748, 1.38, { cloth: '#f2a81d', coat: '#14666b', hat: '#f4e8c4', scarf: '#e2483d', lean: -.035 });
  // foreground roots + ferns framing bottom corners
  c.strokeStyle = '#4a2f1a'; c.lineCap = 'round';
  for (const [x, d] of [[40, 1], [1240, -1]]) {
    c.lineWidth = 26; c.beginPath(); c.moveTo(x, 800); c.quadraticCurveTo(x + d * 130, 720, x + d * 210, 800); c.stroke();
    c.lineWidth = 13; c.beginPath(); c.moveTo(x + d * 60, 800); c.quadraticCurveTo(x + d * 150, 668, x + d * 250, 742); c.stroke();
    for (let i = 0; i < 9; i++) {
      const fx = x + d * (20 + i * 26), fy = 796 - (i % 3) * 12;
      c.strokeStyle = i % 2 ? '#1e6b3c' : '#2f9455'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(fx, fy); c.quadraticCurveTo(fx + d * 26, fy - 58, fx + d * 62, fy - 66); c.stroke();
    }
  }
  // falling leaves motion
  for (let i = 0; i < 26; i++) { c.save(); c.translate(rnd() * W, 300 + rnd() * 420); c.rotate(rnd() * 3); ell(c, 0, 0, 9, 4, rnd() > .5 ? '#a8d97a' : '#f2c14e'); c.restore(); }
  if (mode === 'graft') drawGraftOverlay(c);
}
function drawGraftOverlay(c) {
  // before/after mutation cell: ungrafted gap vs grown root bridge
  c.fillStyle = 'rgba(10,40,30,.82)'; roundRect(c, 70, 96, 520, 300, 18); c.fill();
  c.fillStyle = '#fff7dd'; c.font = '900 44px system-ui'; c.fillText('21 min → 6 min', 104, 162);
  c.font = '700 30px system-ui'; c.fillStyle = '#a8d97a'; c.fillText('root stays grown', 104, 204);
  c.strokeStyle = '#e9dfc8'; c.lineWidth = 18; c.lineCap = 'round';
  c.beginPath(); c.moveTo(120, 340); c.quadraticCurveTo(330, 238, 540, 340); c.stroke();
  c.strokeStyle = '#54d8d2'; c.lineWidth = 26; c.beginPath(); c.moveTo(100, 368); c.lineTo(560, 368); c.stroke();
  cart(c, 330, 292, .5, { cloth: '#f2a81d', coat: '#14666b', hat: '#f4e8c4', scarf: '#e2483d' });
}
function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

