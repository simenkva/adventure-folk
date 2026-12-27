/* The stage: the enlarged cel, its transport controls and the filmstrip. */
import {ANIMS, DIRS, W, H} from '../actors/catalog.js';
import {frame as figure} from '../actors/figure.js';
import {portrait} from '../actors/portrait.js';
import {moods, gait} from '../actors/performance.js';
import {MINI_W, MINI_H} from '../actors/miniature.js';
import {$, option, paint, reducedMotion, setPressed, setText} from './dom.js';
import {state, recipe, performanceOf, currentCel, frameCount, onChange, changed} from './state.js';

const SCALE = 6;
const LABELS = {stand: 'Stand', idle: 'Idle', walk: 'Walk', talk: 'Talk', reach: 'Reach', pickup: 'Pick up', think: 'Think'};

export const stage = $('portrait');
const cel = document.createElement('canvas');
let playing = !reducedMotion, closeup = false, grid = false, dirty = true;
let elapsed = 0;  // fraction of a frame
let turns = 0;    // finished loops, so blinks run on a longer cycle than the mouth
let leavePainting = () => {};

export const redraw = () => { dirty = true; };
// The pixel editor only works on the figure, and asks to hear when it leaves.
export const whenFigureCloses = fn => { leavePainting = fn; };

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
  if (closeup && anim !== 'talk') showView('figure');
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

// All three views share the same transport and frame selection.
export function showView(view) {
  const on = view === 'face', comparing = view === 'compare';
  if (closeup === on && comparing === !$('acting').hidden) return;
  closeup = on;
  turns = 0;
  setPressed($('figure'), view === 'figure');
  setPressed($('face'), on);
  setPressed($('compare'), comparing);
  $('acting').hidden = !comparing;
  if (comparing) setText('note', 'Choose a pose for Briar Glen and export. Stand, Idle, Walk and Talk show the three readings.');
  stage.hidden = comparing;
  $('stage').classList.toggle('comparing', comparing);
  $('stage').classList.toggle('talking', on);
  for (const id of ['cw', 'ccw', 'grid']) $(id).hidden = on || comparing;
  $('dir').disabled = on;
  stage.width = (on ? MINI_W : W) * SCALE;
  stage.height = (on ? MINI_H : H) * SCALE;
  stage.setAttribute('aria-label', on ? 'Talking portrait of the current actor.'
    : 'Current sprite. Choose Pixel edit to draw on this frame.');
  if (on || comparing) leavePainting();
  if (on) {
    state.anim = $('anim').value = 'talk';
    state.frame = 0;
    play(!reducedMotion);
  }
  renderFilmstrip();
}

const drawCel = (frame, mood = performanceOf().mood) =>
  figure(recipe(), {anim: state.anim, dir: state.dir, frame, mood, intensity: performanceOf().intensity});
const drawPortrait = frame => portrait(recipe(), frame, performanceOf());

const comparisons = moods.map(mood => {
  const button = document.createElement('button'), label = document.createElement('span');
  const small = document.createElement('canvas'), large = document.createElement('canvas');
  label.textContent = mood[0].toUpperCase() + mood.slice(1);
  button.setAttribute('aria-label', label.textContent);
  button.append(small, large, label);
  button.onclick = () => {
    performanceOf().mood = mood;
    changed();
  };
  $('readings').append(button);
  return {button, mood, small, large};
});

$('labels').onchange = () => {
  $('readings').classList.toggle('blind', !$('labels').checked);
  changed();
};
$('intensity').oninput = () => {
  performanceOf().intensity = $('intensity').valueAsNumber;
  changed();
};

export function renderFilmstrip() {
  $('frames').replaceChildren();
  for (let i = 0; i < frameCount(); i++) {
    const button = document.createElement('button'), canvas = document.createElement('canvas');
    paint(canvas, closeup ? drawPortrait(i) : drawCel(i), state.palette);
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
  if (!$('acting').hidden) {
    for (const {button, mood, small, large} of comparisons) {
      const image = drawCel(state.frame, mood);
      paint(small, image, state.palette);
      paint(large, image, state.palette);
      setPressed(button, mood === performanceOf().mood);
    }
  } else {
    paint(cel, closeup ? drawPortrait(talkFrame) : drawCel(state.frame), state.palette);
    drawStage();
  }
  markActiveFrame();
  setText('count', (state.frame + 1) + ' / ' + frameCount());
  $('reset').disabled = !recipe().edits?.[currentCel()];
  dirty = false;
}

function drawStage() {
  const g = stage.getContext('2d');
  g.clearRect(0, 0, stage.width, stage.height);
  g.imageSmoothingEnabled = false;
  g.drawImage(cel, 0, 0, stage.width, stage.height);
  if (grid && !closeup) {
    g.fillStyle = '#cec5dd32';
    for (let x = 0; x < stage.width; x += SCALE) g.fillRect(x, 0, 1, stage.height);
    for (let y = 0; y < stage.height; y += SCALE) g.fillRect(0, y, stage.width, 1);
  }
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
    const fps = state.anim === 'walk' ? gait(recipe(), performanceOf()).fps : ANIMS[state.anim].fps;
    elapsed += dt * fps;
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
for (const view of ['figure', 'face', 'compare']) $(view).onclick = () => showView(view);

onChange(() => {
  if (closeup && state.anim !== 'talk') showView('figure');
  const {mood, intensity} = performanceOf();
  $('intensity').value = intensity;
  setText('amount', intensity.toFixed(2));
  setText('compare', mood === 'neutral' || !$('labels').checked ? 'Acting' : 'Acting · ' + mood);
  $('anim').value = state.anim;
  $('dir').value = state.dir;
  renderFilmstrip();
});
