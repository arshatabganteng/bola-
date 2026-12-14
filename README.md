# BOLA — Football Experience

A browser-based 3D football prototype built with Three.js.

## Play
Open `index.html` through a local web server (for example VS Code Live Server) or deploy this repository to Vercel / GitHub Pages.

## Controls
- **WASD / Arrow keys** — move
- **Shift** — sprint
- **Space** — shoot
- **E** — pass
- **Q** — skill move
- **Camera button** — switch third-person / first-person
- **Mobile** — left virtual stick and action buttons

## Included in this prototype
- 3D pitch, goals, player and ball
- Automatic close-control dribbling
- Shooting, passing, skill-move feedback and basic goal detection / score updates
- Third-person and first-person camera modes
- Mobile touch controls
- Kick-off, Career and World Cup buttons launch a playable prototype match (career progression and tournament brackets are not implemented yet)

Career progression, tournament brackets, licensed club/player likenesses, online multiplayer and advanced football physics are future development milestones. The player models and teams in this starter are original placeholders, not official licensed assets.

## Structure
- `index.html` — app shell
- `styles/main.css` — interface and responsive layout
- `src/main.js` — controls and UI
- `src/game/engine.js` — Three.js scene and match loop
- `src/game/player.js` — player model
- `src/game/ball.js` — ball model and velocity state

Three.js is loaded from a CDN via an import map, so an internet connection is needed on first load.