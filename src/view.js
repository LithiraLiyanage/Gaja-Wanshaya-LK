import { icon } from './icons.js';
import { escapeHtml as e, safeUrl } from './state.js';
import { facts, census, checklist, quiz } from './data/learning.js';
import { profiles, places } from './data/catalog.js';
import { media } from './data/media.js';
export const fallback = './assets/images/placeholder.svg',
  hero = './assets/images/hero.webp';
export const heroSlides = [
  {
    url: './assets/images/kaudulla-park.webp',
    caption: 'Wild herds · Kaudulla National Park',
    credit: 'Photo: Sumudusoyza007 · CC BY-SA 4.0',
  },
  {
    url: './assets/images/minneriya-park.webp',
    caption: 'Family life · Minneriya National Park',
    credit: 'Photo: Eli Solidum · CC BY-SA 4.0',
  },
  {
    url: hero,
    caption: 'The Sri Lankan elephant • Elephas maximus maximus',
    credit: 'AI-generated wildlife illustration',
  },
];
export const categories = {
  all: 'All profiles',
  famous: 'Famous tuskers',
  ceremonial: 'Ceremonial',
  historical: 'Historical',
  wild: 'Wild elephants',
  conservation: 'Conservation',
  custom: 'My profiles',
};
export const img = (url, alt, cls = '', load = 'lazy') =>
  '<img class="' +
  cls +
  '" src="' +
  e(safeUrl(url) || fallback) +
  '" alt="' +
  e(alt) +
  '" loading="' +
  load +
  '" decoding="async">';
const photo = (p) => media[p.image]?.path || p.image || fallback;
const button = (label, href, cls = 'primary', symbol = 'arrow') =>
  '<a class="button ' + cls + '" href="' + href + '">' + label + icon(symbol) + '</a>';
const section = (k, title, description = '') =>
  '<div class="section-heading"><div><span class="eyebrow">' +
  k +
  '</span><h2>' +
  title +
  '</h2></div>' +
  (description ? '<p>' + description + '</p>' : '') +
  '</div>';
const heading = (k, title, desc) =>
  '<div class="page-heading shell"><span class="eyebrow">' +
  k +
  '</span><h1>' +
  title +
  '</h1><p>' +
  desc +
  '</p></div>';
const feature = (i, title, desc, href) =>
  '<a class="feature-tile" href="' +
  href +
  '"><span class="feature-icon">' +
  icon(i) +
  '</span><div><h3>' +
  title +
  '</h3><p>' +
  desc +
  '</p></div>' +
  icon('arrow', 'feature-arrow') +
  '</a>';
