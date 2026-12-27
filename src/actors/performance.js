/* Acting choices are transient. Clothing and temperament belong to the actor.
   Pick complete poses at each level so a held expression never flickers. */
import {STRIDE, ANIMS} from './catalog.js';

export const moods = ['neutral', 'afraid', 'angry'];

export function reading(options) {
  const {mood, intensity = 1} = options ?? {};
  const strength = Number.isFinite(intensity) ? Math.min(1, Math.max(0, intensity)) : 0;
  if (!strength || !moods.includes(mood) || mood === 'neutral') return {mood: 'neutral', intensity: 0};
  return {mood, intensity: strength};
}

// The robe has its own shorter steps. Keep the existing leg cels and stride
// for trousers, and change only their cadence.
export function gait(actor, options) {
  const {mood, intensity} = reading(options);
  const cautious = mood === 'afraid';
  const short = cautious && intensity >= .5 && actor.cut === 'Robe';
  const fps = ANIMS.walk.fps + (cautious ? -2 : mood === 'angry' ? 1 : 0) * intensity;
  return {fps, stride: short ? 20 : STRIDE, short};
}

export function pose(actor, options, anim, view) {
  const {mood, intensity} = reading(options);
  // Leave the hand and gaze targets of scripted interactions alone.
  if (!['stand', 'idle', 'walk', 'talk'].includes(anim)) return null;
  const timid = actor.temperament === 'Timid';
  if (!intensity && !timid) return null;
  const afraid = mood === 'afraid', strong = intensity >= .5;
  const headOn = view === 0 || view === 4;
  const lean = !intensity ? 0 : afraid ? (strong ? -2 : -1) : (strong && !timid ? 2 : 1);
  return {
    mood, afraid, strong,
    lean: headOn ? 0 : lean,
    headX: headOn ? (afraid ? -1 : 0) : Math.sign(lean),
    headY: Number(timid) + Number(afraid && strong),
    shoulder: afraid ? (strong ? -2 : -1) : timid ? -1 : 0,
    guard: afraid && (strong || timid),
    brace: !afraid && strong && !timid,
  };
}
