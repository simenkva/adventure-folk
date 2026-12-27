/* A playable room. It knows how to walk, point, talk, animate and draw, and
   nothing about any particular place: that all comes from a scene object.
   docs/scenes.md describes the scene format. Input coordinates and movement
   stay in game pixels. */
import {Surface} from '../core/surface.js';
import {ANIMS, X, Y} from '../actors/catalog.js';
import {gait} from '../actors/performance.js';
import {frame} from '../actors/figure.js';

const DEPTH = 1.75;       // vertical distance counts for more, as the floor recedes
const PLAYER = 'player';

const resolve = (value, state) => typeof value === 'function' ? value(state) : value;

/* getPlayer() returns {recipe, palette, slot, performance?}. A cast member with the same slot
   leaves the scene while the player is wearing their costume.
   narrate(who, line, speaker) shows a line; an empty line clears it. speaker is
   'player', a cast member, or null for the narrator. */
export function createRoom({canvas, scene, getPlayer, narrate, reducedMotion = false}) {
  const ctx = canvas.getContext('2d');
  const {back, front} = scene.paint();
  const player = {...scene.start, phase: 0, anim: 'idle'};
  const cast = scene.cast.map(member => ({...member}));
  const props = scene.props;

  let state = scene.initialState(), inventory = [];
  let clock = 0;
  let target = null, onArrival = null;  // where the player is walking, and why
  let cue = null, onDone = null;        // callbacks tied to the current animation
  let speaking = null, speechStart = 0, speechLength = 0;

  // ---- Speech ----

  function say(who, line, speaker = null) {
    speaking = speaker;
    speechStart = clock;
    speechLength = Math.max(1.4, Math.min(5, line.length / 15));
    narrate(who, line, speaker === player ? PLAYER : speaker);
  }

  function quiet() {
    if (speaking === player && player.anim === 'talk') stand();
    narrate('', '', null);
    speaking = null;
  }

  // Keep the portrait and the figure on the same speech cel. Once the line
  // ends the portrait rests, with occasional one-frame blinks.
  function speechFrame() {
    const elapsed = clock - speechStart;
    if (reducedMotion || !speaking) return 0;
    if (elapsed >= speechLength) return (elapsed - speechLength + .9) % 4 < .14 ? -1 : 0;
    return Math.floor(elapsed * ANIMS.talk.fps);
  }

  // The player stops, turns towards us and says a line of their own.
  function speak(line) {
    quiet();
    halt();
    if (![0, 1, 7].includes(player.dir)) player.dir = player.dir > 4 ? 7 : 1;
    say(getPlayer().recipe.name, line, player);
    act('talk');
  }

  // ---- Movement and animation ----

  function stand() { player.phase = 0; player.anim = 'idle'; cue = null; }

  function halt() { target = onArrival = cue = onDone = null; }

  // Play an animation once. cue is {frame, run}: run fires when that frame is
  // reached. done fires after the last frame. Walking away cancels both.
  function act(anim, {cue: nextCue = null, done = null} = {}) {
    player.anim = anim;
    player.phase = 0;
    cue = nextCue;
    onDone = done;
  }

  function walkTo(x, y, arrived = null) {
    quiet();
    cue = onDone = null;
    target = scene.walkable(x, y);
    onArrival = arrived;
    if (player.anim !== 'walk') act('walk');
  }

  // Which side of a thing the player is on: -1 left, 1 right.
  const sideOf = thing => player.x < thing.x ? -1 : 1;

  // Walk up beside a thing, then face it.
  function approach(thing, gap, arrived, dy = 0) {
    const side = sideOf(thing);
    walkTo(thing.x + side * gap, thing.y + dy, () => {
      player.dir = side < 0 ? 2 : 6;
      arrived(side);
    });
  }

  // ---- Pointing and verbs ----

  const present = () => cast.filter(member => member.slot !== getPlayer().slot);

  function hit(x, y) {
    return present().find(n => Math.abs(x - n.x) < 12 && y > n.y - 49 && y <= n.y + 2)
      ?? props.find(p => (!p.visible || p.visible(state)) &&
        Math.abs(x - p.x) <= p.w && y >= p.y - p.h && y < p.y + 3);
  }

  function interact(x, y, verb) {
    const thing = hit(x, y);
    quiet();
    if (verb === 'Look') {
      halt();
      act('think');
      say(thing?.label ?? scene.name, resolve((thing ?? scene).look, state));
    } else if (!thing) {
      if (verb === 'Walk') walkTo(x, y);
      else say(scene.name, verb === 'Talk' ? scene.replies.talkToNothing : scene.replies.takeNothing);
    } else if (cast.includes(thing)) {
      meet(thing, verb);
    } else {
      handle(thing, verb, x, y);
    }
  }

  function meet(member, verb) {
    approach(member, 26, side => {
      member.dir = side < 0 ? 7 : 1;
      if (verb === 'Take') act('reach');
      say(member.label, resolve(verb === 'Take' ? member.take : member.talk, state), member);
    }, 2);
  }

  function handle(prop, verb, x, y) {
    if (verb === 'Talk') say(scene.name, resolve(prop.talk ?? scene.replies.talkToProp, state));
    else if (prop.use) prop.use(game, prop);
    else if (verb === 'Take') say(prop.label, resolve(prop.take ?? scene.replies.takeProp, state));
    else walkTo(x, y, () => { player.dir = 4; say(prop.label, resolve(prop.look, state)); });
  }

  // What a prop's use(game, prop) script may touch.
  const game = {
    get state() { return state; },
    player, say, act, walkTo, approach,
    has: item => inventory.includes(item),
    give: item => { if (!inventory.includes(item)) inventory.push(item); },
    remove: item => { inventory = inventory.filter(i => i !== item); },
  };

  // ---- Time ----

  function advance(dt) {
    clock += dt;
    if (target) walk(dt); else animate(dt);
  }

  function walk(dt) {
    const dx = target.x - player.x, dy = (target.y - player.y) * DEPTH;
    const {recipe, performance} = getPlayer();
    const {stride, fps} = gait(recipe, performance);
    const distance = Math.hypot(dx, dy), step = Math.min(distance, dt * stride * fps / ANIMS.walk.frames);
    if (distance > 0) {
      player.dir = (Math.round(Math.atan2(dx, dy) / (Math.PI / 4)) + 8) % 8;
      player.x += dx / distance * step;
      player.y += dy / distance * step / DEPTH;
      player.phase += step * ANIMS.walk.frames / stride;
    }
    if (distance <= step + .01) {
      const arrived = onArrival;
      target = onArrival = null;
      stand();
      arrived?.();
    }
  }

  function animate(dt) {
    const {anim} = player, info = ANIMS[anim];
    player.phase += dt * info.fps;
    if (anim === 'talk') {
      if (clock - speechStart >= speechLength) stand();
      else player.phase = speechFrame();
    }
    if (cue && player.phase >= cue.frame) {
      const {run} = cue;
      cue = null;
      run();
    }
    if (['pickup', 'reach', 'think'].includes(anim) && player.phase >= info.frames) {
      const done = onDone;
      onDone = null;
      stand();
      done?.();
    }
  }

  // ---- Drawing ----

  function draw() {
    const {recipe, palette, performance} = getPlayer(), img = back.copy();
    const view = {state, clock, reducedMotion, tick: reducedMotion ? 0 : Math.floor(clock * 6)};
    scene.drawBackdrop?.(img, view);
    if (target) {
      const x = Math.round(target.x), y = Math.round(target.y);
      img.path(15, x - 3, y, x, y + 1, x + 3, y);
      img.dot(x, y - 2, 14);
    }
    scene.drawItems?.(img, view);
    for (const who of present().concat(player).sort((a, b) => a.y - b.y)) {
      drawActor(img, who, who === player ? recipe : who.recipe, who === player ? performance : who.performance);
    }
    img.paste(front, 0, 0);
    inventory.forEach((item, i) => drawSlot(img, 4 + i * 24, scene.items[item].icon));
    ctx.putImageData(new ImageData(img.pixels(palette), img.w, img.h), 0, 0);
  }

  function drawActor(img, who, recipe, performance) {
    const x = Math.round(who.x), y = Math.round(who.y);
    let anim = who.anim, phase = who.phase;
    if (who !== player) {
      const talking = who === speaking && !reducedMotion && clock - speechStart < speechLength;
      anim = talking ? 'talk' : 'idle';
      // The slot number keeps idle actors out of step with each other.
      phase = talking ? speechFrame() : clock * ANIMS.idle.fps + who.slot;
    }
    const f = reducedMotion && anim === 'idle' ? 0 : Math.floor(phase) % ANIMS[anim].frames;
    const cel = frame(recipe, {...performance, dir: who.dir, anim, frame: f});
    img.oval(x + 1, y, 10, 1, scene.shadowInk(x, y));
    img.paste(cel, x - X, y - Y);
  }

  function drawSlot(img, x, icon) {
    img.rect(x, 4, 22, 15, 0);
    img.rect(x + 1, 5, 20, 13, 14);
    img.rect(x + 2, 6, 18, 11, 1);
    img.paste(icon, x + 3, 8);
  }

  function reset() {
    stand();
    quiet();
    halt();
    state = scene.initialState();
    inventory = [];
    Object.assign(player, scene.start);
    cast.forEach((member, i) => Object.assign(member, scene.cast[i]));
  }

  const nudge = (dx, dy) => walkTo((target?.x ?? player.x) + dx, (target?.y ?? player.y) + dy);

  return {
    advance, draw, speechFrame, speak, interact, hit, quiet, reset, nudge, player,
    get state() { return state; },
    get inventory() { return [...inventory]; },
  };
}