export function card(p, saved, fullActions = false, compare = []) {
  const isSaved = saved.includes(p.id);
  return (
    '<article class="profile-card" data-category="' +
    e(p.category) +
    '"><div class="profile-image">' +
    img(photo(p), p.representative ? 'Representative image of elephants or heritage' : p.name) +
    '<span class="tag">' +
    e(categories[p.category] || p.category) +
    '</span><button class="save-button ' +
    (isSaved ? 'is-saved' : '') +
    '" data-action="favorite" data-id="' +
    e(p.id) +
    '" aria-pressed="' +
    isSaved +
    '" aria-label="' +
    (isSaved ? 'Remove ' : 'Save ') +
    e(p.name) +
    '">' +
    icon('heart') +
    '</button></div><div class="profile-info"><span class="overline">' +
    e(p.era) +
    '</span><h3>' +
    e(p.name) +
    '</h3><p>' +
    e(p.short) +
    '</p><button class="text-button" data-action="profile" data-id="' +
    e(p.id) +
    '">Read story ' +
    icon('arrow') +
    '</button>' +
    (fullActions
      ? '<div class="card-tools"><button class="icon-button" data-action="copy-profile" data-id="' +
        e(p.id) +
        '" aria-label="Copy ' +
        e(p.name) +
        '">' +
        icon('copy') +
        '</button><button class="icon-button" data-action="download-profile" data-id="' +
        e(p.id) +
        '" aria-label="Download ' +
        e(p.name) +
        '">' +
        icon('download') +
        '</button><button class="compare-button ' +
        (compare.includes(p.id) ? 'selected' : '') +
        '" data-action="compare-toggle" data-id="' +
        e(p.id) +
        '" aria-pressed="' +
        compare.includes(p.id) +
        '">' +
        icon(compare.includes(p.id) ? 'check' : 'plus') +
        ' Compare</button></div>'
      : '') +
    '</div></article>'
  );
}
export function home(state) {
  const featured = [profiles[0], profiles[1], profiles[11]];
  const slide = heroSlides[state.heroSlide || 0];
  return (
    '<section class="hero"><div class="hero-image" style="background-image:url(' +
    e(slide.url) +
    ')" aria-hidden="true"></div><div class="hero-shade"></div><div class="shell hero-copy"><div class="hero-tag"><span></span> SRI LANKA • WILDLIFE & HERITAGE</div><h1>අලි ඇතුන්ගේ<br><span>ජීවමාන උරුමය.</span></h1><p>Discover the elephants that shape our forests, culture and future. ශ්‍රී ලංකාවේ අලි ඇතුන් ගැන දැනගනිමු. ඔවුන්ගේ අනාගතය සුරකිමු.</p><div class="actions">' +
    button('Explore the wild', '#explore', 'primary', 'arrow') +
    button('Discover heritage', '#heritage', 'glass', 'book') +
    '</div><div class="hero-note"><span>0' +
    ((state.heroSlide || 0) + 1) +
    ' / 0' +
    heroSlides.length +
    '</span><span class="note-rule"></span> ' +
    e(slide.caption) +
    '</div></div><div class="hero-credit">' +
    e(slide.credit) +
    '</div><div class="hero-slide-controls" aria-label="Hero gallery"><button data-action="hero-prev" aria-label="Previous hero image">←</button><button data-action="hero-next" aria-label="Next hero image">→</button></div><a href="#explore" class="hero-compass" aria-label="Explore destinations">' +
    icon('map') +
    '</a></section>' +
    '<section class="stats-strip"><div class="shell stats-grid"><div><span class="stat-index">01</span><strong>12</strong><span>Elephant stories</span></div><div><span class="stat-index">02</span><strong>06</strong><span>Destinations to explore</span></div><div><span class="stat-index">03</span><strong>7,451</strong><span>2024 survey estimate <a href="#conservation" aria-label="Read survey context">' +
    icon('diagonal') +
    '</a></span></div><div class="stat-message"><span class="eyebrow">OUR PURPOSE</span><p>Discover. Understand. Protect.</p></div></div></section>' +
    '<section class="shell section-block">' +
    section(
      'START YOUR JOURNEY',
      'අලුත් ලෝකයක් ගවේෂණය කරමු.',
      'Explore wildlife, rich cultural stories and responsible experiences across the island.',
    ) +
    '<div class="feature-grid">' +
    feature('map', 'Wildlife explorer', 'Interactive island map & destinations', '#explore') +
    feature(
      'book',
      'Elephant heritage',
      'Stories of twelve legendary and wild elephants',
      '#heritage',
    ) +
    feature('shield', 'Conservation', 'Understand threats & take action', '#conservation') +
    feature('calendar', 'Plan a visit', 'Create your own responsible trip plan', '#planner') +
    '</div></section>' +
    '<section class="shell section-block stories">' +
    section(
      'FIELD NOTES / 01',
      'Stories worth remembering.',
      'Discover iconic tuskers and the lives of elephants in the wild.',
    ) +
    '<div class="profile-grid">' +
    featured.map((p) => card(p, state.saved)).join('') +
    '</div><div class="center">' +
    button('View all profiles', '#heritage', 'outline') +
    '</div></section>' +
    '<section class="shell section-block"><div class="split-feature"><div class="split-visual">' +
    img(media[profiles[11].image]?.path || hero, 'Wild elephant habitat') +
    '<span class="caption-chip">Living landscapes</span></div><div><span class="eyebrow">A SHARED FUTURE</span><h2>අලියා සුරැකීම.<br>අපේ වගකීමයි.</h2><p>From habitat loss to human–elephant conflict, the survival of these remarkable animals depends on how we choose to coexist.</p>' +
    button('Become a responsible visitor', '#conservation', 'primary', 'shield') +
    '</div></div></section>' +
    '<section class="shell section-block mini-banner"><div><span class="eyebrow">LEARN AT YOUR OWN PACE</span><h2>How well do you know elephants?</h2><p>Take the knowledge challenge, collect a badge and keep learning.</p></div>' +
    button('Start the quiz', '#learn', 'outline', 'award') +
    '</section>'
  );
}
export function heritage(state, embedded = false) {
  return (
    (embedded
      ? ''
      : heading(
          'ELEPHANT ENCYCLOPEDIA / HERITAGE',
          'ශ්‍රී ලංකාවේ අලි ඇතුන්',
          'Explore historical legends, ceremonial tuskers, wild elephant families and conservation stories.',
        )) +
    '<section class="shell section-block page-section"><div class="filter-bar"><label class="search-input">' +
    icon('search') +
    '<input id="search" type="search" value="' +
    e(state.query) +
    '" placeholder="Search Raja, රාජා, wild elephants…" aria-label="Search elephant profiles"></label><label class="sort-label">Sort by <select id="sort"><option value="featured">Featured</option><option value="name" ' +
    (state.sort === 'name' ? 'selected' : '') +
    '>Name</option></select></label></div><div class="filter-tabs" aria-label="Profile categories">' +
    Object.entries(categories)
      .map(
        ([id, name]) =>
          '<button class="filter-tab ' +
          (state.category === id ? 'active' : '') +
          '" data-action="category" data-id="' +
          id +
          '" aria-pressed="' +
          (state.category === id) +
          '">' +
          name +
          '</button>',
      )
      .join('') +
    '</div>' +
    (embedded
      ? '<div class="journey-quick"><span>QUICK SEARCH</span>' +
        [
          ['', 'සියල්ල'],
          ['රාජා', 'රාජා'],
          ['නැදුන්ගමුවේ', 'නැදුන්ගමුවේ'],
          ['මිල්ලන්ගොඩ', 'මිල්ලන්ගොඩ'],
          ['Perahera', 'පෙරහැර'],
          ['Wild', 'වන අලි'],
          ['Conservation', 'සංරක්ෂණය'],
        ]
          .map(
            ([q, t]) =>
              '<button class="quick-chip" data-action="quick-search" data-id="' +
              e(q) +
              '" aria-pressed="' +
              (state.query === q && state.category === 'all' && !state.relatedIds) +
              '">' +
              t +
              '</button>',
          )
          .join('') +
        '<button class="quick-chip reset-chip" data-action="reset-search">Clear filters</button></div><div id="journey-saved"></div>'
      : '') +
    '<div id="results-count" class="results-count" aria-live="polite"></div><div class="profile-grid" id="results"></div></section>' +
    (embedded
      ? ''
      : '<section class="shell section-block"><div class="editorial-panel"><span class="eyebrow">HISTORY & CULTURE</span><h2>A legacy through the centuries.</h2><div class="timeline">' +
        [
          ['01', 'Ancient heritage', 'පුරාණ රජ සමයේ අලි ගමන්, යුධ සහ රාජකීය කාර්යයන් සඳහා භාවිත විය.'],
          ['02', 'Perahera traditions', 'දළදා පෙරහැර හා විහාර සංස්කෘතිය තුළ දළ ඇතුන්ට විශේෂ ස්ථානයක් ඇත.'],
          ['03', 'Wildlife tourism', 'ජාතික උද්‍යාන තුළ ස්වභාවික අලි නිරීක්ෂණයට අවස්ථා ඇත.'],
          ['04', 'Conservation and welfare', 'අලි ඇතුන්ගේ වාසස්ථාන සහ සුභසාධනය රැකීම අද අත්‍යවශ්‍යය.'],
        ]
          .map(
            ([n, t, d]) =>
              '<article><span>' + n + '</span><h3>' + t + '</h3><p>' + d + '</p></article>',
          )
          .join('') +
        '</div></div></section>' +
        '<section class="shell section-block mini-banner"><div><span class="eyebrow">VISUAL HERITAGE</span><h2>See the island through a different lens.</h2></div>' +
        button('Open photo journal', '#gallery', 'outline', 'image') +
        '</section>')
  );
}
export function mapView(state, embedded = false) {
  const p = places.find((x) => x.id === state.place) || places[0];
  const image = p.images[state.placeImage] || p.images[0];
  const attribution = media[image];
  const photoIndex = galleryItems.findIndex((item) => item.url === attribution?.path);
  return (
    (embedded
      ? ''
      : heading(
          'HABITAT EXPLORER / SRI LANKA',
          'අලි ඇතුන්ගේ වාසස්ථාන',
          'Explore six elephant-related destinations. Compare habitats, learn about the landscape and plan a responsible visit.',
        )) +
    '<section class="shell section-block page-section"><div class="explore-layout"><div class="map-panel"><div class="map-top"><div><span class="eyebrow">DESTINATION MAP</span><h2>Sri Lanka</h2></div><span class="map-scale">6 locations · approximate</span></div><div class="map-canvas"><img class="island-map" src="./assets/images/sri-lanka-map.svg" alt="Geographic map of Sri Lanka, showing the island and provincial boundaries">' +
    places
      .map(
        (x, i) =>
          '<button class="map-marker ' +
          (x.id === p.id ? 'active' : '') +
          '" style="left:' +
          x.position[0] +
          '%;top:' +
          x.position[1] +
          '%" data-action="place" data-id="' +
          x.id +
          '" aria-label="' +
          e(x.name) +
          '" aria-pressed="' +
          (x.id === p.id) +
          '"><span>' +
          (i + 1) +
          '</span><b>' +
          x.name +
          '</b></button>',
      )
      .join('') +
    '</div><div class="map-legend"><span><i></i> Protected or elephant-related sites</span><span>Approximate locations · Map: Uwe Dedering, CC BY-SA 3.0</span></div></div><article class="destination"><div class="destination-image">' +
    img(
      media[image]?.path || image,
      p.name + (state.placeImage === 0 ? ' — location photograph' : ' — illustrative context'),
    ) +
    (photoIndex >= 0
      ? '<button class="destination-expand" data-action="gallery-open" data-id="' +
        photoIndex +
        '" aria-label="Open destination photo">' +
        icon('image') +
        '</button>'
      : '') +
    '<span class="tag">' +
    e(p.badge) +
    '</span></div><div class="destination-content"><div class="thumbs">' +
    p.images
      .map(
        (src, i) =>
          '<button data-action="place-image" data-id="' +
          i +
          '" class="' +
          (state.placeImage === i ? 'active' : '') +
          '" aria-label="View image ' +
          (i + 1) +
          '">' +
          img(media[src]?.path || src, p.name + ' context image ' + (i + 1)) +
          '</button>',
      )
      .join('') +
    '</div><span class="eyebrow">' +
    e(p.name) +
    ' / ' +
    e(p.type) +
    '</span><h2>' +
    e(p.title) +
    '</h2><p>' +
    e(p.desc) +
    '</p><div class="detail-line">' +
    icon('map') +
    '<span>' +
    e(p.best) +
    '</span></div><small class="muted">' +
    (state.placeImage === 0
      ? 'Photograph from this location.'
      : 'Representative habitat photograph.') +
    ' Not a live sighting. ' +
    (attribution
      ? '<a href="' +
        e(attribution.source) +
        '" target="_blank" rel="noopener noreferrer">' +
        e(attribution.author) +
        ' · ' +
        e(attribution.license) +
        ' ↗</a>'
      : '') +
    '</small><div class="actions"><button class="button primary" data-action="plan-add" data-id="' +
    p.id +
    '">' +
    icon('plus') +
    ' ' +
    (state.plan.includes(p.id) ? 'Remove from plan' : 'Add to visit plan') +
    '</button><a class="button outline" href="' +
    (embedded ? '#home/planner' : '#planner') +
    '">My plan ' +
    icon('arrow') +
    '</a>' +
    (embedded
      ? '<button class="button outline" data-action="related-profiles" data-id="' +
        p.id +
        '">Related profiles ' +
        icon('arrow') +
        '</button>'
      : '') +
    '</div></div></article></div><div class="destination-list">' +
    places
      .map(
        (x, i) =>
          '<button class="destination-item ' +
          (p.id === x.id ? 'active' : '') +
          '" data-action="place" data-id="' +
          x.id +
          '"><span class="destination-number">0' +
          (i + 1) +
          '</span><span><strong>' +
          e(x.name) +
          '</strong><small>' +
          e(x.type) +
          '</small></span>' +
          icon('chevron') +
          '</button>',
      )
      .join('') +
    '</div></section>' +
    (embedded
      ? ''
      : '<section class="shell section-block">' +
        section(
          'RELATED STORIES',
          'Meet the elephants.',
          'Discover the lives and stories connected to this kind of habitat.',
        ) +
        '<div class="profile-grid">' +
        p.related
          .map((id) => profiles.find((x) => x.id === id))
          .filter(Boolean)
          .map((x) => card(x, state.saved))
          .join('') +
        '</div></section>')
  );
}
export function conservation(state) {
  return (
    heading(
      'CONSERVATION / COEXISTENCE',
      'අලි ඇතුන් සුරකිමු.',
      'Protecting habitats and respecting wildlife are essential to a thriving future for both elephants and people.',
    ) +
    '<section class="shell section-block page-section"><div class="conservation-grid"><article class="editorial-panel"><span class="eyebrow">SURVEY SNAPSHOTS</span><h2>Wild elephant estimates</h2><p>Published survey estimates, not a precise population trend.</p><div class="chart" role="img" aria-label="2011: 5879 elephants; 2024: 7451 elephants"><div class="bar-axis"><span>8,000</span><span>6,000</span><span>4,000</span><span>2,000</span><span>0</span></div><div class="bars">' +
    census
      .map(
        (c) =>
          '<div class="bar-col"><div class="bar" style="--bar-height:' +
          (c.count / 8000) * 100 +
          '%"><strong>' +
          c.count.toLocaleString('en-US') +
          '</strong></div><span>' +
          c.year +
          '</span></div>',
      )
      .join('') +
    '</div></div><p class="small muted">Different survey coverage and methods limit direct comparison. These are estimates, not individual tracking data.</p><div class="sources">' +
    census
      .map(
        (c) =>
          '<a href="' +
          c.url +
          '" target="_blank" rel="noopener noreferrer">' +
          c.year +
          ' source ' +
          icon('diagonal') +
          '</a>',
      )
      .join('') +
    '</div></article><article class="editorial-panel threat-panel"><span class="eyebrow">WHY IT MATTERS</span><h2>Threats to elephant survival</h2>' +
    [
      ['Human–elephant conflict', 'මනුෂ්‍ය–අලි ගැටුම'],
      ['Habitat fragmentation', 'වාසස්ථාන සහ ගමන් මාර්ග අහිමි වීම'],
      ['Road and railway incidents', 'දුම්රිය සහ මාර්ග අනතුරු'],
      ['Harmful feeding and waste', 'වැරදි ආහාර ලබා දීම සහ කසළ'],
    ]
      .map(
        ([t, d], i) =>
          '<div class="threat"><span>0' +
          (i + 1) +
          '</span><div><h3>' +
          t +
          '</h3><p>' +
          d +
          '</p></div></div>',
      )
      .join('') +
    '</article></div></section>' +
    '<section class="shell section-block" id="visitor-checklist">' +
    section(
      'RESPONSIBLE TRAVEL',
      'Your wildlife checklist.',
      'Responsible observation is the best gift you can give wildlife.',
    ) +
    '<div class="checklist-layout"><div class="editorial-panel checklist-panel">' +
    checklist
      .map(
        (c) =>
          '<label class="check-row"><input type="checkbox" data-check="' +
          c.id +
          '" ' +
          (state.checks.includes(c.id) ? 'checked' : '') +
          '><span><strong>' +
          c.title +
          '</strong><small>' +
          c.description +
          '</small></span></label>',
      )
      .join('') +
    '</div><div class="guardian-card"><div class="badge-icon">' +
    icon('shield') +
    '</div><span class="eyebrow">VISITOR STATUS</span><h2>' +
    (state.checks.length === checklist.length ? 'Elephant Guardian' : 'Wildlife Explorer') +
    '</h2><p>Your checklist is saved on this device.</p><div class="progress"><span style="width:' +
    (state.checks.length / checklist.length) * 100 +
    '%"></span></div><strong>' +
    state.checks.length +
    ' / ' +
    checklist.length +
    ' completed</strong>' +
    (state.checks.length === checklist.length
      ? '<button class="button primary" data-action="badge-download">' +
        icon('download') +
        ' Download badge</button>'
      : '') +
    '</div></div></section>' +
    '<section class="shell section-block mini-banner"><div><span class="eyebrow">MAKE A PERSONAL COMMITMENT</span><h2>My pledge to protect wildlife.</h2><p>Keep your pledge privately on this device or download it.</p></div><button class="button outline" data-action="pledge">Write a pledge ' +
    icon('arrow') +
    '</button></section>'
  );
}
export function learn(state) {
  const q = quiz[state.quiz.index];
  const completed = !q;
  const selected = state.quiz.answers[state.quiz.index];
  const score = quiz.reduce((n, x, i) => n + (state.quiz.answers[i] === x.answer ? 1 : 0), 0);
  return (
    heading(
      'LEARNING CENTRE / KNOWLEDGE',
      'අලි ඇතුන් ගැන දැනගනිමු.',
      'Discover amazing elephant facts, test your knowledge and earn your own learning badge.',
    ) +
    '<section class="shell section-block page-section"><div class="facts-grid">' +
    facts
      .map(
        (f) =>
          '<article class="fact"><span class="feature-icon">' +
          icon(f.icon) +
          '</span><h3>' +
          f.title +
          '</h3><p>' +
          f.description +
          '</p></article>',
      )
      .join('') +
    '</div></section>' +
    '<section class="shell section-block"><div class="quiz-wrapper"><div class="quiz-side"><span class="eyebrow">THE WILDLIFE CHALLENGE</span><h2>Test your elephant knowledge.</h2><p>Six questions, instant explanations and a badge when you finish.</p><div class="quiz-best">' +
    icon('award') +
    '<span>Personal best<strong>' +
    state.best +
    ' / ' +
    quiz.length +
    '</strong></span></div><div class="quiz-side-note">Progress stays on this device.</div></div><div class="quiz-card">' +
    (completed
      ? '<div class="quiz-finished"><div class="badge-icon">' +
        icon('award') +
        '</div><span class="eyebrow">CHALLENGE COMPLETED</span><h2>' +
        score +
        ' / ' +
        quiz.length +
        '</h2><h3>' +
        (score === quiz.length
          ? 'Elephant Guardian'
          : score >= 4
            ? 'Wildlife Learner'
            : 'Curious Explorer') +
        '</h3><p>Well done! Keep exploring and learning.</p><div class="actions"><button class="button primary" data-action="quiz-reset">Try again ' +
        icon('arrow') +
        '</button><button class="button outline" data-action="quiz-download">' +
        icon('download') +
        ' Download result</button></div></div>'
      : '<div class="quiz-meta"><span>Question ' +
        (state.quiz.index + 1) +
        ' of ' +
        quiz.length +
        '</span><span>Score ' +
        score +
        '</span></div><div class="progress"><span style="width:' +
        ((state.quiz.index + 1) / quiz.length) * 100 +
        '%"></span></div><h3>' +
        q.question +
        '</h3><div class="quiz-options">' +
        q.options
          .map(
            (o, i) =>
              '<button class="quiz-option ' +
              (selected !== undefined
                ? i === q.answer
                  ? 'correct'
                  : selected === i
                    ? 'wrong'
                    : ''
                : '') +
              '" data-action="quiz-answer" data-id="' +
              i +
              '" ' +
              (selected !== undefined ? 'disabled' : '') +
              '><span>' +
              String.fromCharCode(65 + i) +
              '</span>' +
              e(o) +
              (selected !== undefined && i === q.answer ? icon('check') : '') +
              '</button>',
          )
          .join('') +
        '</div>' +
        (selected !== undefined
          ? '<p class="explanation">' +
            e(q.explanation) +
            '</p><button class="button primary" data-action="quiz-next">' +
            (state.quiz.index === quiz.length - 1 ? 'See result' : 'Next question') +
            icon('arrow') +
            '</button>'
          : '')) +
    '</div></div></section>'
  );
}
export function planner(state) {
  return (
    heading(
      'RESPONSIBLE VISIT PLANNER',
      'Plan your wildlife journey.',
      'Build a shortlist of destinations, add a date and keep your own notes. This is a planning tool, not a booking or live availability service.',
    ) +
    '<section class="shell section-block page-section"><div class="planner-layout"><div class="editorial-panel"><span class="eyebrow">CHOOSE DESTINATIONS</span><h2>Where do you want to go?</h2><div class="plan-picks">' +
    places
      .map(
        (p) =>
          '<button class="plan-pick ' +
          (state.plan.includes(p.id) ? 'active' : '') +
          '" data-action="plan-add" data-id="' +
          p.id +
          '" aria-pressed="' +
          state.plan.includes(p.id) +
          '"><span>' +
          icon('pin') +
          '<strong>' +
          p.name +
          '</strong></span>' +
          icon(state.plan.includes(p.id) ? 'check' : 'plus') +
          '</button>',
      )
      .join('') +
    '</div></div><div class="editorial-panel"><span class="eyebrow">YOUR PERSONAL ITINERARY</span><h2>' +
    state.plan.length +
    ' destinations selected</h2><div class="chosen">' +
    (state.plan.length
      ? state.plan
          .map((id, i) => {
            const p = places.find((x) => x.id === id);
            return (
              '<div><span class="destination-number">' +
              (i + 1) +
              '</span><span>' +
              e(p.name) +
              '</span><button class="icon-button" aria-label="Remove ' +
              e(p.name) +
              '" data-action="plan-add" data-id="' +
              id +
              '">' +
              icon('trash') +
              '</button></div>'
            );
          })
          .join('')
      : '<p class="muted">Select destinations to start your itinerary.</p>') +
    '</div><label class="field">Tentative visit date<input type="date" id="visit-date" value="' +
    e(state.visitDate) +
    '"></label><label class="field">Trip notes<textarea id="visit-notes" rows="3" placeholder="Transport, companions, guide, reminders…">' +
    e(state.visitNotes) +
    '</textarea></label><p class="small muted">Check official opening information and arrange guides before travelling. No guaranteed sightings.</p><button class="button primary" data-action="plan-download" ' +
    (!state.plan.length ? 'disabled' : '') +
    '>' +
    icon('download') +
    ' Download itinerary</button></div></div></section>'
  );
}
export function collection(state, all) {
  const list = all.filter((p) => state.saved.includes(p.id));
  return (
    heading(
      'MY COLLECTION / PRIVATE',
      'Your elephant collection.',
      'Saved stories, visit plans and your own private educational profiles. Everything is stored on this browser only.',
    ) +
    '<section class="shell section-block page-section">' +
    section('SAVED STORIES', list.length + ' saved ' + (list.length === 1 ? 'story' : 'stories')) +
    (list.length
      ? '<div class="profile-grid">' + list.map((p) => card(p, state.saved)).join('') + '</div>'
      : '<div class="empty"><span class="feature-icon">' +
        icon('heart') +
        '</span><h3>No saved stories yet</h3><p>Save a profile by selecting its heart icon.</p>' +
        button('Explore profiles', '#heritage', 'outline') +
        '</div>') +
    '</section><section class="shell section-block mini-banner"><div><span class="eyebrow">YOUR JOURNEY</span><h2>' +
    state.plan.length +
    ' destinations in your plan</h2></div>' +
    button('Manage visit plan', '#planner', 'outline', 'calendar') +
    '</section><section class="shell section-block"><div class="editorial-panel"><div class="section-heading"><div><span class="eyebrow">PROFILE WORKSHOP • LOCAL DEMO</span><h2>Create your own profile.</h2><p>This is not a public admin account. Custom profiles stay on this device.</p></div><button class="button primary" data-action="custom">' +
    icon('plus') +
    ' Add profile</button></div>' +
    (state.custom.length
      ? '<div class="profile-grid">' +
        state.custom.map((p) => card(p, state.saved)).join('') +
        '</div><div class="center"><button class="button outline" data-action="clear-custom">Remove all custom profiles</button></div>'
      : '<p class="muted">No custom profiles created yet.</p>') +
    '</div></section>'
  );
}
export const galleryItems = [
  ...places.map((p) => ({
    title: p.name,
    category: p.id === 'pinnawala' ? 'Conservation' : 'Wildlife',
    url: media[p.images[0]].path,
    source: p.images[0],
  })),
  ...[
    profiles[9],
    profiles[11],
    profiles[8],
    profiles[0],
    profiles[1],
    profiles[2],
    profiles[3],
    profiles[4],
    profiles[5],
    profiles[7],
    profiles[10],
  ].map((p) => ({
    title: p.name,
    category:
      p.category === 'wild'
        ? 'Wildlife'
        : p.category === 'conservation'
          ? 'Conservation'
          : 'Heritage',
    url: photo(p),
    source: p.image,
    representative: p.representative,
  })),
  {
    title: 'The Sri Lankan elephant',
    category: 'Wildlife',
    url: './assets/images/elephant.webp',
    source: profiles[6].image.includes('female')
      ? Object.keys(media).find((k) => media[k].path.endsWith('/elephant.webp'))
      : profiles[6].image,
  },
  { title: 'Forest & family', category: 'Wildlife', url: hero, generated: true },
];
export function gallery(state, embedded = false) {
  return (
    (embedded
      ? ''
      : heading(
          'PHOTO JOURNAL / VISUAL STORIES',
          'Scenes from elephant country.',
          'Browse wildlife and cultural imagery. Representative and AI-generated visuals are labelled.',
        )) +
    '<section class="shell section-block page-section"><div class="filter-tabs">' +
    ['All', 'Wildlife', 'Heritage', 'Conservation']
      .map(
        (x) =>
          '<button class="filter-tab ' +
          (state.gallery === x ? 'active' : '') +
          '" data-action="gallery-filter" data-id="' +
          x +
          '" aria-pressed="' +
          (state.gallery === x) +
          '">' +
          x +
          '</button>',
      )
      .join('') +
    '</div><div class="gallery-grid">' +
    galleryItems
      .map((p, i) => [p, i])
      .filter(([p]) => state.gallery === 'All' || p.category === state.gallery)
      .map(
        ([p, i]) =>
          '<button class="gallery-item" data-category="' +
          e(p.category) +
          '" data-action="gallery-open" data-id="' +
          i +
          '">' +
          img(p.url, p.title) +
          '<span><strong>' +
          e(p.title) +
          '</strong><small>' +
          e(
            p.generated
              ? 'AI illustration'
              : p.category + (p.representative ? ' · representative' : ''),
          ) +
          '</small></span>' +
          icon('image') +
          '</button>',
      )
      .join('') +
    '</div></section>'
  );
}
export function profileDialog(p, state) {
  return (
    '<div class="dialog-visual">' +
    img(photo(p), p.representative ? 'Representative image' : p.name, '', 'eager') +
    '</div><div class="dialog-body"><span class="eyebrow">' +
    e(categories[p.category] || p.category) +
    '</span><h2 id="dialog-title">' +
    e(p.name) +
    '</h2><p>' +
    e(p.desc) +
    '</p><dl class="details"><div><dt>Era</dt><dd>' +
    e(p.era) +
    '</dd></div><div><dt>Theme</dt><dd>' +
    e(p.theme) +
    '</dd></div><div><dt>Notes</dt><dd>' +
    e(p.note) +
    '</dd></div></dl><p>' +
    e(p.extra) +
    '</p><p class="small muted">' +
    (p.representative
      ? 'Representative image; not a verified portrait of the named elephant. '
      : '') +
    (media[p.image]
      ? 'Image: ' +
        e(media[p.image].author) +
        ' · ' +
        e(media[p.image].license) +
        ' · <a href="' +
        e(media[p.image].source) +
        '" target="_blank" rel="noopener noreferrer">Source ↗</a>'
      : p.category === 'custom'
        ? 'User-supplied image.'
        : '<a href="' +
          e(safeUrl(p.image) || '#credits') +
          '" target="_blank" rel="noopener noreferrer">Original image reference ↗</a>') +
    '</p><div class="actions"><button class="button primary" data-action="favorite" data-id="' +
    e(p.id) +
    '">' +
    icon('heart') +
    ' ' +
    (state.saved.includes(p.id) ? 'Remove saved' : 'Save story') +
    '</button><button class="button outline" data-action="copy-profile" data-id="' +
    e(p.id) +
    '">' +
    icon('copy') +
    ' Copy</button><button class="button outline" data-action="download-profile" data-id="' +
    e(p.id) +
    '">' +
    icon('download') +
    ' Download</button>' +
    (p.category !== 'custom'
      ? '<button class="button outline" data-action="share-profile" data-id="' +
        e(p.id) +
        '">' +
        icon('share') +
        ' Share</button>'
      : '') +
    '</div></div>'
  );
}
export function galleryDialog(i) {
  const p = galleryItems[i];
  const m = media[p.source];
  return (
    '<div class="lightbox"><div class="lightbox-image">' +
    img(p.url, p.title, '', 'eager') +
    '</div><div class="dialog-body"><span class="eyebrow">' +
    e(p.generated ? 'AI-generated illustration' : p.category) +
    '</span><h2 id="dialog-title">' +
    e(p.title) +
    '</h2><p class="small muted">' +
    (m
      ? e(m.author) +
        ' · ' +
        e(m.license) +
        ' · <a href="' +
        e(m.source) +
        '" target="_blank" rel="noopener noreferrer">Source ↗</a>'
      : p.generated
        ? 'Conceptual illustration generated for Gaja Wanshaya.'
        : p.representative
          ? 'Representative image.'
          : 'Original project image reference.') +
    '</p><div class="lightbox-nav"><button class="button outline" data-action="gallery-prev">← Previous</button><span>' +
    (i + 1) +
    ' / ' +
    galleryItems.length +
    '</span><button class="button outline" data-action="gallery-next">Next →</button></div></div></div>'
  );
}
export function about() {
  return (
    heading(
      'ABOUT THE PROJECT',
      'Discover. Understand. Protect.',
      'Gaja Wanshaya LK is a Sinhala-first educational portfolio project created by Lithira Liyanage.',
    ) +
    '<section class="shell section-block page-section"><article class="editorial-panel prose"><h2>Our purpose</h2><p>Celebrate Sri Lanka’s elephant heritage while encouraging responsible tourism, wildlife awareness and human–elephant coexistence. This independent educational site does not represent a government agency, booking service or live wildlife monitoring platform.</p><h2>Research & sources</h2><ul>' +
    census
      .map(
        (c) =>
          '<li><a href="' +
          c.url +
          '" target="_blank" rel="noopener noreferrer">' +
          e(c.source) +
          ' ↗</a></li>',
      )
      .join('') +
    '<li><a href="https://www.dwc.gov.lk/" target="_blank" rel="noopener noreferrer">Department of Wildlife Conservation ↗</a></li><li>Historical profiles migrated from the original project; independent verification is recommended for research or publication.</li></ul><h2>Privacy</h2><p>Favorites, learning progress, custom profiles and trip notes use local browser storage. There are no public user accounts, tracking or submissions.</p><h2>Photo journal</h2><p>The hero gallery includes two real location photographs and one clearly labelled generated illustration. Real photographs come from Wikimedia Commons. <a href="#credits">View image credits.</a></p><button class="button outline" data-action="audio">' +
    icon('audio') +
    ' Play / pause ambience</button><p class="small muted">Synthesised ambient sound; not a field recording.</p></article></section>'
  );
}
export function credits() {
  return (
    heading('ATTRIBUTION', 'Image credits', 'Media credits and licensing information.') +
    '<section class="shell section-block page-section"><article class="editorial-panel prose"><h2>Illustration</h2><p>AI-generated for Gaja Wanshaya LK. It is not a documentary photograph or evidence of a real sighting.</p><h2>Wikimedia Commons</h2>' +
    Object.values(media)
      .map(
        (m) =>
          '<p><strong>' +
          e(m.title) +
          '</strong><br>' +
          e(m.author) +
          ' · <a href="' +
          e(m.licenseUrl || m.source) +
          '" target="_blank" rel="noopener noreferrer">' +
          e(m.license) +
          '</a> · <a href="' +
          e(m.source) +
          '" target="_blank" rel="noopener noreferrer">Original file ↗</a><br><small>' +
          e(m.modified) +
          '</small></p>',
      )
      .join('') +
    '<p>Other historical image references retained from the original project link to Wikimedia Commons. Where a photo cannot load, a generic illustrated placeholder is displayed.</p><h2>Fonts</h2><p>Noto Sans Sinhala, licensed under the SIL Open Font License 1.1.</p></article></section>'
  );
}

