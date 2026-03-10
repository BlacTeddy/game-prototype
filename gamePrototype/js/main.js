let lastTime = 0;

function gameLoop(timestamp) {
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  updateWorld(dt);
  renderScene();

  requestAnimationFrame(gameLoop);
}

window.addEventListener('load', () => {
  initRender();
  requestAnimationFrame(gameLoop);
});



// // ##############################################################
// // ##############################################################
// // Set up the canvas and game loop
// const canvas = document.getElementById('game');
// const ctx = canvas.getContext('2d');

// let lastTime = 0;

// function loop(timestamp) {
//   const dt = (timestamp - lastTime) / 1000; //dt is delta time 
//   lastTime = timestamp;

//   update(dt);
//   render();

//   requestAnimationFrame(loop);
// }

// function update(dt) { 
//   // will handle movement later
// }

// function render() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   ctx.fillStyle = '#202030';
//   ctx.fillRect(0, 0, canvas.width, canvas.height);
// }

// requestAnimationFrame(loop);
// // ##############################################################
// /*
// const keys = {};
// window.addEventListener('keydown', e => keys[e.key] = true);
// window.addEventListener('keyup',   e => keys[e.key] = false);
// // Add a player object and
// const player = {
//   x: 0,
//   y: 0,
//   speed: 100
// };

// // keyboard input
// function update(dt) {
//   let dx = 0;
//   let dy = 0;

//   if (keys['w'] || keys['ArrowUp'])    dy -= 1;
//   if (keys['s'] || keys['ArrowDown'])  dy += 1;
//   if (keys['a'] || keys['ArrowLeft'])  dx -= 1;
//   if (keys['d'] || keys['ArrowRight']) dx += 1;

//   // normalize diagonal
//   if (dx !== 0 || dy !== 0) {
//     const len = Math.hypot(dx, dy);
//     dx /= len;
//     dy /= len;
//   }

//   player.x += dx * player.speed * dt;
//   player.y += dy * player.speed * dt;
// }*/
// // ##############################################################
// // Implement isometric projection
// const TILE_W = 64;
// const TILE_H = 32;

// function isoToScreen(x, y) {
//   const sx = (x - y) * (TILE_W / 2);
//   const sy = (x + y) * (TILE_H / 2);
//   return { sx, sy };
// }

// // ##############################################################
// //Add and render a single test object in world space
// const objects = [
//   { x: 2, y: 2, w: 1, h: 1 }, // a “tree” or box at world (2,2)
// ];
// function renderObjects(originX, originY) {
//   ctx.fillStyle = '#66cc88';
//   for (const obj of objects) {
//     const p = isoToScreen(obj.x, obj.y);
//     const ox = originX + p.sx;
//     const oy = originY + p.sy;
//     // ctx.fillarc( ox - 250, oy - 100, 50, 0,Math.PI*2); //tried a circle
//     ctx.fillRect(ox - 36, oy - 186, 32, 48);
//   }
// }
// // ##############################################################
// // Add basic depth sorting
// function renderScene(originX, originY) {
//   const entities = [];

//   // add objects
//   for (const obj of objects) {
//     entities.push({ ...obj, kind: 'object' });
//   }

//   // add player
//   entities.push({ x: player.x, y: player.y, kind: 'player' });

//   // sort by y (and optionally x)
//   entities.sort((a, b) => (a.y - b.y) || (a.x - b.x));

//   for (const e of entities) {
//     const p = isoToScreen(e.x, e.y);
//     const sx = originX + p.sx;
//     const sy = originY + p.sy;

//     if (e.kind === 'object') {
//       ctx.fillStyle = '#66cc88';
//       ctx.fillRect(sx - 16, sy - 16, 32, 32);
//     } else if (e.kind === 'player') {
//       ctx.fillStyle = '#ffcc66';
//       ctx.fillRect(sx - 10, sy - 20, 20, 40);
//     }
//   }
// }

// function render() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   ctx.fillStyle = '#202030';
//   ctx.fillRect(0, 0, canvas.width, canvas.height);

//   const originX = canvas.width / 2;
//   const originY = canvas.height / 2;

//   renderScene(originX, originY);
// }
// // ##############################################################
// // Add a simple interaction stub
// const obelisk = { x: 0, y: 0 }; // center of town later

// function update(dt) {
//   // movement as before...

//   // interaction
//   if (keys['e'] || keys['E']) {
//     const dx = player.x - obelisk.x;
//     const dy = player.y - obelisk.y;
//     const dist = Math.hypot(dx, dy);
//     if (dist < 1.0) {
//       console.log('You feel a faint hum from the obelisk...');
//     }
//   }
// }
