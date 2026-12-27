import test from 'node:test';
import assert from 'node:assert/strict';
import {presets} from '../src/actors/catalog.js';
import {parseActorFile, slug, toActorFile} from '../src/actors/actor-file.js';

test('a saved actor loads back unchanged', () => {
  const recipe = {...presets[2], edits: {'walk-1-3': {7: 12, 8: 255}}};
  assert.deepEqual(parseActorFile(JSON.stringify(toActorFile(recipe, 'EGA'))), {recipe, palette: 'EGA'});
});

test('malformed values are dropped', () => {
  const edits = {'walk-1-3': {7: 12, 8: 99, x: 1, 9999: 1}, 'walk-9-3': {1: 1}, 'fly-1-1': {1: 1}};
  const {recipe} = parseActorFile(JSON.stringify({...presets[0], hat: 'Bucket', edits}));
  assert.equal(recipe.hat, 'None');
  assert.deepEqual(recipe.edits, {'walk-1-3': {7: 12}});
});

test('other files are refused', () => {
  for (const text of ['{}', 'null', 'not json', '{"cut":"Spacesuit"}']) assert.throws(() => parseActorFile(text));
});

test('names become file names', () => {
  assert.equal(slug('Old Tom!'), 'old-tom');
  assert.equal(slug('✦'), 'folk');
});
