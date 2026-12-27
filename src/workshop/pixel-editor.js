/* Pencil, eraser and ink picker for retouching single cels. */
import {W, H} from '../actors/catalog.js';
import {palettes} from '../core/surface.js';
import {frame as figure} from '../actors/figure.js';
import {$, pointerCell, setPressed, setText} from './dom.js';
import {state, recipe, performanceOf, currentCel, changed, onChange} from './state.js';
import {commit} from './history.js';
import {play, redraw, renderFilmstrip, showView, showGrid, stage, togglePlay, whenFigureCloses} from './preview.js';
import {renderCast} from './cast.js';

const TOOLS = ['pencil', 'rubber', 'pick'];
const CLEAR = 255;
let painting = false, tool = 'pencil', ink = 14, drag = null;

// Switch the lower tabs between the wardrobe and the pixel tools.
export function setPainting(on) {
  if (on) showView('figure');
  painting = on;
  setPressed($('dress'), !on);
  setPressed($('paint'), on);
  $('costume').hidden = on;
  $('pixelTools').hidden = !on;
  if (on) play(false);
  showGrid(on);
  stage.style.cursor = on ? 'crosshair' : 'pointer';
}

function useTool(name) {
  tool = name;
  for (const id of TOOLS) setPressed($(id), id === name);
}

function useInk(i) {
  ink = i;
  useTool('pencil');
  renderSwatches();
}

function renderSwatches() {
  $('swatches').replaceChildren(...palettes[state.palette].map((hex, i) => {
    const b = document.createElement('button');
    b.title = 'Ink ' + i + ' · ' + hex;
    b.setAttribute('aria-label', b.title);
    b.style.background = hex;
    setPressed(b, i === ink);
    b.onclick = () => useInk(i);
    return b;
  }));
}

function stroke(x, y) {
  const patch = recipe().edits[currentCel()];
  const length = Math.max(1, Math.abs(x - drag.x), Math.abs(y - drag.y));
  for (let j = 0; j <= length; j++) {
    const px = Math.round(drag.x + (x - drag.x) * j / length);
    const py = Math.round(drag.y + (y - drag.y) * j / length);
    if (px >= 0 && py >= 0 && px < W && py < H) patch[py * W + px] = tool === 'rubber' ? CLEAR : ink;
  }
  drag = {x, y};
  redraw();
}

stage.onpointerdown = ev => {
  if (!painting) { togglePlay(); return; }
  play(false);
  const [x, y] = pointerCell(ev, stage, W, H);
  if (tool === 'pick') {
    const {dir, anim, frame} = state, found = figure(recipe(), {dir, anim, frame}).get(x, y);
    if (found < 16) useInk(found);
    return;
  }
  stage.setPointerCapture(ev.pointerId);
  commit();
  recipe().edits ??= {};
  recipe().edits[currentCel()] ??= {};
  drag = {x, y};
  stroke(x, y);
};
stage.onpointermove = ev => {
  if (!painting) return;
  const [x, y] = pointerCell(ev, stage, W, H);
  setText('coord', x + ', ' + y + '  ·  Ink ' + ink);
  if (drag) stroke(x, y);
};
stage.onpointerup = stage.onpointercancel = stage.onlostpointercapture = () => {
  if (!drag) return;
  drag = null;
  renderFilmstrip();
  renderCast();
};

$('dress').onclick = () => setPainting(false);
$('paint').onclick = () => setPainting(true);
for (const id of TOOLS) $(id).onclick = () => useTool(id);
$('reset').onclick = () => {
  if (!recipe().edits?.[currentCel()]) return;
  commit();
  delete recipe().edits[currentCel()];
  changed();
};
whenFigureCloses(() => { if (painting) setPainting(false); });
onChange(renderSwatches);
