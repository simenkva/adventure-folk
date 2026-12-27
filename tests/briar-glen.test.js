/* Plays the scene through the engine, with a stub for the canvas. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {presets, X, Y} from '../src/actors/catalog.js';
import {frame} from '../src/actors/figure.js';
import {createRoom} from '../src/engine/room.js';
import {briarGlen} from '../src/games/briar-glen/scene.js';

globalThis.ImageData ??= class { constructor(data, width, height) { Object.assign(this, {data, width, height}); } };

function start(slot = 0, performance) {
  const heard = [];
  const room = createRoom({
    canvas: {getContext: () => ({putImageData() {}})},
    scene: briarGlen,
    getPlayer: () => ({recipe: presets[slot], palette: 'Storybook', slot, performance}),
    narrate: (who, line, speaker) => { if (line) heard.push({who, line, speaker}); },
  });
  const wait = seconds => { for (let t = 0; t < seconds; t += .05) room.advance(.05); room.draw(); };
  const click = (x, y, verb) => { room.interact(x, y, verb); wait(12); return heard.at(-1); };
  return {room, wait, click, heard};
}
const KEY = [96, 165], DOOR = [259, 120], MARTA = [231, 130], CORVANE = [70, 140];

test('the key opens the inn', () => {
  const {room, click} = start();
  assert.match(click(...MARTA, 'Talk').line, /slipped off its ribbon/);
  assert.match(click(...DOOR, 'Walk').line, /^Locked/);
  assert.equal(click(...KEY, 'Take').who, 'Brass key');
  assert.deepEqual(room.inventory, ['brassKey']);
  assert.match(click(...MARTA, 'Talk').line, /You found my key/);
  assert.match(click(...DOOR, 'Take').line, /^Click!/);
  assert.deepEqual(room.inventory, []);
  assert.equal(room.state.doorOpen, true);
  assert.match(click(...CORVANE, 'Talk').line, /pear tart/);
});

test('walking away cancels picking up the key', () => {
  const {room, wait} = start();
  room.interact(...KEY, 'Take');
  while (room.player.anim !== 'pickup') room.advance(.05);
  room.interact(200, 180, 'Walk');
  wait(12);
  assert.equal(room.state.keyTaken, false);
});

test('reset puts everything back', () => {
  const {room, click} = start();
  click(...KEY, 'Take');
  room.reset();
  assert.deepEqual([room.inventory, room.state.keyTaken, room.player.x], [[], false, briarGlen.start.x]);
});

test('a cast member leaves while the player wears their costume', () => {
  assert.equal(start(3).room.hit(...CORVANE)?.label, undefined);
  assert.equal(start(0).room.hit(...CORVANE).label, 'Corvane');
});

test('walk targets stay on the road', () => {
  for (let x = -20; x < 340; x += 10) for (let y = 0; y < 200; y += 10) {
    const p = briarGlen.walkable(x, y);
    assert.deepEqual(briarGlen.walkable(p.x, p.y), p);
  }
});

test('Corvane advances one stride per cycle and keeps the supporting boot planted', () => {
  for (const [mood, stride, fps] of [['neutral', 28, 9], ['afraid', 20, 7], ['angry', 28, 10]]) {
    const {room} = start(3, {mood});
    const x = room.player.x;
    room.interact(x + 72, room.player.y, 'Walk');
    for (let f = 0; f < 8; f++) {
      assert.ok(Math.abs(room.player.phase - f) < 1e-8);
      // The lifted boot clears the ground during the three passing cels.
      if (f % 4 !== 0) {
        const cel = frame(presets[3], {dir: 2, anim: 'walk', frame: f, mood});
        const heel = cel.data.slice(Y*cel.w, (Y+1)*cel.w).indexOf(0);
        const contact = Math.round(room.player.x) + heel - X + 2;
        const target = x + (f < 4 ? 1 : 3) * stride / 4;
        assert.ok(Math.abs(contact - target) <= 1, mood + ' cel ' + f);
      }
      room.advance(1 / fps);
    }
    assert.ok(Math.abs(room.player.x - x - stride) < 1e-8);
  }
});
