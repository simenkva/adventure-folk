import test from 'node:test';
import assert from 'node:assert/strict';
import {ANIMS, presets, Y} from '../src/actors/catalog.js';
import {frame} from '../src/actors/figure.js';
import {portrait} from '../src/actors/portrait.js';
import {sheet} from '../src/actors/sheet.js';
import {parseActorFile, toActorFile} from '../src/actors/actor-file.js';
import {moods} from '../src/actors/performance.js';
import {hash} from './golden.js';

const corvane = presets[3];
const directions = [0, 1, 2, 3, 4, 5, 6, 7];

test('all three readings have distinct standing silhouettes and identical feet in every direction', () => {
  for (const dir of directions) {
    const poses = moods.map(mood => frame(corvane, {dir, mood}));
    const silhouettes = poses.map(s => s.data.map(ink => Number(ink !== 255)).join(''));
    assert.equal(new Set(silhouettes).size, 3, 'direction ' + dir);
    for (const s of poses) assert.deepEqual(s.data.slice((Y-3)*s.w), poses[0].data.slice((Y-3)*s.w));
  }
});

test('zero intensity restores the usual performance for each temperament', () => {
  for (const temperament of ['Reserved', 'Timid']) {
    const actor = {...corvane, temperament};
    for (const anim of ['stand','idle','walk','talk']) for (const dir of directions) {
      const options = {anim, dir, frame: 4};
      for (const mood of ['afraid','angry']) {
        assert.deepEqual(frame(actor, {...options, mood, intensity: 0}), frame(actor, options));
      }
    }
    assert.deepEqual(portrait(actor, 3, {mood: 'angry', intensity: 0}), portrait(actor, 3));
  }
});

test('a mood keeps scripted gestures intact and pixel retouches on top', () => {
  const edited = {...corvane, edits: {'walk-7-2': {0: 10, 1: 255}}};
  for (const mood of moods) {
    const output = frame(edited, {mood, anim:'walk', dir:7, frame:2});
    assert.equal(output.get(0,0), 10);
    for (const anim of ['pickup','reach','think']) {
      const options = {anim, dir: 3, frame: 3};
      assert.deepEqual(frame(corvane, {...options, mood}), frame(corvane, options));
    }
  }
});

test('actor files keep temperament while only the atlas records the current reading', () => {
  const {temperament, ...legacy} = corvane;
  assert.equal(parseActorFile(JSON.stringify(legacy)).recipe.temperament, 'Reserved');
  const actor = {...corvane, temperament:'Timid'};
  const performance = {mood:'afraid', intensity:.75};
  const {atlas} = sheet(actor, {performance});
  const load = data => parseActorFile(JSON.stringify(data));
  assert.deepEqual(load(toActorFile(actor, 'Storybook')), {recipe:actor, palette:'Storybook'});
  assert.deepEqual(load(atlas), {recipe:actor, palette:'Storybook', performance});
  assert.equal(atlas.meta.stride, 20);
  assert.equal(atlas.meta.fps.walk, 7.5);
  assert.deepEqual(atlas.frames, sheet(corvane).atlas.frames);
});

test('Corvane stays in palette and each acting loop returns to its starting cel', () => {
  for (const mood of ['afraid','angry']) for (const anim of ['idle','walk','talk']) {
    for (const dir of directions) {
      const draw = f => frame(corvane, {dir, anim, mood, frame:f});
      const count = ANIMS[anim].frames;
      for (let f=0; f<count; f++) {
        const cel = draw(f);
        assert.ok(cel.data.every(i => i < 16 || i === 255));
        assert.ok(cel.data.slice(Y*cel.w).some(i => i !== 255));
      }
      assert.deepEqual(draw(count), draw(0));
      assert.notEqual(hash(draw(0)), hash(frame(corvane,{dir,anim})));
    }
  }
});
