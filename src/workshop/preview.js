/* The stage: the enlarged cel, its transport controls and the filmstrip. */
import {ANIMS, DIRS, W, H} from '../actors/catalog.js';
import {frame as figure} from '../actors/figure.js';
import {portrait} from '../actors/portrait.js';
import {MINI_W, MINI_H} from '../actors/miniature.js';
import {$, option, paint, reducedMotion, setPressed, setText} from './dom.js';
import {state, recipe, currentCel, frameCount, onChange} from './state.js';

const SCALE = 6;
const LABELS = {stand: 'Stand', idle: 'Idle', walk: 'Walk', talk: 'Talk', reach: 'Reach', pickup: 'Pick up', think: 'Think'};

export const stage = $('portrait');
const cel = document.createElement('canvas');
let playing = !reducedMotion, closeup = false, grid = false, dirty = true;
let elapsed = 0;  // fraction of a frame
let turns = 0;    // finished loops, so blinks run on a longer cycle than the mouth
let onCloseup = () => {};

export const redraw = () => { dirty = true; };
// The pixel editor only works on the figure, and asks to hear when it leaves.
export const whenCloseupOpens = fn => { onCloseup = fn; };

export function play(on) {
  playing = on;
  elapsed = 0;
  setText('play', on ? 'Ⅱ' : '▶');
  $('play').setAttribute('aria-label', on ? 'Pause animation' : 'Play animation');
  $('play').title = on ? 'Pause' : 'Play';
  if (on && state.anim === 'stand') setAnim('idle');
}
export const togglePlay = () => play(!playing);

function setAnim(anim) {
  state.anim = $('anim').value = anim;
  if (anim !== 'talk') showCloseup(false);
  state.frame = 0;
  elapsed = 0;
  if (anim === 'stand') play(false);
  renderFilmstrip();
}

function turn(dir) {
  state.dir = (dir + 8) % 8;
  $('dir').value = state.dir;
  renderFilmstrip();
}

export function showGrid(on) {
  grid = on;
  setPressed($('grid'), on);
  redraw();
}

// Switch between the full figure and the talking close-up.
export function showCloseup(on) {
  if (closeup === on) return;
  closeup = on;
  turns = 0;
  setPressed($('figure'), !on);
  setPressed($('face'), on);
  $('stage').classList.toggle('talking', on);
  for (const id of ['cw', 'ccw', 'grid']) $(id).hidden = on;
  $('dir').disabled = on;
  stage.width = (on ? MINI_W : W) * SCALE;
  stage.height = (on ? MINI_H : H) * SCALE;
  stage.setAttribute('aria-label', on ? 'Talking portrait of the current actor.'
    : 'Current sprite. Choose Pixel edit to draw on this frame.');
  if (on) {
    onCloseup();
    state.anim = $('anim').value = 'talk';
    state.frame = 0;
    play(!reducedMotion);
  }
  renderFilmstrip();
}

const drawCel = frame => figure(recipe(), {anim: state.anim, dir: state.dir, frame});

export function renderFilmstrip() {
  $('frames').replaceChildren();
  for (let i = 0; i < frameCount(); i++) {
    const button = document.createElement('button'), canvas = document.createElement('canvas');
    paint(canvas, closeup ? portrait(recipe(), i) : drawCel(i), state.palette);
    button.append(canvas);
    button.title = 'Frame ' + (i + 1);
    button.setAttribute('aria-label', button.title);
    button.onclick = () => { play(false); state.frame = i; redraw(); };
    $('frames').append(button);
  }
  redraw();
}

export function render() {
  const talkFrame = playing ? turns * frameCount() + state.frame : state.frame;
  paint(cel, closeup ? portrait(recipe(), talkFrame) : drawCel(state.frame), state.palette);
  const g = stage.getContext('2d');
  g.clearRect(0, 0, stage.width, stage.height);
  g.imageSmoothingEnabled = false;
  g.drawImage(cel, 0, 0, stage.width, stage.height);
  if (grid && !closeup) {
    g.fillStyle = '#cec5dd32';
    for (let x = 0; x < stage.width; x += SCALE) g.fillRect(x, 0, 1, stage.height);
    for (let y = 0; y < stage.height; y += SCALE) g.fillRect(0, y, stage.width, 1);
  }
  markActiveFrame();
  setText('count', (state.frame + 1) + ' / ' + frameCount());
  $('reset').disabled = !recipe().edits?.[currentCel()];
  dirty = false;
}

function markActiveFrame() {
  const strip = $('frames');
  [...strip.children].forEach((b, i) => setPressed(b, i === state.frame));
  const active = strip.children[state.frame];
  if (!active) return;
  const left = active.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  const overflow = left + active.offsetWidth - strip.clientWidth;
  if (left < 0) strip.scrollLeft += left;
  else if (overflow > 0) strip.scrollLeft += overflow;
}

export function tick(dt) {
  if (playing) {
    elapsed += dt * ANIMS[state.anim].fps;
    if (elapsed >= 1) {
      const next = state.frame + Math.floor(elapsed);
      turns += Math.floor(next / frameCount());
      state.frame = next % frameCount();
      elapsed %= 1;
      dirty = true;
    }
  }
  if (dirty) render();
}

for (const [id, label] of Object.entries(LABELS)) $('anim').append(option(id, label));
DIRS.forEach((name, i) => $('dir').append(option(i, name[0].toUpperCase() + name.slice(1))));

$('play').onclick = togglePlay;
$('anim').onchange = () => setAnim($('anim').value);
$('dir').onchange = () => turn(+$('dir').value);
$('cw').onclick = () => turn(state.dir + 1);
$('ccw').onclick = () => turn(state.dir - 1);
$('grid').onclick = () => showGrid(!grid);
$('figure').onclick = () => showCloseup(false);
$('face').onclick = () => showCloseup(true);

onChange(() => {
  if (closeup && state.anim !== 'talk') showCloseup(false);
  $('anim').value = state.anim;
  $('dir').value = state.dir;
  renderFilmstrip();
});
