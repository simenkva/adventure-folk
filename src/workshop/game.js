/* The playable scene: verbs, pointer input and the speech box. */
import {createRoom} from '../engine/room.js';
import {briarGlen} from '../games/briar-glen/scene.js';
import {portrait} from '../actors/portrait.js';
import {$, $$, paint, paintIcon, pointerCell, reducedMotion, setPressed, setText} from './dom.js';
import {state, recipe, performanceOf, onChange} from './state.js';

const FRAME = 1 / 30;
const HINTS = {Walk: 'Click a spot to walk.', Look: 'Inspect the scene.', Talk: 'Choose a person.', Take: 'Choose an item.'};
const ICONS = {
  Walk: '.eee...ee../.efe...efe./.ee6...eee./.ee6...ee6./..6....66../.......ee../..ee...66../..66.......',
  Look: '....eee..../..eefffee../.eeeeeeeee./efee111eefE/efe10001efe/efe10f01efe/efee111eefe/.eefffffee./...eeee....',
  Talk: '..eeeeeee../.efffffffe./efffffffffe/ef1111111fe/efffffffffe/ef11111fffe/.efffffffe./..eeeeeee../...fe....../..ee.......',
  Take: '....ee...../....efe..../....efe..../....efeeee./ee..efefefe/efe.efefefe/.efeffffffe/..efffffffe/...eeeeeee./....66666..',
};

const world = $('world'), speech = $('speech');
let verb = 'Walk', sinceDraw = 0;
let speaker = null, lastCel = null;

function narrate(who, line, by) {
  speaker = by;
  lastCel = null;
  $('speaker').hidden = !by;
  renderSpeaker();
  speech.hidden = !line;
  speech.querySelector('strong').textContent = who;
  speech.querySelector('span').textContent = line;
}

function renderSpeaker() {
  if (!speaker) return;
  const cel = room.speechFrame();
  if (cel === lastCel) return;
  const image = speaker === 'player' ? portrait(recipe(), cel, performanceOf()) : speaker.portrait(cel);
  paint($('speaker'), image, state.palette);
  lastCel = cel;
}

export const room = createRoom({
  canvas: world,
  scene: briarGlen,
  getPlayer: () => ({recipe: recipe(), palette: state.palette, slot: state.index, performance: performanceOf()}),
  narrate,
  reducedMotion,
});

function setVerb(next) {
  verb = next;
  for (const b of $$('#verbs button')) setPressed(b, b.dataset.verb === verb);
  setText('hint', HINTS[verb]);
  room.quiet();
}

export function tick(dt) {
  room.advance(dt);
  renderSpeaker();
  sinceDraw += dt;
  if (sinceDraw >= FRAME) {
    room.draw();
    sinceDraw %= FRAME;
  }
}

for (const b of $$('#verbs button')) {
  b.prepend(paintIcon(ICONS[b.dataset.verb], 11, 11));
  b.onclick = () => setVerb(b.dataset.verb);
}
speech.onclick = () => room.quiet();
world.onclick = ev => {
  if (!speech.hidden) room.quiet();
  else room.interact(...pointerCell(ev, world, world.width, world.height), verb);
};
world.onpointermove = ev => {
  const thing = room.hit(...pointerCell(ev, world, world.width, world.height));
  setText('hint', thing ? verb + ' · ' + thing.label : verb === 'Walk' ? HINTS.Walk : 'Select an object.');
  world.style.cursor = thing ? 'pointer' : 'crosshair';
};
$('restart').onclick = () => {
  room.reset();
  setVerb('Walk');
  setText('note', 'Briar Glen is ready for another visit.');
};
$('sayForm').onsubmit = ev => {
  ev.preventDefault();
  const line = $('line').value.trim();
  if (!line) return;
  room.speak(line);
  const {top} = world.getBoundingClientRect();
  if (top < 0 || top > innerHeight * .6) world.scrollIntoView({block: 'start', behavior: reducedMotion ? 'auto' : 'smooth'});
};
// A costume or palette change repaints the speaker too.
onChange(() => { lastCel = null; });
