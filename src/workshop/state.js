/* What the workshop is showing. Panels read this object directly. After a
   change that affects more than one panel, call changed() to refresh them all. */
import {ANIMS, presets} from '../actors/catalog.js';
import {celKey} from '../actors/actor-file.js';

export const state = {
  actors: presets.map(recipe => ({...recipe})),
  readings: presets.map(() => ({mood: 'neutral', intensity: 1})),
  index: 0,
  palette: 'Storybook',
  anim: 'walk',
  dir: 1,
  frame: 0,
};

export const recipe = () => state.actors[state.index];
export const performanceOf = () => state.readings[state.index];
export const currentCel = () => celKey(state.anim, state.dir, state.frame);
export const frameCount = () => ANIMS[state.anim].frames;

const listeners = [];
export const onChange = listener => { listeners.push(listener); };
export const changed = () => { for (const listener of listeners) listener(); };
