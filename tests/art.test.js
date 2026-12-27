import test from 'node:test';
import assert from 'node:assert/strict';
import {ANIMS, OPTIONS, presets, random} from '../src/actors/catalog.js';
import {frame} from '../src/actors/figure.js';
import {portrait} from '../src/actors/portrait.js';
import {sheet} from '../src/actors/sheet.js';
import {corvane, marta} from '../src/games/briar-glen/portraits.js';
import {scenery} from '../src/games/briar-glen/scenery.js';
import {hash, matchesGolden} from './golden.js';

const range = n => [...Array(n).keys()];

// The presets, plus one actor for every wardrobe option.
const wardrobe = Object.fromEntries([
  ...presets.map(p => [p.name, p]),
  ...Object.entries(OPTIONS).flatMap(([key, values]) =>
    values.map(value => [`${key}=${value}`, {...presets[1], [key]: value}])),
]);

test('figures', () => {
  const cels = recipe => Object.keys(ANIMS).flatMap(anim => range(8).flatMap(dir =>
    range(ANIMS[anim].frames).map(f => frame(recipe, {anim, dir, frame: f}))));
  matchesGolden('figures', Object.fromEntries(
    Object.entries(wardrobe).map(([name, recipe]) => [name, hash(...cels(recipe))])));
});

test('portraits', () => {
  const cels = draw => hash(...range(32).map(i => draw(i - 1)));
  matchesGolden('portraits', {
    'corvane (scene)': cels(corvane), 'marta (scene)': cels(marta),
    ...Object.fromEntries(Object.entries(wardrobe).map(([name, r]) => [name, cels(f => portrait(r, f))])),
  });
});

test('Briar Glen scenery', () => {
  const {back, front} = scenery();
  matchesGolden('scenery', {back: hash(back), front: hash(front)});
});

test('pixel edits override the painted cel', () => {
  const recipe = {...presets[0], edits: {'walk-1-3': {0: 9}}};
  assert.equal(frame(recipe, {anim: 'walk', dir: 1, frame: 3}).get(0, 0), 9);
  assert.equal(frame(recipe, {anim: 'walk', dir: 1, frame: 4}).get(0, 0), 255);
});

test('a sheet holds every cel once', () => {
  const {atlas, w, h, data} = sheet(presets[0]);
  assert.equal(Object.keys(atlas.frames).length, 8 * Object.values(ANIMS).reduce((n, a) => n + a.frames, 0));
  assert.equal(data.length, w * h * 4);
});

test('random actors repeat for the same seed', () => assert.deepEqual(random('x'), random('x')));
