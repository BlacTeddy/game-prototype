let canvas, ctx;
let cameraAngle = 0; // Add the camera angle


function initRender() {
  canvas = document.getElementById('game');
  ctx = canvas.getContext('2d');
}

//  items and assets
var Color = {
        player  : '#ffcc66',
        obelisk : '#a0a0c0',
        house   : '#8b5a2b',
        wall    : '#727272',
        grass   : '#2f5d3a',
        stone   : '#555555',
        crate   : '#c28f4b'
}

// Draw the tilemap
function renderTiles(originX, originY) {
  for (let y = 0; y < tilemap.length; y++) {
    for (let x = 0; x < tilemap[0].length; x++) {
      const type = tilemap[y][x];
      const p = isoToScreen(x, y);
      const sx = originX + p.sx;
      const sy = originY + p.sy;

      if (type === 0) ctx.fillStyle = Color.wall; // edge of the map
      if (type === 1) ctx.fillStyle = Color.grass; // grass
      if (type === 2) ctx.fillStyle = Color.stone; // stone plaza
      if (type === 3) ctx.fillStyle = '#666dbc'; // random

      ctx.beginPath();
      ctx.moveTo(sx, sy - TILE_H / 2);
      ctx.lineTo(sx + TILE_W / 2, sy);
      ctx.lineTo(sx, sy + TILE_H / 2);
      ctx.lineTo(sx - TILE_W / 2, sy);
      ctx.closePath();
      ctx.fill();
    }
  }
}

//Add a rotation function
function rotateAroundPoint(x, y, cx, cy, angle) {
  const dx = x - cx;
  const dy = y - cy;

  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return {
    x: cx + dx * cos - dy * sin,
    y: cy + dx * sin + dy * cos
  };
}

function isoToScreen(x, y) {
  // rotate around map center
  const r = rotateAroundPoint(x, y, mapCenterX, mapCenterY, cameraAngle);

  const sx = (r.x - r.y) * (TILE_W / 2);
  const sy = (r.x + r.y) * (TILE_H / 2);
  return { sx, sy };
}



// Draw all entities in depth order 
function renderScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#2b4149';// sky/background
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const originX = canvas.width / 2;
  const originY = canvas.height / 2-50;

  renderTiles(originX, originY);

// Combines objects, obelisk, and player. Sorted by y so depth looks correct.
  const entities = [];

  for (const obj of objects) {
    entities.push(obj);
  }

  entities.push({ ...obelisk, kind: 'obelisk' });
  entities.push({ ...player, kind: 'player' });

  entities.sort((a, b) => (a.y - b.y) || (a.x - b.x));

  for (const e of entities) {
    const p = isoToScreen(e.x, e.y);
    const sx = originX + p.sx;
    const sy = originY + p.sy;

// Each type gets a different color/shape.
    if (e.kind === 'house') {
      ctx.fillStyle = Color.house;
      ctx.fillRect(sx - 24, sy - 40, 48, 40);
    } else if (e.kind === 'crate') {
      ctx.fillStyle = Color.crate;
      ctx.fillRect(sx - 12, sy - 12, 25, 25);
    } else if (e.kind === 'obelisk') {
      ctx.fillStyle = Color.obelisk;
      ctx.fillRect(sx - 10, sy - 40, 20, 40);
    } else if (e.kind === 'player') {
      ctx.fillStyle = Color.player;
      ctx.fillRect(sx - 8, sy - 24, 16, 24);
    }
  }

  if (showMessage) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(50, canvas.height - 100, canvas.width - 100, 60);

    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.fillText(
      'The symbols shift as you look at them… almost alive.',
      70,
      canvas.height - 65
    );
  }  
}
