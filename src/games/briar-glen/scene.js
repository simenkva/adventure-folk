/* Briar Glen: the innkeeper has lost her key somewhere on the road. */
import {Surface} from '../../core/surface.js';
import {presets} from '../../actors/catalog.js';
import {scenery} from './scenery.js';
import {corvane, marta} from './portraits.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const keyIcon = new Surface(16, 9);
keyIcon.stamp(0, 0, '..0000........../.0feee0........./0fe00ee00000000./0ee00feffffffff0/0ee00eeeeeeeeee0/.0eee60000e0ee0./..0000...0e0ee0./.........000000.');

const cast = [
  {
    slot: 3, label: 'Corvane', x: 70, y: 153, dir: 1, recipe: presets[3], portrait: corvane,
    look: 'A white beard almost long enough to trip over.',
    take: 'I can walk, thank you.',
    talk: s => s.doorOpen ? 'Now that the door is open, I recommend the pear tart.'
      : s.keyTaken ? 'Try the inn door. Even magic has a keyhole.'
      : 'I saw something glint on the road below the bridge.',
  },
  {
    slot: 5, label: 'Marta', x: 231, y: 145, dir: 7, recipe: presets[5], portrait: marta,
    look: 'The innkeeper is searching her pockets.',
    take: 'I can walk, thank you.',
    talk: s => s.doorOpen ? 'Come in for supper. The first bowl is yours.'
      : s.keyTaken ? 'You found my key! Walk to the door and let us in.'
      : 'My key slipped off its ribbon by the river. Will you bring it back?',
  },
];

function takeKey(game, key) {
  game.approach(key, 12, () => game.act('pickup', {cue: {frame: 3, run() {
    game.state.keyTaken = true;
    game.give('brassKey');
    game.say('Brass key', 'A tiny tankard is engraved on the bow. Perhaps it fits the inn door.');
  }}}));
}

function tryDoor(game) {
  game.walkTo(247, 144, () => {
    game.player.dir = 3;
    game.act('reach', {done() {
      const inn = 'The Fox and Firkin';
      if (game.has('brassKey')) {
        game.state.doorOpen = true;
        game.remove('brassKey');
        game.say(inn, 'Click! The door swings open. A hot supper awaits you.');
      } else {
        game.say(inn, game.state.doorOpen ? 'The fire is burning brightly inside.'
          : 'Locked. Where could the innkeeper have dropped her key?');
      }
    }});
  });
}

// Hit boxes run w to either side of x, and h upwards from y. First match wins.
const props = [
  {
    label: 'brass key', x: 96, y: 170, w: 13, h: 14, visible: s => !s.keyTaken, use: takeKey,
    look: 'A small key, stamped with a foaming tankard.',
  },
  {
    label: 'inn door', x: 259, y: 137, w: 12, h: 46, use: tryDoor,
    look: s => s.doorOpen ? 'Open at last. Music spills out into the lane.' : 'The door bears a little brass lock.',
  },
  {label: 'sign', x: 195, y: 103, w: 12, h: 16, look: 'The Fox and Firkin. Warm beds, cold cider.'},
  {label: 'lantern', x: 65, y: 77, w: 9, h: 16, look: 'A firefly has taken the night shift.'},
  {label: 'castle', x: 124, y: 81, w: 26, h: 76, look: 'Starling Keep. The east tower is said to be a day older than the world.'},
  {label: 'bridge', x: 104, y: 119, w: 40, h: 32, look: 'The old bridge has survived three floods and a very heavy knight.'},
  {
    label: 'mushrooms', x: 28, y: 177, w: 17, h: 17,
    look: 'Bright caps. A fine place for a beetle to sit.',
    talk: 'No reply. The mushrooms are deep in thought.',
    take: 'Better leave them for the beetles.',
  },
  {label: 'river', x: 95, y: 136, w: 33, h: 18, look: 'A silver trout darts under the arch.'},
];

// The road narrows towards the river bank on the left and the inn on the right.
function walkable(x, y) {
  x = clamp(x, 31, 301);
  const far = x < 70 ? 157 : x < 130 ? 147 : x > 246 ? 145 : 139;
  const near = x < 62 || x > 274 ? 172 : 187;
  return {x, y: clamp(y, far, near)};
}

function drawBackdrop(img, {state, clock, tick, reducedMotion}) {
  if (!reducedMotion) {
    // Glints on the river
    for (let j = 0; j < 13; j++) {
      const x = 83 + (j * 17 + Math.floor(tick / 2)) % 34, y = 108 + (j * 7) % 17;
      if ([9, 11, 3].includes(img.get(x, y))) img.rect(x, y, 2 + ((tick + j) % 5), 1, j % 3 === 0 ? 15 : 11);
    }
    // Chimney smoke
    for (let j = 0; j < 3; j++) {
      const life = (tick + j * 6) % 18;
      const x = Math.round(286 - life * .7 + Math.sin(life * .35) * 3), y = 11 - life;
      img.rect(x, y, 2 + Math.round(life * .18), 1, life % 5 ? 7 : 15);
    }
    // Firefly in the lantern
    img.dot(62 + tick % 3, 72, 15);
    // The flag on the keep
    img.rect(128, 13, 9, 3, 11);
    img.path(4, 129, 13, 133, 14, 137, 13 + Math.round(Math.sin(clock * 4)));
    img.rect(129, 14, 5, 1, 12);
  }
  if (state.doorOpen) {
    img.oval(260, 100, 9, 10, 0);
    img.rect(251, 100, 19, 31, 0);
    img.rect(251, 101, 4, 30, 4);
    img.rect(256, 126, 14, 5, 6);
    img.rect(262, 116, 3, 5, 14);
  }
}

function drawItems(img, {state, tick}) {
  if (state.keyTaken) return;
  img.paste(keyIcon, 88, 162);
  if (tick % 13 < 4) img.stamp(89, 159, '..f../..f../fffff/..f../..f..');
}

export const briarGlen = {
  name: 'Briar Glen',
  look: 'A fine evening to lose something small and shiny.',
  start: {x: 150, y: 167, dir: 1},
  initialState: () => ({keyTaken: false, doorOpen: false}),
  items: {brassKey: {icon: keyIcon}},
  replies: {
    talkToNothing: 'Only the echoes answer.',
    takeNothing: 'There is nothing to take there.',
    talkToProp: 'It keeps its own counsel.',
    takeProp: 'That will not fit in a pocket.',
  },
  shadowInk: x => x < 73 ? 1 : 4,
  paint: scenery,
  cast, props, walkable, drawBackdrop, drawItems,
};
