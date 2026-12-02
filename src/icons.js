const paths = {
  water: "<path d='M12 3c-3 5-7 8-7 12a7 7 0 0 0 14 0c0-4-4-7-7-12Z'/>",
  pause: "<path d='M9 5v14m6-14v14'/>",
  play: "<path d='m8 5 12 7-12 7Z'/>",
  up: "<path d='M12 19V5m-6 6 6-6 6 6'/>",
  arrow: "<path d='M5 12h14m-6-6 6 6-6 6'/>",
  diagonal: "<path d='M6 18 18 6M8 6h10v10'/>",
  map: "<path d='m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15'/>",
  pin: "<path d='M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z'/><circle cx='12' cy='10' r='2.5'/>",
  heart:
    "<path d='M20.8 4.6a5.6 5.6 0 0 0-8 0l-.8.9-.8-.9a5.6 5.6 0 0 0-8 0 5.9 5.9 0 0 0 0 8.3L12 22l8.8-9.1a5.9 5.9 0 0 0 0-8.3Z'/>",
  book: "<path d='M4 4h6a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H4zm16 0h-6a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h5z'/>",
  leaf: "<path d='M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16ZM5 19 15 9'/>",
  users:
    "<circle cx='9' cy='8' r='3'/><path d='M2 20v-2a7 7 0 0 1 14 0v2M17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v1'/>",
  search: "<circle cx='10.5' cy='10.5' r='6.5'/><path d='m16 16 5 5'/>",
  check: "<path d='m5 12 4 4L19 6'/>",
  shield: "<path d='m12 3 8 3v6c0 6-8 9-8 9s-8-3-8-9V6Z'/><path d='m8 12 3 3 5-6'/>",
  calendar: "<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M7 2v6m10-6v6M3 10h18'/>",
  audio: "<path d='M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6m2-9a8 8 0 0 1 0 12'/>",
  image:
    "<rect x='3' y='3' width='18' height='18' rx='3'/><circle cx='8' cy='8' r='2'/><path d='m3 18 6-6 4 4 3-3 5 5'/>",
  copy: "<rect x='8' y='8' width='12' height='13' rx='2'/><path d='M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3'/>",
  download: "<path d='M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4'/>",
  share:
    "<circle cx='18' cy='5' r='3'/><circle cx='6' cy='12' r='3'/><circle cx='18' cy='19' r='3'/><path d='m9 11 6-4m-6 6 6 4'/>",
  plus: "<path d='M12 5v14M5 12h14'/>",
  chevron: "<path d='m9 18 6-6-6-6'/>",
  award: "<circle cx='12' cy='8' r='5'/><path d='m8 12-2 9 6-3 6 3-2-9'/>",
  trash: "<path d='M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'/>",
};
export function icon(name, cls = '') {
  return (
    '<svg class="icon ' +
    cls +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (paths[name] || paths.arrow) +
    '</svg>'
  );
}
