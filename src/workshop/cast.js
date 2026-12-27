/* The row of actors under the scene. */
import {frame as figure} from '../actors/figure.js';
import {$, paint, setPressed} from './dom.js';
import {state, recipe, changed, onChange} from './state.js';
import {room} from './game.js';

export function renderCast() {
  $('cast').replaceChildren(...state.actors.map((actor, i) => {
    const button = document.createElement('button');
    const canvas = document.createElement('canvas'), caption = document.createElement('span');
    paint(canvas, figure(actor, {dir: 1, anim: 'stand'}), state.palette);
    caption.textContent = button.title = actor.name;
    button.append(canvas, caption);
    setPressed(button, state.index === i);
    button.onclick = () => {
      state.index = i;
      state.frame = 0;
      room.quiet();
      changed();
    };
    return button;
  }));
}

// Follow the name field without redrawing the row.
export function showName() {
  const button = $('cast').children[state.index];
  button.title = button.lastElementChild.textContent = recipe().name;
}

onChange(renderCast);
