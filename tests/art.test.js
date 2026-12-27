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

test('rear diagonal reaches lift the sleeve beside the torso', () => {
  // Use a sleeve color distinct from the torso, cape and trim.
  const sleeve = 'Lagoon';
  const ink = dyes[sleeve][1];
  for (const actor of presets) for (const [dir, side] of [[3, 1], [5, -1]]) {
    for (let index = 1; index < ANIMS.reach.frames; index++) {
      const cel = frame({...actor, sleeve}, {dir, anim: 'reach', frame: index});
      const label = `${actor.name}, direction ${dir}, frame ${index + 1}`;
      let sleeveVisible = false;
      for (let y = TOP + 11; y <= TOP + 21; y++) {
        for (let x = -2; x <= 1; x++) assert.notEqual(cel.get(X + side * x, y), ink, label);
        for (let x = 3; x <= 12; x++) {
          if (cel.get(X + side * x, y) === ink) sleeveVisible = true;
        }
      }
      assert.ok(sleeveVisible, label);
    }
  }
});

test('Elin’s head-on reach raises the hand close to the shoulder', () => {
  const elin = presets[1];
  const handInk = skins[elin.skin][1];
  let previousY = Infinity;
  for (let index = 0; index <= 3; index++) {
    const cel = frame(elin, {dir: 0, anim: 'reach', frame: index});
    let handY = Infinity;
    for (let y = TOP + 10; y <= TOP + 26; y++) for (let x = X + 2; x < cel.w; x++) {
      if (cel.get(x, y) !== handInk) continue;
      assert.ok(x <= X + 8, `hand extends sideways in frame ${index + 1}`);
      handY = Math.min(handY, y);
    }
    assert.ok(handY < previousY, `hand rises in frame ${index + 1}`);
    previousY = handY;
  }
});

test('rear pickups bring the hand beside the hip at ground contact', () => {
  for (const actor of presets) for (const [dir, side] of [[3, 1], [4, 1], [5, -1]]) {
    const build = OPTIONS.build.indexOf(actor.build);
    const handX = X + side * (6 + build);
    for (const index of [3, 4]) {
      const cel = frame({...actor, skin: 'Peach', trim: 'Honey'}, {dir, anim: 'pickup', frame: index});
      assert.equal(cel.get(handX, TOP + 40), skins.Peach[1],
        `${actor.name}, direction ${dir}, frame ${index + 1}`);
    }
  }
});

test('Rowan’s sleeve stays visible at the open cape edge in the rear diagonal walk', () => {
  const rowan = presets[0];
  const sleeve = dyes[rowan.sleeve];
  for (const dir of [3, 5]) {
    // Follow the sleeve where it meets the doublet in frames 2, 3 and 4.
    const positions = [[1, 4, 16], [2, 5, 16], [3, 5, 16]];
    for (const [index, x, y] of positions) {
      const cel = frame(rowan, {dir, anim: 'walk', frame: index});
      assert.ok(sleeve.includes(cel.get(X + (dir === 3 ? x : -x), TOP + y)),
        `direction ${dir}, frame ${index + 1}`);
    }
  }
});

test('Elin presents the near sleeve on the side she is walking towards in rear diagonals', () => {
  const elin = presets.find(actor => actor.name === 'Elin');
  const highlight = dyes[elin.sleeve][2];
  for (const [dir, side] of [[3, 1], [5, -1]]) {
    for (const index of range(ANIMS.walk.frames)) {
      const cel = frame(elin, {dir, anim: 'walk', frame: index});
      const sleeveHasHighlight = offset =>
        [TOP + 10, TOP + 11, TOP + 12].some(y => cel.get(X + offset, y) === highlight);
      assert.ok(sleeveHasHighlight(side * 4), `direction ${dir}, frame ${index + 1}`);
      assert.ok(!sleeveHasHighlight(-side * 4), `direction ${dir}, frame ${index + 1}`);
    }
  }
});

test('Elin’s hands swing beside her hips in the back walk', () => {
  const elin = presets.find(actor => actor.name === 'Elin');
  const handInk = skins[elin.skin][1];
  for (const index of range(ANIMS.walk.frames)) {
    const cel = frame(elin, {dir: 4, anim: 'walk', frame: index});
    const hands = new Set();
    for (let y = TOP + 20; y <= TOP + 27; y++) {
      for (let x = 0; x < cel.w; x++) {
        if (cel.get(x, y) !== handInk) continue;
        assert.ok(Math.abs(x - X) >= 4, `hand crosses the back in frame ${index + 1}`);
        hands.add(Math.sign(x - X));
      }
    }
    assert.equal(hands.size, 2, `both hands visible in frame ${index + 1}`);
  }
});

test('rear diagonal talk gestures stay beside the back and clear of the cape', () => {
  for (const actor of presets) for (const [dir, side] of [[3, 1], [5, -1]]) {
    const rest = frame(actor, {dir, anim: 'talk', frame: 0});
    for (const index of [1, 2, 3, 4, 5, 6]) {
      const cel = frame(actor, {dir, anim: 'talk', frame: index});
      const label = `${actor.name}, direction ${dir}, frame ${index + 1}`;
      let palmVisible = false;
      for (let y = TOP + 13; y <= TOP + 21; y++) {
        for (let x = -2; x <= 1; x++) {
          assert.equal(cel.get(X + side * x, y), rest.get(X + side * x, y), label);
        }
        for (let x = 8; x <= 16; x++) {
          const px = X + side * x;
          if (cel.get(px, y) === skins[actor.skin][1] && rest.get(px, y) === 255) palmVisible = true;
        }
      }
      assert.ok(palmVisible, label);
    }
  }
});

