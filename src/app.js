import { profiles, places } from './data/catalog.js';
import { quiz, checklist } from './data/learning.js';
import {
  read,
  write,
  legacy,
  escapeHtml as e,
  safeUrl,
  searchProfiles,
  calculateQuiz,
  uniqueToggle,
  validateCustom,
} from './state.js';
import * as view from './view.js';
import { journey, journeySlides, sections as journeySections } from './journey.js';
import { icon } from './icons.js';
const $ = (s, root = document) => root.querySelector(s);
const app = $('#app'),
  dialog = $('#detail-dialog'),
  dialogContent = $('#dialog-content');
const isArray = Array.isArray,
  strings = (a) => isArray(a) && a.every((x) => typeof x === 'string');
const legacyCustom = legacy('gajaCustomProfiles')
  .filter((p) => p && validateCustom(p.name, p.desc, p.image || ''))
  .map((p, i) => ({
    id: 'local-legacy-' + i,
    name: p.name,
    category: 'custom',
    type: 'Personal profile',
    era: 'Personal notes',
    theme: 'Local collection',
    note: 'User-created',
    short: p.desc,
    desc: p.desc,
    extra: 'Stored only on your device.',
    image: safeUrl(p.image) || view.fallback,
    tags: [p.name],
    representative: true,
  }));
const normalizeCustom = (p) => ({
  id: p.id,
  name: p.name,
  category: 'custom',
  type: 'Personal profile',
  era: 'Personal notes',
  theme: 'Local collection',
  note: 'User-created',
  short: p.desc,
  desc: p.desc,
  extra: 'Stored only on this device.',
  image: safeUrl(p.image) || view.fallback,
  tags: [p.name],
  representative: true,
});
const storedCustom = read('custom', legacyCustom, isArray)
  .filter(
    (p) =>
      p &&
      typeof p.id === 'string' &&
      p.id.startsWith('local-') &&
      validateCustom(
        p.name,
        p.desc,
        typeof p.image === 'string' && p.image.startsWith('./assets/') ? '' : p.image || '',
      ),
  )
  .map(normalizeCustom);
const legacySaved = legacy('gajaFavorites');
const initialSaved = [...profiles, ...storedCustom]
  .filter((p) => legacySaved.includes(p.name))
  .map((p) => p.id);
const validQuiz = (q) =>
  q &&
  Number.isInteger(q.index) &&
  q.index >= 0 &&
  q.index <= quiz.length &&
  isArray(q.answers) &&
  q.answers.length <= quiz.length &&
  q.answers.every((v, i) => Number.isInteger(v) && v >= 0 && v < quiz[i].options.length) &&
  q.index <= q.answers.length &&
  q.answers.length <= q.index + 1;
let state = {
  route: 'home',
  heroSlide: 0,
  heroPlaying: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  relatedIds: null,
  relatedName: '',
  compare: [...new Set(read('compare', [], strings))]
    .filter((id) => [...profiles, ...storedCustom].some((p) => p.id === id))
    .slice(0, 3),
  query: '',
  category: 'all',
  sort: 'featured',
  place: places[0].id,
  placeImage: 0,
  gallery: 'All',
  saved: [...new Set(read('saved', initialSaved, strings))].filter((id) =>
    [...profiles, ...storedCustom].some((p) => p.id === id),
  ),
  custom: storedCustom,
  plan: [...new Set(read('plan', [], strings))].filter((id) => places.some((p) => p.id === id)),
  checks: [...new Set(read('checks', [], strings))].filter((id) =>
    checklist.some((c) => c.id === id),
  ),
  quiz: read('quiz', { index: 0, answers: [] }, validQuiz),
  best: read('best', 0, (n) => Number.isInteger(n) && n >= 0 && n <= quiz.length),
  visitDate: read('visitDate', '', (v) => typeof v === 'string'),
  visitNotes: read('visitNotes', '', (v) => typeof v === 'string'),
  pledge: read('pledge', '', (v) => typeof v === 'string'),
};
const all = () => [...profiles, ...state.custom];
let toastTimer,
  lastFocus = null,
  activeProfile = null,
  galleryIndex = -1,
  dialogKind = '',
  ambience = null;
