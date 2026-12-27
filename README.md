# Adventure Folk

Pixel-art point-and-click adventures at 320 × 200 in 16 colours. Everything is
drawn in code; there are no image files. The page combines a character workshop
with a small playable scene, Briar Glen.

## Running

```sh
npm install
npm run dev      # http://127.0.0.1:5510 (or use VS Code Live Server)
npm test
npm run build    # one offline file: dist/AdventureFolk-2D.html
```

The source uses ES modules, so `index.html` needs a server. The built file opens
with a double click.

## Compare performances

Choose **Corvane**, **Acting**, **Stand** and **Back**. Turn off **Labels** to
judge the three silhouettes. Try **Walk** or **Talk** and press play. All three
views share the selected direction and frame. Click a frame to hold it.
The selected reading sets the walk tempo for the comparison and the scene.

**Save actor** keeps temperament, wardrobe and pixel edits. Older actors default
to Reserved. Mood and intensity belong to the current performance. **Export**
uses that performance for the sheet and records it in the atlas. Opening the
atlas restores the reading. Retouches still apply to the same action,
direction and frame across moods.

Outside the workshop, use `frame(recipe, {anim: 'stand', dir: 4, mood: 'afraid', intensity: 1})`.
Intensity selects the usual pose at zero, a restrained variation below 0.5
and the stronger pose from 0.5 to 1. Stand, idle, walk and talk have variations.
Reach, pickup and think retain their original cels.

## Layout

| Folder | Contents | May import |
| --- | --- | --- |
| `src/core/` | `Surface` (indexed pixels and drawing) and palettes | nothing |
| `src/actors/` | Wardrobe catalog, figures, portraits, sprite sheets, actor files | core |
| `src/engine/` | `createRoom`: walking, verbs, speech, inventory, drawing | core, actors |
| `src/games/` | One folder per game: scenery, cast, props and scripts | core, actors |
| `src/workshop/` | The page: panels, pixel editor, export, frame loop | everything |
| `legacy/` | The original single-file version, for reference | |

Only `src/workshop/` touches the DOM. The engine takes a canvas and callbacks.

- To add or change a scene, read [docs/scenes.md](docs/scenes.md).
- To add a costume option, extend `OPTIONS` in `src/actors/catalog.js`, then draw
  it in `figure.js` or `head.js` and in `portrait.js`.
- Art is covered by picture hashes. After an intended change, run
  `npm run test:update` and check which entries in `tests/golden/` moved.