test('rear Think poses raise the left elbow beside the torso', () => {
  // Lagoon makes the sleeve distinguishable from the torso and cape.
  const sleeve = 'Lagoon';
  const ink = dyes[sleeve][1];
  for (const actor of presets) for (const dir of [3, 4, 5]) {
    const rest = frame({...actor, sleeve}, {dir, anim: 'think', frame: 0});
    let elbowRaised = false;
    for (let index = 1; index < ANIMS.think.frames; index++) {
      const cel = frame({...actor, sleeve}, {dir, anim: 'think', frame: index});
      for (let y = TOP + 12; y <= TOP + 21; y++) {
        for (let x = -2; x <= 2; x++) {
          assert.notEqual(cel.get(X + x, y), ink, `${actor.name}, direction ${dir}, frame ${index + 1}`);
        }
        if (index === 2 && y <= TOP + 19) {
          for (let x = X - 10; x < X - 2; x++) {
            if (cel.get(x, y) !== rest.get(x, y)) elbowRaised = true;
          }
        }
      }
    }
    assert.ok(elbowRaised, `${actor.name}, direction ${dir}`);
  }
});

test('Elin keeps the right hand lowered through the front and profile Think views', () => {
  const elin = presets[1];
  const ink = skins[elin.skin][1];
  const belowWaist = (cel, min, max) => {
    let count = 0;
    for (let y = TOP + 21; y <= TOP + 27; y++) for (let x = X + min; x <= X + max; x++) {
      if (cel.get(x, y) === ink) count++;
    }
    return count;
  };
  for (const dir of [0, 1, 7, 2, 6]) {
    const rest = frame(elin, {dir, anim: 'think', frame: 0});
    const held = frame(elin, {dir, anim: 'think', frame: 2});
    const profile = dir === 2 || dir === 6;
    if (profile) {
      assert.ok(belowWaist(rest, -2, 2) > 0);
      assert.equal(belowWaist(held, -2, 2), dir === 2 ? belowWaist(rest, -2, 2) : 0);
    } else {
      assert.ok(belowWaist(rest, 2, 8) > 0);
      assert.equal(belowWaist(held, 2, 8), 0);
      assert.ok(belowWaist(rest, -8, -2) > 0);
      assert.equal(belowWaist(held, -8, -2), belowWaist(rest, -8, -2));
    }
  }
});

test('front-right Think shows the raised hand at the chin on frames 3 and 4', () => {
  for (const actor of presets) for (const index of [2, 3]) {
    const cel = frame(actor, {dir: 1, anim: 'think', frame: index});
    assert.equal(cel.get(X + 3, TOP + 10), skins[actor.skin][1], `${actor.name}, frame ${index + 1}`);
  }
});

test('Elin’s hand stays ahead of her elbow in the back-left Think gesture', () => {
  const elin = presets[1];
  const handInk = [skins[elin.skin][1]];
  const sleeveInks = dyes[elin.sleeve];
  const poses = [[14, 20], [8, 16], [8, 16], [11, 18], [16, 20]];
  for (const [index, [handY, elbowY]] of poses.entries()) {
    const cel = frame(elin, {dir: 5, anim: 'think', frame: index + 1});
    const leftEdge = (inks, rows) => {
      for (let x = 0; x < X; x++) {
        if (rows.some(y => inks.includes(cel.get(x, TOP + y)))) return x;
      }
      return Infinity;
    };
    const hand = leftEdge(handInk, [handY, handY + 1]);
    const elbow = leftEdge(sleeveInks, [elbowY - 1, elbowY, elbowY + 1]);
    assert.ok(Number.isFinite(elbow) && hand < elbow, `frame ${index + 2}`);
  }
});

test('Elin’s front-left Think forearm stays slim across the chest', () => {
  const elin = {...presets[1], sleeve: 'Lagoon'};
  const sleeveInks = dyes[elin.sleeve];
  for (const index of [2, 3]) {
    const cel = frame(elin, {dir: 7, anim: 'think', frame: index});
    for (let y = TOP + 15; y <= TOP + 17; y++) {
      const pixels = cel.data.slice(y * cel.w + X, y * cel.w + X + 8);
      assert.equal(pixels.filter(ink => sleeveInks.includes(ink)).length, 2,
        `frame ${index + 1}, row ${y}`);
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

test('Bram’s chest trim stays narrow as build and direction change', () => {
  const bram = presets.find(actor => actor.name === 'Bram');
  const gold = dyes[bram.trim][1];
  for (const build of OPTIONS.build) for (const dir of [0, 1, 7]) {
    const cel = frame({...bram, build}, {dir, anim: 'stand'});
    for (let y = TOP + 13; y <= TOP + 17; y++) {
      const row = cel.data.slice(y * cel.w, (y + 1) * cel.w);
      assert.equal(row.filter(ink => ink === gold).length, 1, `${build}, direction ${dir}, row ${y}`);
    }
  }
});

test('a sheet holds every cel once', () => {
  const {atlas, w, h, data} = sheet(presets[0]);
  assert.equal(Object.keys(atlas.frames).length, 8 * Object.values(ANIMS).reduce((n, a) => n + a.frames, 0));
  assert.equal(data.length, w * h * 4);
});

test('random actors repeat for the same seed', () => assert.deepEqual(random('x'), random('x')));
