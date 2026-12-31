/* The fixed parts of index.html, and two small helpers */
export const $ = (s, el = document) => el.querySelector(s);
export const still = matchMedia('(prefers-reduced-motion: reduce)');
export const root = document.documentElement, page = $('#page'), site = $('#site'), view = $('#view'), info = $('#info');