export function compareDialog(items) {
  const row = (label, value) =>
    '<tr><th scope="row">' +
    label +
    '</th>' +
    items.map((p) => '<td>' + e(value(p)) + '</td>').join('') +
    '</tr>';
  return (
    '<div class="dialog-body compare-dialog"><span class="eyebrow">ELEPHANT FIELD GUIDE</span><h2 id="dialog-title">Compare elephant profiles</h2><p>Compare stories and educational context side by side. Representative photos are labelled.</p><div class="compare-scroll"><table><thead><tr><th scope="col">Profile</th>' +
    items
      .map(
        (p) =>
          '<th scope="col">' +
          img(photo(p), p.name, '', 'eager') +
          '<strong>' +
          e(p.name) +
          '</strong>' +
          (p.representative ? '<small>Representative image</small>' : '') +
          '</th>',
      )
      .join('') +
    '</tr></thead><tbody>' +
    row('Category', (p) => categories[p.category] || p.category) +
    row('Era', (p) => p.era) +
    row('Type', (p) => p.type) +
    row('Theme', (p) => p.theme) +
    row('Story', (p) => p.short) +
    '</tbody></table></div><div class="actions"><button class="button outline" data-action="compare-clear">Clear comparison</button><button class="button primary" data-action="close-dialog">Done ' +
    icon('check') +
    '</button></div></div>'
  );
}
