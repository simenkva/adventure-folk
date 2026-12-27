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
