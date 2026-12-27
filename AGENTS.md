# Adventure Folk — Design principles

## Artistic direction
- Inspired by Sierra's King's Quest IV and late-1980s adventure games.
- Genuine 2D pixel art. No 3D models or projected geometry.
- Preserve the handcrafted appearance and graphical simplicity.
- Improve expressiveness through carefully placed pixels, not increased resolution.
- Avoid visual clutter, excessive shading and modern effects.
- Maintain the 320 × 200 scene and 16-color palettes.

## Character design
- Natural, believable proportions within the pixel grid.
- Give each actor a standing height as part of their identity. Height and build are independent.
- Faces should be expressive, readable and understated.
- Avoid overly thick upper arms. Puffed sleeves should be intentional.
- Preserve distinct character silhouettes and personalities.
- Clothing and hair should respond subtly to movement.

## Animation
- Prioritize believable weight transfer and planted feet.
- Preserve eight-directional movement.
- Use each room's depth to choose the actor's apparent pixel height. Draw at that size and anchor the sprite at its feet.
- Use deliberately authored animation poses.
- Avoid mechanical symmetry and excessive idle movement.

## Engineering
- Maintain the standalone, offline HTML application.
- Keep rendering independent of the editor.
- Preserve actor recipe and sprite-sheet compatibility.
- Test the actual HTML in a browser, including responsive layouts.
- Inspect animations visually at native resolution and integer zoom.
- Automated tests complement visual inspection.
