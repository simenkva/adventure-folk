# Writing a scene

A scene is a plain object passed to `createRoom`.
[`src/games/briar-glen/scene.js`](../src/games/briar-glen/scene.js) is a complete example.

| Field | Meaning |
| --- | --- |
| `name`, `look` | Narrator name, and the line for looking at nothing in particular |
| `start` | Player `{x, y, dir}`. Directions run 0–7 from front, through right (2), back (4) and left (6) |
| `initialState()` | Fresh story flags |
| `items` | `{id: {icon}}`, with each icon a 16 × 9 `Surface` |
| `replies` | Default lines: `talkToNothing`, `takeNothing`, `talkToProp`, `takeProp` |
| `paint()` | Returns `{back, front}` surfaces. Actors walk between them |
| `walkable(x, y)` | Nearest `{x, y}` where the player may stand |
| `shadowInk(x, y)` | Ink for the shadow under an actor |
| `drawBackdrop(img, view)` | Optional. Animated or changed scenery behind everything |
| `drawItems(img, view)` | Optional. Loose objects on the ground, behind actors |
| `cast`, `props` | See below |

`view` is `{state, clock, tick, reducedMotion}`; `tick` counts sixths of a second.

Any line can be a string or a function of the state: `s => s.doorOpen ? '…' : '…'`.

## Cast

`{slot, label, x, y, dir, recipe, portrait, look, talk, take}`

`portrait(frame)` draws the close-up. `slot` is the actor's place in the workshop
row; the character leaves the scene while the player is using that slot.

## Props

`{label, x, y, w, h, look, talk?, take?, visible?, use?}`

The hit box runs `w` to each side of `x` and `h` upwards from `y`. The first match
in the list wins. Without `use`, Walk goes to the prop and reads its `look` line.

`use(game, prop)` replaces both Walk and Take. It can call:

| Call | Effect |
| --- | --- |
| `game.walkTo(x, y, arrived)` | Walk, then run a callback |
| `game.approach(prop, gap, arrived)` | Walk up beside the prop and face it |
| `game.act(anim, {cue: {frame, run}, done})` | Play `pickup`, `reach` or `think`, with callbacks at a frame and at the end |
| `game.say(who, line, speaker?)` | Show a line |
| `game.has(id)`, `give(id)`, `remove(id)` | Inventory |
| `game.state`, `game.player` | Story flags and the player's position and direction |

If the player walks off part-way, the pending callbacks are dropped.

## Not built yet

The engine runs one room at a time. Exits between rooms, using an item on
something, branching dialogue and saved games are all still to come.
