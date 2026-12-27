/* Adventure Folk workshop. Starts the panels and runs the frame loop. */
import {normalize} from '../actors/catalog.js';
import {palettes} from '../core/surface.js';
import {$, paintIcon, reducedMotion} from './dom.js';
import {state, changed} from './state.js';
import * as game from './game.js';
import * as preview from './preview.js';
import {redo, undo} from './history.js';
import {setPainting} from './pixel-editor.js';
import {keepAcrossReloads} from './host.js';
import './wardrobe.js';
import './files.js';

const LOGO = '...............eeeeee/.............eefee6e/...........eefffe6e/..........efffee66e/.........efffee66e/........efffee666e/.......efffee66ee/.......effee666e/......efee66ee/......eee66e/.....eee66e/....ee66e/...ee66/..ee6/.ee/.e/..eeeeeeeeeeeeee/...6666666666666';
const NUDGES = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -8], ArrowDown: [0, 8]};

paintIcon(LOGO, 21, 21, $('mark'));

$('palette').onchange = () => {
  state.palette = $('palette').value;
  changed();
};

window.addEventListener('keydown', ev => {
  if ($('exports').open || ['SELECT', 'INPUT'].includes(ev.target.tagName)) return;
  if (ev.key === 'Escape') game.room.quiet();
  if (ev.ctrlKey || ev.metaKey) {
    if (ev.key.toLowerCase() === 'z') {
      ev.preventDefault();
      if (ev.shiftKey) redo(); else undo();
    }
    return;
  }
  const nudge = NUDGES[ev.key];
  if (nudge) {
    ev.preventDefault();
    game.room.nudge(...nudge);
  }
  if (ev.code === 'Space' && ev.target.tagName !== 'BUTTON') {
    ev.preventDefault();
    preview.togglePlay();
  }
});

function restore(saved) {
  if (Array.isArray(saved?.actors) && saved.actors.length === state.actors.length) {
    state.actors = saved.actors.map(a => ({...normalize(a), ...(a.edits ? {edits: a.edits} : {})}));
    state.index = saved.index | 0;
    if (palettes[saved.palette]) state.palette = $('palette').value = saved.palette;
    if (typeof saved.line === 'string') $('line').value = saved.line;
  }
  changed();
}

let last = 0;
function loop(now) {
  const dt = Math.min(.1, (now - last) / 1000);
  last = now;
  if (!$('exports').open) {
    preview.tick(dt);
    game.tick(dt);
  }
  requestAnimationFrame(loop);
}

setPainting(false);
preview.play(!reducedMotion);
changed();
preview.render();
game.room.draw();
requestAnimationFrame(loop);
keepAcrossReloads(() => ({actors: state.actors, index: state.index, palette: state.palette, line: $('line').value}), restore);
