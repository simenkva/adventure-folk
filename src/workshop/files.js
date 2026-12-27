/* Open, save and export. */
import {W, H} from '../actors/catalog.js';
import {frame as figure} from '../actors/figure.js';
import {sheet} from '../actors/sheet.js';
import {parseActorFile, slug, toActorFile} from '../actors/actor-file.js';
import {$, paint, setText} from './dom.js';
import {state, recipe, performanceOf, currentCel, changed} from './state.js';
import {commit} from './history.js';
import {play} from './preview.js';
import {save, saveJSON} from './host.js';

const fileName = () => slug(recipe().name);
let atlas = null;

$('save').onclick = () => saveJSON(toActorFile(recipe(), state.palette), fileName() + '.actor.json');
$('open').onclick = () => $('load').click();
$('load').onchange = async ev => {
  const file = ev.target.files[0];
  if (!file) return;
  try {
    const loaded = parseActorFile(await file.text());
    commit();
    state.actors[state.index] = loaded.recipe;
    state.readings[state.index] = loaded.performance ?? {mood: 'neutral', intensity: 1};
    state.palette = $('palette').value = loaded.palette;
    changed();
    setText('note', 'Opened ' + loaded.recipe.name + '. Undo restores the previous actor.');
  } catch {
    setText('note', 'Choose a 2D actor or atlas JSON file from this workshop.');
  }
  ev.target.value = '';
};

$('export').onclick = () => {
  play(false);
  const image = sheet(recipe(), {palette: state.palette, performance: performanceOf()});
  atlas = image.atlas;
  atlas.meta.image = fileName() + '.png';
  paint($('preview'), image);
  setText('description', `${recipe().name} · ${atlas.meta.performance?.mood ?? 'neutral'} · ${Object.keys(atlas.frames).length} frames · 8 directions · ${state.palette}`);
  setText('info', `${image.w} × ${image.h} sheet. Each frame is ${W} × ${H} pixels with a transparent background. The atlas includes pivots, playback rates and the actor recipe.`);
  $('exports').showModal();
};
$('close').onclick = () => $('exports').close();
$('png').onclick = () => $('preview').toBlob(blob => save(blob, atlas.meta.image), 'image/png');
$('json').onclick = () => saveJSON(atlas, fileName() + '.json');
$('single').onclick = () => {
  const canvas = document.createElement('canvas'), {anim, dir, frame} = state;
  paint(canvas, figure(recipe(), {...performanceOf(), anim, dir, frame}), state.palette);
  const name = `${fileName()}-${currentCel()}.png`;
  canvas.toBlob(blob => save(blob, name), 'image/png');
};
