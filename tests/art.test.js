import test from 'node:test';
import assert from 'node:assert/strict';
import {ANIMS, OPTIONS, TOP, X, dyes, presets, random, skins} from '../src/actors/catalog.js';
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

test('both arms stay behind the cape throughout the rear walk cycle', () => {
  for (const actor of presets.filter(c => c.cape !== 'None')) {
    const cloth = dyes[actor.trim];
    for (const dir of [3, 4, 5]) for (const f of range(ANIMS.walk.frames)) {
      const cel = frame(actor, {dir, anim: 'walk', frame: f});
      // Sample the panel where the forearm crosses, clear of the moving hem.
      for (let y = 15; y <= 21; y++) for (let x = 0; x <= 3; x++) {
        const ink = cel.get(X + (dir === 5 ? x : -x), TOP + y);
        assert.ok(cloth.includes(ink), [actor.name, dir, f, x, y].join(' '));
      }
    }
  }
});

test('a change of sleeve keeps the reaching fingertips on target', () => {
  // Contact cel, measured from the ground pivot horizontally and crown vertically.
  for (const cut of OPTIONS.cut) for (const build of OPTIONS.build) {
    const actor = {...presets[0], cut, build};
    const diagonal = {Fine: 15, Medium: 14, Broad: 13}[build];
    for (const [dir, x] of [[1, diagonal], [2, 18], [3, diagonal], [5, -diagonal], [6, -18], [7, -diagonal]]) {
      const cel = frame(actor, {anim: 'reach', dir, frame: 3});
      assert.equal(cel.get(X + x, TOP + 11), skins[actor.skin][1], [cut, build, dir].join(' '));
      assert.equal(cel.get(X + x + Math.sign(x), TOP + 11), 0);
    }
  }
});

test('changing outfits leaves the neutral face intact', () => {
  for (const actor of presets) for (const dir of [0, 1, 2, 6, 7]) {
    const head = cut => {
      const cel = frame({...actor, cut}, {anim: 'stand', dir});
      return cel.data.slice(0, (TOP + 8) * cel.w);
    };
    const expected = head(actor.cut);
    for (const cut of OPTIONS.cut) assert.deepEqual(head(cut), expected, [actor.name, cut, dir].join(' '));
  }
});

test('a sheet holds every cel once', () => {
  const {atlas, w, h, data} = sheet(presets[0]);
  assert.equal(Object.keys(atlas.frames).length, 8 * Object.values(ANIMS).reduce((n, a) => n + a.frames, 0));
  assert.equal(data.length, w * h * 4);
});

test('random actors repeat for the same seed', () => assert.deepEqual(random('x'), random('x')));