function notify(message) {
  clearTimeout(toastTimer);
  const t = $('#toast');
  t.textContent = message;
  t.classList.add('visible');
  toastTimer = setTimeout(() => t.classList.remove('visible'), 2600);
}
function persist(key) {
  if (!write(key, state[key]))
    notify('Storage unavailable. Changes will last only for this session.');
}
function route() {
  const [name, id] = location.hash.slice(1).split('/');
  const legacy =
    journeySections.includes(name) &&
    !['gallery', 'conservation', 'planner', 'about'].includes(name);
  const next = legacy ? 'home' : name || 'home';
  const previous = state.route;
  state.route = [
    'home',
    'heritage',
    'explore',
    'conservation',
    'learn',
    'planner',
    'collection',
    'gallery',
    'about',
    'credits',
  ].includes(next)
    ? next
    : 'home';
  const anchor = state.route === 'home' ? (legacy ? name : id) : null;
  if (state.route === 'explore' && places.some((p) => p.id === id)) {
    state.place = id;
    state.placeImage = 0;
  }
  const sameHome = previous === 'home' && state.route === 'home' && app.querySelector('.journey');
  if (!sameHome) render();
  if (dialog.open) dialog.close();
  if (anchor && journeySections.includes(anchor)) {
    document.getElementById('journey-' + anchor)?.scrollIntoView({
      behavior:
        matchMedia('(prefers-reduced-motion: reduce)').matches || !sameHome ? 'instant' : 'smooth',
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  $('#main-content').focus({ preventScroll: true });
  if (state.route === 'heritage' && id && all().some((p) => p.id === id)) openProfile(id);
  $('#site-nav').classList.remove('open');
  $('#menu-toggle').setAttribute('aria-expanded', 'false');
  updateScroll();
}
function render(animate = true) {
  const views = {
    home: journey,
    heritage: view.heritage,
    explore: view.mapView,
    conservation: view.conservation,
    learn: view.learn,
    planner: view.planner,
    collection: (s) => view.collection(s, all()),
    gallery: view.gallery,
    about: view.about,
    credits: view.credits,
  };
  document.body.classList.toggle('is-journey', state.route === 'home');
  document.body.dataset.route = state.route;
  app.innerHTML = views[state.route](state);
  if (animate) {
    app.classList.remove('page-enter');
    void app.offsetWidth;
    app.classList.add('page-enter');
  } else app.classList.remove('page-enter');
  document.querySelectorAll('.site-nav a,.saved-link').forEach((a) => {
    if (a.getAttribute('href') === '#' + state.route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  $('#saved-count').textContent = state.saved.length;
  const routeTitles = {
    home: 'Sri Lanka’s elephant heritage',
    heritage: 'Elephant catalogue',
    explore: 'Habitat explorer',
    conservation: 'Conservation',
    learn: 'Learning centre',
    planner: 'Visit planner',
    collection: 'My collection',
    gallery: 'Photo journal',
    about: 'About the project',
    credits: 'Image credits',
  };
  document.title = 'Gaja Wanshaya LK | ' + routeTitles[state.route];
  if (['home', 'heritage'].includes(state.route)) renderResults();
  setupReveal();
  updateScroll();
  updateAudioButton();
}
function renderResults() {
  const pool = state.relatedIds ? all().filter((x) => state.relatedIds.includes(x.id)) : all();
  const p = searchProfiles(pool, state.query, state.category, state.sort);
  $('#results-count').textContent =
    p.length +
    ' ' +
    (p.length === 1 ? 'profile' : 'profiles') +
    ' found' +
    (state.relatedName ? ' · Related to ' + state.relatedName : '');
  $('#results').innerHTML = p.length
    ? p.map((x) => view.card(x, state.saved, state.route === 'home', state.compare)).join('')
    : '<div class="empty"><span class="feature-icon">' +
      icon('search') +
      '</span><h3>No matching profiles</h3><p>Try another name or reset the selected filters.</p><button class="button outline" data-action="reset-search">Reset filters</button></div>';
  const strip = $('#journey-saved');
  if (strip) {
    const saved = all().filter((x) => state.saved.includes(x.id));
    strip.innerHTML =
      '<div class="saved-strip"><span>' +
      icon('heart') +
      ' Saved stories (' +
      saved.length +
      ')</span>' +
      (saved.length
        ? saved
            .map(
              (x) =>
                '<button data-action="profile" data-id="' +
                e(x.id) +
                '">' +
                e(x.name) +
                '</button>',
            )
            .join('')
        : '<span class="muted">Tap a heart to save your favourite elephant.</span>') +
      '<a href="#collection">My collection →</a></div>';
    const compareItems = all().filter((p) => state.compare.includes(p.id));
    strip.insertAdjacentHTML(
      'beforeend',
      '<div class="compare-strip"><strong>PROFILE COMPARE · ' +
        compareItems.length +
        '/3</strong><span>' +
        (compareItems.length
          ? compareItems.map((p) => e(p.name)).join(' · ')
          : 'Select up to three elephant profiles to compare their heritage, era and story.') +
        '</span><button class="button outline" data-action="compare-clear" ' +
        (!compareItems.length ? 'disabled' : '') +
        '>Clear</button><button class="button primary" data-action="compare-open" ' +
        (compareItems.length < 2 ? 'disabled' : '') +
        '>Compare profiles ' +
        icon('arrow') +
        '</button></div>',
    );
    app
      .querySelectorAll('[data-action="quick-search"]')
      .forEach((b) =>
        b.setAttribute(
          'aria-pressed',
          String(state.query === b.dataset.id && state.category === 'all' && !state.relatedIds),
        ),
      );
  }
}
let scrollFrame = 0,
  countObserver,
  countsAnimated = false;
function updateScroll() {
  const y = window.scrollY;
  $('.site-header').classList.toggle('scrolled', y > 30);
  $('#back-top').classList.toggle('visible', y > 500);
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  $('#journey-scroll-progress').style.transform = 'scaleX(' + Math.min(1, y / max) + ')';
  if (state.route === 'home') {
    let selected = 'home';
    for (const id of journeySections) {
      const el = $('#journey-' + id);
      if (el && el.getBoundingClientRect().top <= 140) selected = id;
    }
    const hash = selected === 'home' ? '#home' : '#home/' + selected;
    document.querySelectorAll('.site-nav a,.journey-index a').forEach((a) => {
      if (a.getAttribute('href') === hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
}
window.addEventListener(
  'scroll',
  () => {
    if (!scrollFrame)
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScroll();
      });
  },
  { passive: true },
);
window.addEventListener('resize', updateScroll, { passive: true });
function updateJourneyHero() {
  const slider = $('.journey-slider');
  if (!slider) return;
  const slide = journeySlides[state.heroSlide];
  slider.querySelectorAll('.journey-slide').forEach((node, i) => {
    node.classList.toggle('active', i === state.heroSlide);
    node.setAttribute('aria-hidden', String(i !== state.heroSlide));
  });
  slider.querySelectorAll('[data-action="hero-dot"]').forEach((b, i) => {
    b.classList.toggle('active', i === state.heroSlide);
    b.setAttribute('aria-pressed', String(i === state.heroSlide));
  });
  $('#hero-index').textContent = '0' + (state.heroSlide + 1) + ' / 0' + journeySlides.length;
  $('#hero-caption').textContent = slide.caption;
  $('.hero-credit', slider).textContent = slide.credit;
  const toggle = $('[data-action="hero-play"]', slider);
  toggle.setAttribute('aria-pressed', String(state.heroPlaying));
  toggle.setAttribute('aria-label', state.heroPlaying ? 'Pause slideshow' : 'Play slideshow');
  toggle.innerHTML = icon(state.heroPlaying ? 'pause' : 'play');
}
function advanceHero(step) {
  state.heroSlide = (state.heroSlide + step + journeySlides.length) % journeySlides.length;
  updateJourneyHero();
}
let heroTimer;
function scheduleHero() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    const slider = $('.journey-slider');
    if (
      state.heroPlaying &&
      slider &&
      !document.hidden &&
      !dialog.open &&
      !slider.matches(':hover,:focus-within') &&
      slider.getBoundingClientRect().bottom > 0
    )
      advanceHero(1);
  }, 7000);
}
function setupCounters() {
  countObserver?.disconnect();
  const grid = $('.journey-stat-grid');
  if (
    !grid ||
    countsAnimated ||
    !('IntersectionObserver' in window) ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;
  countObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      countsAnimated = true;
      countObserver.disconnect();
      const nodes = [...grid.querySelectorAll('[data-count]')];
      const start = performance.now();
      function tick(now) {
        const fraction = Math.min(1, (now - start) / 850);
        for (const n of nodes)
          n.textContent = (
            Number(n.dataset.count) *
            (1 - Math.pow(1 - fraction, 3))
          ).toLocaleString('en-US', {
            minimumFractionDigits: Number(n.dataset.decimals),
            maximumFractionDigits: Number(n.dataset.decimals),
          });
        if (fraction < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    },
    { threshold: 0.25 },
  );
  countObserver.observe(grid);
}
function updateAudioButton() {
  const b = $('.journey-audio');
  if (!b) return;
  b.setAttribute('aria-pressed', String(!!ambience));
  $('span', b).textContent = ambience ? 'හඬ නවත්වන්න' : 'වනයේ හඬ';
}
let observer;
function setupReveal() {
  observer?.disconnect();
  setupCounters();
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add('revealed');
          observer.unobserve(x.target);
        }
      }),
    { threshold: 0.07 },
  );
  app.querySelectorAll('.section-block').forEach((x) => {
    if (x.getBoundingClientRect().top > innerHeight) {
      x.classList.add('reveal');
      observer.observe(x);
    }
  });
}
function showDialog(html, kind) {
  lastFocus = dialog.open ? lastFocus : document.activeElement;
  dialogKind = kind;
  dialogContent.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
  $('.dialog-close').focus();
}
function openProfile(id) {
  const p = all().find((x) => x.id === id);
  if (!p) return;
  activeProfile = id;
  showDialog(view.profileDialog(p, state), 'profile');
}
function showGallery(index) {
  galleryIndex = (index + view.galleryItems.length) % view.galleryItems.length;
  showDialog(view.galleryDialog(galleryIndex), 'gallery');
}
function refresh(focusAction, focusId, skipForm = '') {
  const y = scrollY;
  const drafts = ['journey-custom-form', 'journey-pledge-form']
    .filter((id) => id !== skipForm)
    .map((id) => [id, $('#' + id) ? [...new FormData($('#' + id)).entries()] : []]);
  render(false);
  for (const [id, fields] of drafts)
    for (const [name, value] of fields) {
      const input = $('#' + id)?.elements.namedItem(name);
      if (input) input.value = value;
    }
  window.scrollTo({ top: y, behavior: 'instant' });
  if (focusAction) {
    const match = [...app.querySelectorAll('[data-action]')].find(
      (b) => b.dataset.action === focusAction && b.dataset.id === focusId,
    );
    match?.focus({ preventScroll: true });
  }
}
function download(filename, content, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Download started');
}
function profileText(p) {
  return [
    p.name,
    p.type,
    p.era,
    p.short,
    p.desc,
    p.extra,
    'Gaja Wanshaya LK · Educational project',
  ].join('\n\n');
}
async function copy(content) {
  try {
    if (!navigator.clipboard) throw Error();
    await navigator.clipboard.writeText(content);
    notify('Copied to clipboard');
  } catch {
    showDialog(
      '<div class="dialog-body"><h2 id="dialog-title">Copy text</h2><p>Select and copy the text below.</p><textarea class="copy-box" rows="8" readonly>' +
        e(content) +
        '</textarea></div>',
      'copy',
    );
    $('.copy-box').select();
  }
}
function customForm() {
  showDialog(
    '<form class="dialog-body form-stack" id="custom-form"><span class="eyebrow">LOCAL PROFILE WORKSHOP</span><h2 id="dialog-title">Create an elephant profile</h2><p>Your profile is private to this browser.</p><label class="field">Name<input name="name" required minlength="2" maxlength="80" placeholder="Elephant name"></label><label class="field">Description<textarea name="description" rows="5" minlength="10" maxlength="800" required></textarea></label><label class="field">Image URL (optional)<input name="image" type="url" placeholder="https://…"></label><p class="small muted">Use a photo you own or have permission to use. A missing or broken image will show an illustration.</p><button class="button primary" type="submit">Save profile ' +
      icon('check') +
      '</button><p class="form-error" role="alert"></p></form>',
    'custom',
  );
}
function pledgeForm() {
  showDialog(
    '<form class="dialog-body form-stack" id="pledge-form"><span class="eyebrow">PERSONAL PLEDGE</span><h2 id="dialog-title">My commitment to elephants</h2><p>No email or personal information is required. This is stored locally.</p><label class="field">My promise<textarea name="pledge" required minlength="10" maxlength="1000" rows="5" placeholder="I will…">' +
      e(state.pledge) +
      '</textarea></label><div class="actions"><button class="button primary" type="submit">Save pledge ' +
      icon('check') +
      '</button><button type="button" class="button outline" data-action="pledge-download" ' +
      (!state.pledge ? 'disabled' : '') +
      '>' +
      icon('download') +
      ' Download saved pledge</button></div></form>',
    'pledge',
  );
}
async function toggleAudio() {
  if (ambience) {
    await ambience.close();
    ambience = null;
    updateAudioButton();
    notify('Ambience paused');
    return;
  }
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw Error();
    const ctx = new Audio();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate),
      data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3;
    }
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    filter.type = 'lowpass';
    filter.frequency.value = 850;
    gain.gain.value = 0.22;
    src.connect(filter).connect(gain).connect(ctx.destination);
    await ctx.resume();
    src.start();
    ambience = ctx;
    updateAudioButton();
    notify('Synthesised ambience playing');
  } catch {
    notify('Audio is unavailable on this device');
  }
}
document.addEventListener('click', (event) => {
  const b = event.target.closest('[data-action]');
  if (!b || b.disabled) return;
  const id = b.dataset.id,
    action = b.dataset.action;
  switch (action) {
    case 'hero-prev':
    case 'hero-next':
      advanceHero(action === 'hero-next' ? 1 : -1);
      scheduleHero();
      break;
    case 'hero-dot':
      state.heroSlide = Number(id);
      updateJourneyHero();
      scheduleHero();
      break;
    case 'hero-play':
      state.heroPlaying = !state.heroPlaying;
      updateJourneyHero();
      scheduleHero();
      break;
    case 'back-top':
      if (location.hash === '#home')
        window.scrollTo({
          top: 0,
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      else location.hash = '#home';
      break;
    case 'quick-search':
      state.query = id;
      state.category = 'all';
      state.relatedIds = null;
      state.relatedName = '';
      refresh(action, id);
      break;
    case 'related-profiles': {
      const p = places.find((x) => x.id === id);
      if (!p) break;
      state.category = 'all';
      state.query = '';
      state.relatedIds = p.related;
      state.relatedName = p.name;
      refresh();
      if (location.hash === '#home/profiles') $('#journey-profiles')?.scrollIntoView();
      else location.hash = '#home/profiles';
      break;
    }
    case 'hero-photo': {
      const index = view.galleryItems.findIndex(
        (x) => x.url === journeySlides[state.heroSlide].url,
      );
      if (index >= 0) showGallery(index);
      break;
    }
    case 'compare-toggle':
      if (!state.compare.includes(id) && state.compare.length >= 3) {
        notify('Compare up to three profiles. Remove one to add another.');
        break;
      }
      if (!all().some((x) => x.id === id)) break;
      state.compare = uniqueToggle(state.compare, id);
      persist('compare');
      renderResults();
      [...app.querySelectorAll('[data-action="compare-toggle"]')]
        .find((b) => b.dataset.id === id)
        ?.focus({ preventScroll: true });
      break;
    case 'compare-open':
      if (state.compare.length >= 2)
        showDialog(
          view.compareDialog(
            state.compare.map((id) => all().find((p) => p.id === id)).filter(Boolean),
          ),
          'compare',
        );
      break;
    case 'compare-clear':
      state.compare = [];
      persist('compare');
      if (dialog.open) dialog.close();
      renderResults();
      notify('Comparison cleared');
      break;
    case 'profile':
      openProfile(id);
      break;
    case 'favorite':
      state.saved = uniqueToggle(state.saved, id);
      persist('saved');
      notify(
        state.saved.includes(id)
          ? 'Story saved to your collection'
          : 'Story removed from collection',
      );
      refresh(action, id);
      if (dialog.open && dialogKind === 'profile') openProfile(activeProfile);
      break;
    case 'category':
      state.category = id;
      state.relatedIds = null;
      state.relatedName = '';
      refresh(action, id);
      break;
    case 'reset-search':
      state.category = 'all';
      state.query = '';
      state.sort = 'featured';
      state.relatedIds = null;
      state.relatedName = '';
      refresh();
      $('#search')?.focus();
      break;
    case 'place':
      state.place = id;
      state.placeImage = 0;
      refresh(action, id);
      break;
    case 'place-image':
      state.placeImage = Number(id);
      refresh(action, id);
      break;
    case 'plan-add':
      if (!places.some((p) => p.id === id)) break;
      state.plan = uniqueToggle(state.plan, id);
      persist('plan');
      notify(state.plan.includes(id) ? 'Destination added to your plan' : 'Destination removed');
      refresh(action, id);
      break;
    case 'plan-download':
      download(
        'gaja-visit-plan.txt',
        [
          'GAJA WANSHAYA • YOUR VISIT PLAN',
          state.visitDate || 'Date not selected',
          ...state.plan.map((pid, i) => i + 1 + '. ' + places.find((x) => x.id === pid).name),
          state.visitNotes,
          'Observe respectfully. Follow local regulations and guide instructions. No guaranteed sightings.',
        ].join('\n\n'),
      );
      break;
    case 'quiz-answer': {
      const q = quiz[state.quiz.index],
        n = Number(id);
      if (
        q &&
        state.quiz.answers[state.quiz.index] === undefined &&
        Number.isInteger(n) &&
        n >= 0 &&
        n < q.options.length
      ) {
        state.quiz.answers[state.quiz.index] = n;
        persist('quiz');
        refresh();
        $('[data-action="quiz-next"]')?.focus({ preventScroll: true });
      }
      break;
    }
    case 'quiz-next':
      if (state.quiz.answers[state.quiz.index] !== undefined) {
        state.quiz.index++;
        persist('quiz');
        if (state.quiz.index === quiz.length) {
          state.best = Math.max(state.best, calculateQuiz(state.quiz.answers, quiz));
          persist('best');
        }
        refresh();
        $('.quiz-card h3')?.setAttribute('tabindex', '-1');
        $('.quiz-card h3')?.focus({ preventScroll: true });
      }
      break;
    case 'quiz-reset':
      state.quiz = { index: 0, answers: [] };
      persist('quiz');
      refresh();
      break;
    case 'quiz-download':
      download(
        'gaja-learning-result.txt',
        'Gaja Wanshaya LK\nElephant Knowledge Challenge\nScore: ' +
          calculateQuiz(state.quiz.answers, quiz) +
          ' / ' +
          quiz.length +
          '\nEducational participation result, not an accredited certificate.',
      );
      break;
    case 'badge-download':
      download(
        'gaja-responsible-visitor.svg',
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520"><rect width="800" height="520" fill="#183b31"/><rect x="25" y="25" width="750" height="470" rx="16" fill="none" stroke="#d9ae69" stroke-width="3"/><circle cx="400" cy="145" r="48" fill="#d9ae69"/><path d="m377 145 15 17 32-35" fill="none" stroke="#183b31" stroke-width="9"/><g text-anchor="middle" font-family="sans-serif" fill="#fff"><text x="400" y="235" font-size="20" letter-spacing="4">GAJA WANSHAYA LK</text><text x="400" y="293" font-size="43" font-weight="bold">Elephant Guardian</text><text x="400" y="340" font-size="19">Responsible Wildlife Visitor Checklist Completed</text><text x="400" y="426" font-size="15">Personal educational badge · Not an official certification</text></g></svg>',
        'image/svg+xml',
      );
      break;
    case 'pledge':
      pledgeForm();
      break;
    case 'pledge-download':
      if (state.pledge) download('gaja-my-pledge.txt', 'My wildlife pledge\n\n' + state.pledge);
      break;
    case 'gallery-filter':
      state.gallery = id;
      refresh(action, id);
      break;
    case 'gallery-open':
      showGallery(Number(id));
      break;
    case 'gallery-next':
      showGallery(galleryIndex + 1);
      break;
    case 'gallery-prev':
      showGallery(galleryIndex - 1);
      break;
    case 'close-dialog':
      dialog.close();
      break;
    case 'copy-profile': {
      const p = all().find((x) => x.id === id);
      if (p) copy(profileText(p));
      break;
    }
    case 'download-profile': {
      const p = all().find((x) => x.id === id);
      if (p) download(id + '.txt', profileText(p));
      break;
    }
    case 'share-profile':
      copy(new URL('#heritage/' + id, location.href).href);
      break;
    case 'custom':
      customForm();
      break;
    case 'clear-custom':
      showDialog(
        '<div class="dialog-body"><h2 id="dialog-title">Remove custom profiles?</h2><p>This removes your locally created profiles and their saved references. Built-in profiles remain.</p><div class="actions"><button class="button primary" data-action="confirm-clear">Remove custom profiles</button><button class="button outline" data-action="close-dialog">Cancel</button></div></div>',
        'confirm',
      );
      break;
    case 'confirm-clear':
      state.saved = state.saved.filter((id) => !state.custom.some((p) => p.id === id));
      state.compare = state.compare.filter((id) => !state.custom.some((p) => p.id === id));
      persist('compare');
      state.custom = [];
      persist('saved');
      persist('custom');
      dialog.close();
      refresh();
      notify('Custom profiles removed');
      break;
    case 'audio':
      toggleAudio();
      break;
  }
});
document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.id === 'search') {
    state.query = el.value;
    state.relatedIds = null;
    state.relatedName = '';
    renderResults();
  }
  if (el.id === 'visit-notes') {
    state.visitNotes = el.value.slice(0, 2000);
    persist('visitNotes');
  }
});
document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.id === 'sort') {
    state.sort = el.value;
    renderResults();
  }
  if (el.id === 'visit-date') {
    state.visitDate = el.value;
    persist('visitDate');
  }
  if (el.dataset.check && checklist.some((c) => c.id === el.dataset.check)) {
    const key = el.dataset.check;
    state.checks = el.checked
      ? [...new Set([...state.checks, key])]
      : state.checks.filter((x) => x !== key);
    persist('checks');
    refresh();
    $('[data-check="' + key + '"]')?.focus({ preventScroll: true });
    if (state.checks.length === checklist.length) notify('Elephant Guardian badge unlocked!');
  }
});
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (['custom-form', 'journey-custom-form'].includes(form.id)) {
    event.preventDefault();
    const f = new FormData(form),
      name = String(f.get('name')).trim(),
      desc = String(f.get('description')).trim(),
      image = String(f.get('image')).trim();
    if (!validateCustom(name, desc, image)) {
      form.querySelector('.form-error').textContent =
        'Enter a valid name, description and HTTPS image URL.';
      return;
    }
    const id = 'local-' + (crypto.randomUUID?.() || Date.now());
    state.custom.push(normalizeCustom({ id, name, desc, image }));
    persist('custom');
    if (dialog.open) dialog.close();
    state.query = '';
    state.category = 'all';
    state.relatedIds = null;
    state.relatedName = '';
    refresh(undefined, undefined, form.id);
    notify('Private profile created');
  }
  if (['pledge-form', 'journey-pledge-form'].includes(form.id)) {
    event.preventDefault();
    const p = String(new FormData(form).get('pledge')).trim();
    if (p.length < 10) return;
    state.pledge = p;
    persist('pledge');
    if (dialog.open) dialog.close();
    if (state.route === 'home') refresh(undefined, undefined, form.id);
    notify('Your personal pledge was saved');
  }
});
document.addEventListener(
  'error',
  (event) => {
    const im = event.target;
    if (im.tagName === 'IMG' && !im.dataset.fallback) {
      im.dataset.fallback = '1';
      im.src = view.fallback;
      im.alt = 'Image unavailable — illustrative placeholder';
    }
  },
  true,
);
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  dialogKind = '';
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', (event) => {
  if (dialog.open && dialogKind === 'gallery') {
    if (event.key === 'ArrowLeft') showGallery(galleryIndex - 1);
    if (event.key === 'ArrowRight') showGallery(galleryIndex + 1);
  }
});
$('#menu-toggle').addEventListener('click', () => {
  const open = $('#site-nav').classList.toggle('open');
  $('#menu-toggle').setAttribute('aria-expanded', String(open));
});
window.addEventListener('hashchange', route);
$('#year').textContent = new Date().getFullYear();
route();
scheduleHero();
