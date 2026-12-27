/* Small DOM and canvas helpers. */
import {Surface} from '../core/surface.js';

export const $ = id => document.getElementById(id);
export const $$ = selector => [...document.querySelectorAll(selector)];
export const setText = (id, text) => { $(id).textContent = text; };
export const setPressed = (el, on) => el.setAttribute('aria-pressed', String(on));
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function option(value, label) {
  const o = document.createElement('option');
  o.value = value;
  o.textContent = label;
  return o;
}

// Paint a Surface, or a finished {w, h, data} image, at its natural size.
export function paint(canvas, image, palette) {
  canvas.width = image.w;
  canvas.height = image.h;
  const data = image instanceof Surface ? image.pixels(palette) : image.data;
  canvas.getContext('2d').putImageData(new ImageData(data, image.w, image.h), 0, 0);
}

export function paintIcon(rows, w, h, canvas = document.createElement('canvas')) {
  const icon = new Surface(w, h);
  icon.stamp(0, 0, rows);
  paint(canvas, icon, 'Storybook');
  return canvas;
}

// Pointer position in cells of a w × h grid stretched over the canvas.
export function pointerCell(ev, canvas, w, h) {
  const box = canvas.getBoundingClientRect();
  return [
    Math.floor((ev.clientX - box.left) / box.width * w),
    Math.floor((ev.clientY - box.top) / box.height * h),
  ];
}
