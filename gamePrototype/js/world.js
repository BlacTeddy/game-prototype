// Tile size for isometric projection
const TILE_W = 32*2.3-5;//twice as wide as hieght
const TILE_H = 32;

let showMessage = false;

// Simple 10x10 tilemap: 1 = ground, 2 = plaza, 3 = 'undefine'
const tilemap = [
  [0,0,0,0,0,0,0,0,0,0,0,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,1,1,1,1,2,2,1,1,1,1,0],
  [0,1,1,1,2,2,2,2,1,1,1,0],
  [0,1,1,1,1,2,2,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,1,1,0,1,1,3,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,1,1,1,1,1,1,1,1,1,1,0],
  [0,0,0,0,0,0,0,0,0,0,0,0]
];

//Compute the map center
const mapCenterX = tilemap[0].length / 2;
const mapCenterY = tilemap.length / 2;


// Player data in world coordinates (tile units)
const player = {
  x: 6,
  y: 8,
  speed: 10, // tiles per second
};

// Obelisk at the center of the plaza
const obelisk = {
  x: 5,
  y: 3,
};

// Static objects (houses, crates, etc.)
const objects = [
  { x: 3, y: 4, kind: 'house' },
  { x: 7, y: 5, kind: 'house' },
  { x: 4, y: 6, kind: 'crate' },
];



// #######################################################################
// Controller

// Update world each frame
function updateWorld(dt) {
  let dx = 0;
  let dy = 0;
  
//Move player
  if (keys['w'] || keys['ArrowUp'])    dy -= 1;
  if (keys['s'] || keys['ArrowDown'])  dy += 1;
  if (keys['a'] || keys['ArrowLeft'])  dx -= 1;
  if (keys['d'] || keys['ArrowRight']) dx += 1;
//Rotate camera
  if (keys['q']) cameraAngle -= 0.02;
  if (keys['e']) cameraAngle += 0.02;

  // Normalize diagonal movement
  if (dx !== 0 || dy !== 0) {
    const len = Math.hypot(dx, dy);
    dx /= len;
    dy /= len;
  }

// #######################################################################
// Collision detection
  const nextX = player.x + dx * player.speed * dt;
  const nextY = player.y + dy * player.speed * dt;

// Prevent the player from overlapping objects
let blocked = false;

// 1. Map boundaries
  if (
    nextX > 0 &&
    nextY > 0 &&
    nextX >= tilemap[0].length ||
    nextY >= tilemap.length
  ) {
    blocked = true;
  }


// 2. Tile collision
  const tileX = Math.floor(nextX);
  const tileY = Math.floor(nextY);

  if (!blocked && tilemap[tileY][tileX] === 0) {
    blocked = true;
  }

  
    // 3. Object collision
    for (const obj of objects) {
      const d = Math.hypot(nextX - obj.x, nextY - obj.y);
      if (d < 0.7) {
        blocked = true;
        break;
      }
    }
  
    // 4. Obelisk collision
    const distToObelisk = Math.hypot(nextX - obelisk.x, nextY - obelisk.y);
    if (distToObelisk < 0.7) {
      blocked = true;
    }
  
    // 5. Apply movement ONLY if not blocked
    if (!blocked) {
      player.x = nextX;
      player.y = nextY;
    }
  
    // Interaction with obelisk
    showMessage = false;
    if (keys['x'] || keys['X']) {
      const d = Math.hypot(player.x - obelisk.x, player.y - obelisk.y);
      if (d < 1.2) showMessage = true;
    }
  }

