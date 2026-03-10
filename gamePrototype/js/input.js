// Tracks which keys are currently pressed
const keys = {};

window.addEventListener('keydown', (e) => {
  keys[e.key] = true;
});

window.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});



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
// }