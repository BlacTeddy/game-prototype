# Isometric 2D Engine Prototype (Learning & Testing)

An experimental sandbox project built from scratch using vanilla JavaScript and the HTML5 Canvas API. I created this to test and deeply understand how 2D isometric projection, trigonometric camera rotation, depth-sorting, and basic collision physics actually work under the hood.

---

## What I'm Testing & Learning Here
* **Isometric Projections:** Experimenting with how 2D grid coordinates $(x, y)$ translate into 2D screen pixels to create a 3D-like perspective.
* **Trigonometric Camera Rotation:** Testing custom math functions (`rotateAroundPoint`) to allow a 360-degree rotating camera around a central map point.
* **Depth Sorting (Z-Indexing):** Learning how to bundle entities, the player, and environmental objects into a single array and dynamically sort them by their Y-coordinates so overlapping renders correctly.
* **Delta-Time Game Loops:** Implementing frame-rate independent movement using `requestAnimationFrame` and `dt` calculations.
* **Multi-Tier Collision Logic:** Testing boundary checks, grid-based tile lookups, and radial distance hitboxes to keep the player from walking through walls or objects.

---

## Tech Stack
* **Language:** JavaScript (ES6+)
* **Graphics:** HTML5 Canvas (`CanvasRenderingContext2D`)
* **Math:** Trigonometry (`Math.sin`, `Math.cos`), vector math, and isometric transformations.

---

## Project Structure
```text
gamePrototype/
│
├── index.html       # Viewport canvas container
├── main.js          # Core game loop, delta-time tracking, and initialization
├── input.js         # Keyboard event listeners and state tracking
├── world.js         # Tilemaps, entities, player data, and collision logic
├── render.js        # Isometric projections, camera rotation, and drawing routines
└── README.md        # Project documentation
