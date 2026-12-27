/* Undo and redo. Call commit() just before changing the current recipe. */
import {$} from './dom.js';
import {state, recipe, performanceOf, changed, onChange} from './state.js';
import {play} from './preview.js';

const LIMIT = 80;
let past = [], future = [];

function snapshot() {
  const {index, anim, dir, frame} = state;
  return {recipe: structuredClone(recipe()), performance: {...performanceOf()}, index, anim, dir, frame};
}

export function commit() {
  past.push(snapshot());
  if (past.length > LIMIT) past.shift();
  future = [];
  refresh();
}

function travel(from, to) {
  if (!from.length) return;
  to.push(snapshot());
  const {recipe: saved, performance, ...view} = from.pop();
  Object.assign(state, view);
  state.actors[state.index] = saved;
  state.readings[state.index] = performance;
  play(false);
  changed();
}

export const undo = () => travel(past, future);
export const redo = () => travel(future, past);

function refresh() {
  $('undo').disabled = !past.length;
  $('redo').disabled = !future.length;
}

$('undo').onclick = undo;
$('redo').onclick = redo;
onChange(refresh);
