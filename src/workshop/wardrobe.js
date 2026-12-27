/* Name, costume and dye fields for the current actor. */
import {OPTIONS, random} from '../actors/catalog.js';
import {$, option} from './dom.js';
import {state, recipe, changed, onChange} from './state.js';
import {commit} from './history.js';
import {showName} from './cast.js';

const FIELDS = {cut: 'Outfit', build: 'Build', hair: 'Hair', hairColor: 'Hair dye', hat: 'Hat', beard: 'Beard', skin: 'Skin', cape: 'Cape', cloth: 'Cloth', sleeve: 'Sleeves', legs: 'Legs', trim: 'Trim'};

for (const [key, title] of Object.entries(FIELDS)) {
  const label = document.createElement('label'), select = document.createElement('select');
  label.textContent = title;
  select.id = 'field-' + key;
  select.append(...OPTIONS[key].map(value => option(value, value)));
  select.onchange = () => {
    commit();
    recipe()[key] = select.value;
    changed();
  };
  label.append(select);
  $('costume').append(label);
}

// One undo step covers everything typed in a single visit to the name field.
let firstKey = false;
$('name').onfocus = () => { firstKey = true; };
$('name').oninput = () => {
  if (firstKey) commit();
  firstKey = false;
  recipe().name = $('name').value;
  showName();
};
$('name').onblur = () => {
  recipe().name = $('name').value = recipe().name.trim() || 'Traveler';
  showName();
};

$('shuffle').onclick = () => {
  commit();
  state.actors[state.index] = random();
  changed();
};

$('temperament').onchange = () => {
  commit();
  recipe().temperament = $('temperament').value;
  changed();
};

onChange(() => {
  $('temperament').value = recipe().temperament;
  $('name').value = recipe().name;
  for (const key of Object.keys(FIELDS)) $('field-' + key).value = recipe()[key];
});
