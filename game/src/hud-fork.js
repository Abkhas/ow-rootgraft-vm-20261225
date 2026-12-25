// ROOTGRAFT HUD: at most four text blocks on the cover — giant decision,
// fork signposts, matching minimap, one-line footer. Landmark tags sit
// beside the silhouettes they name.

function plate(c, x, y, w, h, fill) { c.fillStyle = fill; roundRect(c, x, y, w, h, 14); c.fill(); }
function drawHud(c, mode) {
  if (mode !== 'cover') { drawFooter(c); if (mode === 'map') drawMapPlanner(c); if (mode === 'grade') drawGrade(c); return; }
  // Block 1: giant decision + loss, top-left
  plate(c, 30, 26, 620, 132, 'rgba(12,46,34,.88)');
  c.fillStyle = '#fff7dd'; c.font = '900 52px system-ui';
  c.fillText('GRAFT NOW OR LOSE', 54, 82);
  c.fillStyle = '#ffb02e'; c.font = '900 58px system-ui';
  c.fillText(`${STATE.cartsAtRisk} CARTS`, 54, 140);
  c.fillStyle = '#cdeffd'; c.font = '700 24px system-ui';
  c.fillText(`Pruner ${STATE.rivalGapKm} km ahead`, 330, 116);
  c.fillText('far tree seals at dusk', 330, 146);
  // Landmark tags beside silhouettes (max 4)
  c.font = '800 24px system-ui';
  const tags = [['Mother Ash 1.2 km', 640, 196], ['Split Crown 640 m', 205, 196], ['Bell Hollow 880 m', 1075, 182]];
  for (const [t, x, y] of tags) {
    const w = c.measureText(t).width + 26;
    plate(c, x - w / 2, y - 30, w, 40, 'rgba(12,46,34,.72)');
    c.fillStyle = '#fff7dd'; c.textAlign = 'center'; c.fillText(t, x, y); c.textAlign = 'left';
  }
  // Block 2: fork signposts in-world at the junction, colour-matched
  const posts = [[648, 486], [392, 560], [1006, 618]];
  FORKS.forEach((f, i) => {
    const [x, y] = posts[i];
    c.strokeStyle = '#4a2f1a'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y + 44); c.lineTo(x, y); c.stroke();
    plate(c, x - 118, y - 52, 236, 56, 'rgba(255,247,221,.96)');
    c.fillStyle = f.color; c.beginPath(); c.arc(x - 88, y - 24, 19, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = '900 26px system-ui'; c.textAlign = 'center'; c.fillText(String(f.n), x - 88, y - 15); c.textAlign = 'left';
    c.fillStyle = '#21301f'; c.font = '900 25px system-ui';
    c.fillText(`${f.label} ${f.minutes} min`, x - 60, y - 30);
    c.fillStyle = '#b3372c'; c.font = '800 23px system-ui'; c.fillText(f.loss, x - 60, y - 4);
  });
  drawMinimap(c, 1032, 196, 214, 158);
  drawFooter(c);
}
function drawFooter(c) {
  c.fillStyle = 'rgba(12,46,34,.92)'; c.fillRect(0, 756, 1280, 44);
  c.fillStyle = '#fff7dd'; c.font = '800 22px system-ui'; c.textAlign = 'center';
  c.fillText(`Trees ${STATE.treesFree}/${STATE.treesTotal} free · Contracts ${STATE.contractsDone}/${STATE.contractsTotal} · Grafts ${STATE.grafts} · ${STATE.clearingsTotal} clearings · ${STATE.routesTotal} priced routes · ${STATE.valleyKm2} km² · Day ${STATE.day} dusk ${STATE.dusk}`, 640, 788);
  c.textAlign = 'left';
}
function drawMinimap(c, x, y, w, h) {
  plate(c, x, y, w, h, 'rgba(240,248,220,.95)');
  c.save(); roundRect(c, x, y, w, h, 14); c.clip();
  c.fillStyle = '#a8d97a'; c.fillRect(x, y, w, h);
  // river shape matches cover band
  c.strokeStyle = '#1d9db8'; c.lineWidth = 13; c.beginPath();
  c.moveTo(x, y + h * .58); c.quadraticCurveTo(x + w * .5, y + h * .46, x + w, y + h * .55); c.stroke();
  // fork routes, same colours
  const jx = x + w * .5, jy = y + h * .56;
  const ends = [[.5, .12], [.18, .16], [.84, .14]];
  FORKS.forEach((f, i) => { c.strokeStyle = f.color; c.lineWidth = 6; c.beginPath(); c.moveTo(jx, jy); c.quadraticCurveTo(x + w * ends[i][0], y + h * .4, x + w * ends[i][0], y + h * ends[i][1]); c.stroke(); });
  c.strokeStyle = '#f4e8c4'; c.lineWidth = 9; c.beginPath(); c.moveTo(x + w * .44, y + h); c.lineTo(jx, jy); c.stroke();
  for (const t of MOTHER_TREES) {
    c.fillStyle = t.claimed ? '#8a8f84' : '#1e6b3c';
    c.beginPath(); c.arc(x + t.x * w, y + h * .13, 10, 0, 7); c.fill();
    c.fillStyle = '#5d3d24'; c.fillRect(x + t.x * w - 2, y + h * .13 + 6, 4, 12);
  }
  // player arrow + rival dot
  c.fillStyle = '#14666b'; c.beginPath();
  c.moveTo(x + w * .46, y + h * .78); c.lineTo(x + w * .52, y + h * .9); c.lineTo(x + w * .4, y + h * .9); c.closePath(); c.fill();
  c.fillStyle = '#e2483d'; c.beginPath(); c.arc(x + w * .72, y + h * .68, 8, 0, 7); c.fill();
  c.restore();
  c.strokeStyle = 'rgba(12,46,34,.8)'; c.lineWidth = 3; roundRect(c, x, y, w, h, 14); c.stroke();
}
function drawMapPlanner(c) {
  plate(c, 190, 84, 900, 600, 'rgba(240,248,220,.97)');
  c.fillStyle = '#21301f'; c.font = '900 54px system-ui';
  c.fillText(`Harvest ${STATE.contractsDone}/${STATE.contractsTotal}`, 240, 156);
  c.font = '800 30px system-ui'; c.fillStyle = '#38618c';
  c.fillText('Choose the crossing — every route priced', 240, 202);
  drawMinimap(c, 240, 232, 800, 330);
  FORKS.forEach((f, i) => {
    const y = 606 + i * 0; const x = 240 + i * 290;
    plate(c, x, 584, 272, 72, '#fff7dd');
    c.fillStyle = f.color; c.beginPath(); c.arc(x + 34, y + 14, 20, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = '900 26px system-ui'; c.textAlign = 'center'; c.fillText(String(f.n), x + 34, y + 23); c.textAlign = 'left';
    c.fillStyle = '#21301f'; c.font = '900 26px system-ui'; c.fillText(`${f.label} ${f.minutes} min`, x + 64, y + 8);
    c.fillStyle = '#b3372c'; c.font = '800 24px system-ui'; c.fillText(f.loss, x + 64, y + 38);
  });
}
function drawGrade(c) {
  plate(c, 120, 110, 640, 500, 'rgba(12,46,34,.94)');
  c.fillStyle = '#ffb02e'; c.font = '900 64px system-ui'; c.fillText('DUSK GRADE B+', 168, 196);
  c.font = '800 38px system-ui'; c.fillStyle = '#fff7dd';
  const rows = [
    `Mother Trees free   ${STATE.treesFree}/${STATE.treesTotal}`,
    `Contracts delivered ${STATE.contractsDone}/${STATE.contractsTotal}`,
    `Root grafts grown   ${STATE.grafts}`,
    `Crates lost         ${STATE.cratesLost}`,
    `Seed remaining      ${STATE.seed}`,
    `Carts saved         ${STATE.cartsAtRisk}`,
  ];
  rows.forEach((r, i) => c.fillText(r, 168, 268 + i * 56));
}
