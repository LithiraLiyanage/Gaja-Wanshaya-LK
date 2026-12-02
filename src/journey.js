// The original single-page journey, composed from the same modular views and state.
import * as view from './view.js';
import { icon } from './icons.js';
import { escapeHtml as e } from './state.js';
import { census } from './data/learning.js';

export const sections = [
  'about',
  'map',
  'profiles',
  'story',
  'perahera',
  'gallery',
  'facts',
  'conservation',
  'checklist',
  'quiz',
  'planner',
  'admin',
  'pledge',
  'finalCta',
];
export const journeySlides = [
  ...view.heroSlides.slice(0, 2),
  {
    url: './assets/images/mother-calf.webp',
    caption: 'A mother and her calf · Sri Lankan elephants',
    credit: 'Photo: Charles J. Sharp · CC BY-SA 4.0',
  },
  {
    url: './assets/images/elephant.webp',
    caption: 'Elephas maximus maximus · Sri Lankan elephant',
    credit: 'Photo: Ulf Rydin · CC BY-SA 3.0',
  },
];
const btn = (title, id, style = 'primary', symbol = 'arrow') =>
  '<a class="button ' + style + '" href="#home/' + id + '">' + title + ' ' + icon(symbol) + '</a>';
const title = (k, h, p) =>
  '<div class="shell journey-heading"><div><span class="eyebrow">' +
  k +
  '</span><h2>' +
  h +
  '</h2></div><p>' +
  p +
  '</p></div>';
const section = (id, k, h, p, html, klass = '') =>
  '<section class="journey-section ' +
  klass +
  '" id="journey-' +
  id +
  '">' +
  title(k, h, p) +
  html +
  '</section>';
// Each reused page defines top-level section blocks. Use the first/second blocks
// rather than copying their content or maintaining a separate data model.
const blocks = (html) => html.match(/<section\b[\s\S]*?<\/section>/g) || [];
const imageButton = (url, label, cls = '') => {
  const index = view.galleryItems.findIndex((item) => item.url === url);
  const image = view.img(url, label);
  return index >= 0
    ? '<button class="journey-photo ' +
        cls +
        '" data-action="gallery-open" data-id="' +
        index +
        '" aria-label="View ' +
        e(label) +
        '">' +
        image +
        '<span>' +
        e(label) +
        icon('image') +
        '</span></button>'
    : '<div class="journey-photo ' + cls + '">' + image + '<span>' + e(label) + '</span></div>';
};
function hero(state) {
  const i = state.heroSlide % journeySlides.length;
  const slide = journeySlides[i];
  return (
    '<section class="hero journey-hero" id="journey-home"><div class="leaf-layer" aria-hidden="true">' +
    Array.from(
      { length: 9 },
      (_, n) => '<span style="--n:' + n + '">' + icon('leaf') + '</span>',
    ).join('') +
    '</div><div class="shell journey-hero-grid"><div class="journey-intro"><div class="hero-tag"><span></span> ශ්‍රී ලංකාවේ ජීවමාන උරුමය <i></i> SRI LANKA</div><h1><span>ගජ වංශය <em>LK</em></span><br>ලංකාවේ<br> අලි ඇතුන්</h1><p>අපේ වනයේ තේජස, පෙරහැරේ ගෞරවය සහ අනාගතයේ බලාපොරොත්තුව. ශ්‍රී ලංකාවේ අලි ඇතුන්ගේ ජීවිත, ඉතිහාසය හා සංරක්ෂණය ගවේෂණය කරමු.</p><div class="actions">' +
    btn('ප්‍රසිද්ධ අලි බලන්න', 'profiles', 'primary', 'arrow') +
    btn('අලි සිතියම', 'map', 'glass', 'map') +
    '<button class="button glass journey-audio" title="Optional synthesized ambience (not a field recording)" data-action="audio" aria-pressed="false">' +
    icon('audio') +
    ' <span>වනයේ හඬ</span></button></div><div class="journey-hero-stats"><div><strong>7,451</strong><span>2024 survey estimate</span></div><div><strong>12</strong><span>Elephant stories</span></div><div><strong>06</strong><span>Wildlife destinations</span></div></div><a class="journey-scroll-hint" href="#home/about"><span>↓</span> SCROLL TO DISCOVER</a></div><div class="journey-slider" aria-label="Wildlife photo slideshow"><div class="slider-images">' +
    journeySlides
      .map(
        (p, n) =>
          '<div class="journey-slide ' +
          (n === i ? 'active' : '') +
          '" aria-hidden="' +
          (n !== i) +
          '">' +
          view.img(p.url, p.caption, '', n === i ? 'eager' : 'lazy') +
          '</div>',
      )
      .join('') +
    '</div><div class="journey-slider-overlay"></div><div class="slider-top"><span class="slider-label"><i></i> FIELD NOTES / SRI LANKA</span><span id="hero-index">0' +
    (i + 1) +
    ' / 0' +
    journeySlides.length +
    '</span></div><button class="slider-expand" data-action="hero-photo" aria-label="Open current slideshow photo">' +
    icon('image') +
    '</button><button class="slider-arrow slider-prev" data-action="hero-prev" aria-label="Previous hero image">‹</button><button class="slider-arrow slider-next" data-action="hero-next" aria-label="Next hero image">›</button><div class="slider-bottom"><span class="slider-kicker">INTO THE WILD</span><h2>අලි ඇතුන්ගේ තේජස</h2><p id="hero-caption">' +
    e(slide.caption) +
    '</p><div class="slider-footer"><span class="hero-credit">' +
    e(slide.credit) +
    '</span><div class="slider-dots">' +
    journeySlides
      .map(
        (_, n) =>
          '<button data-action="hero-dot" data-id="' +
          n +
          '" class="' +
          (n === i ? 'active' : '') +
          '" aria-label="Show hero photo ' +
          (n + 1) +
          '" aria-pressed="' +
          (n === i) +
          '"></button>',
      )
      .join('') +
    '<button class="slider-play" data-action="hero-play" aria-label="' +
    (state.heroPlaying ? 'Pause slideshow' : 'Play slideshow') +
    '" aria-pressed="' +
    !!state.heroPlaying +
    '">' +
    icon(state.heroPlaying ? 'pause' : 'play') +
    '</button></div></div></div></div></div></section>'
  );
}
function stats() {
  const values = [
    [7451, '7,451', 'වන අලි ඇස්තමේන්තුව', '2024 wildlife survey', census[1].url, 0],
    [
      3.5,
      '3.5 m',
      'උපරිම උරහිස් උස',
      'Reported species range',
      'https://doi.org/10.1007/s10531-023-02650-7',
      1,
    ],
    [
      5000,
      '5,000 kg',
      'වාර්තා වූ බර',
      'Approximate upper range',
      'https://doi.org/10.1007/s10531-023-02650-7',
      0,
    ],
    [
      7.3,
      '7.3%',
      'පිරිමි අලින් අතර දළ ඇතුන්',
      'Historical 1994 estimate · FAO',
      'https://www.fao.org/4/ac774e/ac774e0g.htm',
      1,
    ],
  ];
  return (
    '<div class="journey-stats"><div class="shell journey-stat-grid">' +
    values
      .map(
        ([n, display, h, p, url, dec], i) =>
          '<article><span class="stat-num">0' +
          (i + 1) +
          '</span><strong><span data-count="' +
          n +
          '" data-decimals="' +
          dec +
          '">' +
          display.split(' ')[0].replace('%', '') +
          '</span>' +
          (display.includes(' ') ? ' ' + display.split(' ')[1] : display.endsWith('%') ? '%' : '') +
          '</strong><h3>' +
          h +
          '</h3><a href="' +
          url +
          '" target="_blank" rel="noopener noreferrer">' +
          p +
          ' ' +
          icon('diagonal') +
          '</a></article>',
      )
      .join('') +
    '</div></div>'
  );
}
function about() {
  return (
    '<div class="shell species-grid">' +
    [
      ['leaf', 'පරිසර ඉංජිනේරුවන්', 'බීජ පතුරවා වනාන්තර නැවත වර්ධනය කිරීමට අලි ඇතුන් දායක වේ.', 'facts'],
      [
        'book',
        'සංස්කෘතික සංකේතය',
        'විහාරස්ථාන, පෙරහැර, ජනකතා සහ රාජකීය ඉතිහාසය සමඟ බැඳුණු උරුමයකි.',
        'perahera',
      ],
      ['award', 'රාජ අලි මතකය', 'රාජා, නැදුන්ගමුවේ රාජා සහ අනෙකුත් දළ ඇතුන්ගේ කතා සොයා බලන්න.', 'profiles'],
      [
        'shield',
        'සංරක්ෂණ අවශ්‍යතාව',
        'වාසස්ථාන අහිමිවීම සහ මනුෂ්‍ය–අලි ගැටුම පිළිබඳ දැනුවත් වෙමු.',
        'conservation',
      ],
    ]
      .map(
        ([i, t, d, url], n) =>
          '<a class="species-card" href="#home/' +
          url +
          '"><span class="feature-icon">' +
          icon(i) +
          '</span><span class="species-index">0' +
          (n + 1) +
          '</span><h3>' +
          t +
          '</h3><p>' +
          d +
          '</p><span class="text-button">Discover ' +
          icon('arrow') +
          '</span></a>',
      )
      .join('') +
    '</div>'
  );
}
function history() {
  return (
    '<div class="shell journey-history"><div class="history-image">' +
    imageButton('./assets/images/elephant.webp', 'ශ්‍රී ලංකා අලියා') +
    '<blockquote>“අලියා රැකීම කියන්නේ වනය, ජලය, සංස්කෘතිය සහ අනාගත පරපුර රැකීමයි.”</blockquote></div><div class="journey-timeline">' +
    [
      ['පුරාණ රාජ අලි', 'රජ සමයේ යුධ, ගමන්, රාජකීය සහ සංස්කෘතික කාර්යයන් සඳහා අලි වැදගත් ස්ථානයක් ගත්තේය.'],
      ['විහාර සහ පෙරහැර උරුමය', 'දළදා පෙරහැර හා විහාරස්ථාන සංස්කෘතිය තුළ දළ ඇතුන්ට විශේෂ තැනක් ඇත.'],
      ['වනජීවී සංචාරක යුගය', 'යාල, උඩවලව සහ මින්නේරිය වැනි ජාතික උද්‍යාන ස්වභාවික අලි නිරීක්ෂණයට ජනප්‍රිය විය.'],
      ['සංරක්ෂණ අවබෝධය', 'අද වාසස්ථාන, අලි ගමන් මාර්ග සහ අලි ඇතුන්ගේ සුභසාධනය ආරක්ෂා කිරීම අත්‍යවශ්‍යයි.'],
    ]
      .map(
        ([t, d], n) =>
          '<article><span>0' +
          (n + 1) +
          '</span><div><h3>' +
          t +
          '</h3><p>' +
          d +
          '</p></div></article>',
      )
      .join('') +
    '</div></div>'
  );
}
function perahera() {
  return (
    '<div class="shell perahera-layout"><div class="perahera-copy"><div class="feature-icon">' +
    icon('award') +
    '</div><h3>ගෞරවය සහ තේජස</h3><ol><li>රාජ අලි පෙරහැරේ ආගමික හා සංස්කෘතික උරුමය නිරූපණය කරයි.</li><li>කරඬුව වැඩමවීම පෙරහැර ඉතිහාසයේ විශේෂ අංගයකි.</li><li>බෙර, නර්තන සහ පන්දම් අතර අලි ඇතුන්ගේ දායකත්වය කැපී පෙනේ.</li></ol><p>සංස්කෘතියට ගරු කරන අතර අලි ඇතුන්ගේ සුභසාධනය හා ආරක්ෂාවටත් ප්‍රමුඛත්වය දෙමු.</p>' +
    btn('අලි ඇතුන්ගේ කතා', 'profiles', 'glass', 'book') +
    '</div><div class="perahera-photos">' +
    imageButton('./assets/images/raja.webp', 'මළිගාවේ රාජා') +
    imageButton('./assets/images/perahera.webp', 'ඇසළ පෙරහැර') +
    imageButton('./assets/images/nadungamuwa.webp', 'නැදුන්ගමුවේ රාජා') +
    '</div></div>'
  );
}
function workshop(state) {
  return (
    '<div class="shell journey-form-grid"><form class="editorial-panel form-stack" id="journey-custom-form"><span class="eyebrow">PRIVATE PROFILE WORKSHOP</span><h3>අලුත් Profile එකක් එකතු කරන්න</h3><label class="field">අලියාගේ නම<input name="name" required minlength="2" maxlength="80" placeholder="උදා: අලුත් රාජා"></label><label class="field">Image URL (optional)<input name="image" type="url" placeholder="https://…"></label><label class="field">කෙටි විස්තරය<textarea name="description" required minlength="10" maxlength="800" rows="4" placeholder="මෙම අලියා ගැන විස්තරයක්…"></textarea></label><p class="small muted">Use a photo you own or have permission to use.</p><button type="submit" class="button primary">' +
    icon('plus') +
    ' Profile add කරන්න</button><p class="form-error" role="alert"></p></form><div class="workshop-side"><span class="eyebrow">YOUR FIELD JOURNAL</span><h3>ඔබේම elephant collection එක.</h3><p>ඔයා එකතු කරන profile, favorites හා learning progress රඳවා ගන්නේ මේ browser එකේ පමණයි. මෙය shared admin dashboard එකක් නොවේ.</p><div class="journal-counts"><div><strong>' +
    state.custom.length +
    '</strong><span>Custom profiles</span></div><div><strong>' +
    state.saved.length +
    '</strong><span>Saved stories</span></div><div><strong>' +
    state.plan.length +
    '</strong><span>Planned places</span></div></div><div class="actions"><a class="button primary" href="#collection">My collection ' +
    icon('arrow') +
    '</a><button class="button outline" data-action="clear-custom" ' +
    (!state.custom.length ? 'disabled' : '') +
    '>' +
    icon('trash') +
    ' Clear custom profiles</button></div></div></div>'
  );
}
function pledge(state) {
  return (
    '<div class="shell journey-form-grid"><form class="editorial-panel form-stack" id="journey-pledge-form"><span class="eyebrow">MAKE A DIFFERENCE</span><h3>ඔබේ පොරොන්දුව</h3><label class="field">ඔබේ නම (optional)<input name="name" minlength="3" maxlength="80" placeholder="ඔබේ නම"></label><label class="field">Email (optional)<input name="email" type="email" placeholder="you@example.com"></label><label class="field">ඔබේ පණිවිඩය<textarea name="pledge" required minlength="10" maxlength="1000" rows="5" placeholder="අලි ඇතුන් සුරැකීමට මම…">' +
    e(state.pledge || '') +
    '</textarea></label><p class="small muted">Private demo: name and email are never saved or sent. Only your pledge text stays on this device.</p><div class="actions"><button type="submit" class="button primary">' +
    icon('shield') +
    ' මම සහාය දෙනවා</button><button type="button" class="button outline" data-action="pledge-download" ' +
    (!state.pledge ? 'disabled' : '') +
    '>' +
    icon('download') +
    ' Download</button></div>' +
    (state.pledge
      ? '<p class="pledge-success" role="status">' + icon('check') + ' ඔබගේ පොරොන්දුව save කර ඇත.</p>'
      : '') +
    '</form><div class="pledge-side"><div class="pledge-image">' +
    view.img('./assets/images/mother-calf.webp', 'Elephant mother and calf') +
    '</div><div><span class="eyebrow">SMALL ACTIONS. BIG IMPACT.</span><h3>අපිට කරන්න පුළුවන් දේවල්</h3><ul><li>ජාතික උද්‍යානවලට කසළ නොදමන්න.</li><li>වන අලි ඇතුන්ට ආහාර නොදෙන්න.</li><li>අලි මාර්ග සහ වාසස්ථාන ආරක්ෂා කරන්න.</li><li>ආරක්ෂිත දුරක් තබාගන්න.</li><li>අලි ඇතුන්ගේ සුභසාධනය ගැන දැනුවත් කරන්න.</li></ul></div></div></div>'
  );
}
export function journey(state) {
  const conservation = blocks(view.conservation(state));
  const learning = blocks(view.learn(state));
  return (
    '<div class="journey">' +
    hero(state) +
    stats() +
    '<nav class="journey-index shell" aria-label="Jump to a section"><span>EXPLORE THE JOURNEY</span>' +
    [
      ['about', 'Species'],
      ['map', 'Map'],
      ['profiles', 'Stories'],
      ['story', 'History'],
      ['perahera', 'Perahera'],
      ['gallery', 'Gallery'],
      ['facts', 'Facts'],
      ['conservation', 'Conservation'],
      ['checklist', 'Checklist'],
      ['quiz', 'Quiz'],
      ['planner', 'Plan'],
      ['admin', 'Workshop'],
      ['pledge', 'Pledge'],
    ]
      .map(([id, t]) => '<a href="#home/' + id + '">' + t + '</a>')
      .join('') +
    '</nav>' +
    section(
      'about',
      '01 / SPECIES + HERITAGE',
      'අලියා — ජීවමාන උරුමයක්',
      'පරිසරය, සංස්කෘතිය සහ වනජීවී අනාගතය අතර අද්විතීය බැඳීම.',
      about(),
    ) +
    section(
      'map',
      '02 / REAL ELEPHANT MAP',
      'ශ්‍රී ලංකාවේ අලි ඇතුන්ගේ වාසස්ථාන',
      'සිතියමේ ස්ථානයක් තෝරා සැබෑ ඡායාරූප, විස්තර හා සම්බන්ධ අලි ඇතුන්ගේ කතා බලන්න.',
      view.mapView(state, true),
      'journey-tint',
    ) +
    section(
      'profiles',
      '03 / ELEPHANT ENCYCLOPEDIA',
      'ලංකාවේ ප්‍රසිද්ධ අලි ඇතුන්',
      'නමකින් සොයන්න, කතා කියවන්න, කැමති profiles save කරගන්න.',
      view.heritage(state, true),
    ) +
    section(
      'story',
      '04 / HISTORY TIMELINE',
      'ශ්‍රී ලංකා අලි උරුමයේ කාල රේඛාව',
      'පුරාණ රාජ අලි සිට වර්තමාන සංරක්ෂණය දක්වා.',
      history(),
      'journey-tint',
    ) +
    section(
      'perahera',
      '05 / PERAHERA HERITAGE',
      'පෙරහැරේ රාජ අලි',
      'ශ්‍රී ලංකාවේ සංස්කෘතික උරුමයේ සදාතනික මතකයන්.',
      perahera(),
      'journey-dark',
    ) +
    section(
      'gallery',
      '06 / PHOTO JOURNAL',
      'ලස්සන අලි රූප එකතුව',
      'සැබෑ ඡායාරූප, ඡායාරූප ශිල්පීන්ගේ ගෞරවය සහ full-screen photo viewer.',
      view.gallery(state, true),
    ) +
    section(
      'facts',
      '07 / DID YOU KNOW?',
      'අලි ඇතුන් ගැන රසවත් කරුණු',
      'අලි ඇතුන්ගේ සමාජ ජීවිතය, පරිසරය සහ පැවැත්ම ගැන දැනගනිමු.',
      learning[0],
      'journey-tint',
    ) +
    section(
      'conservation',
      '08 / CONSERVATION DASHBOARD',
      'අලි ඇතුන් සුරකිමු',
      'මූලාශ්‍ර සහිත ජනගහන ඇස්තමේන්තු, ප්‍රධාන තර්ජන සහ සංරක්ෂණ අවබෝධය.',
      conservation[0],
    ) +
    section(
      'checklist',
      '09 / ETHICAL TOURISM',
      'Responsible Visitor Checklist',
      'Checklist එක සම්පූර්ණ කර Elephant Guardian badge එක ලබාගන්න.',
      conservation[1],
      'journey-tint',
    ) +
    section(
      'quiz',
      '10 / KNOWLEDGE CHALLENGE',
      'ඔයා අලි ඇතුන් ගැන කොපමණ දන්නවාද?',
      'ප්‍රශ්න හයකට පිළිතුරු දෙන්න. ඔයාගේ progress සහ personal best එක save වෙනවා.',
      learning[1],
    ) +
    section(
      'planner',
      '11 / VISIT PLANNER',
      'ඔයාගේ wildlife journey එක සැලසුම් කරන්න',
      'ස්ථාන තෝරන්න, දිනයක් සහ සටහන් එකතු කර itinerary එක download කරන්න.',
      blocks(view.planner(state))[0],
      'journey-tint',
    ) +
    section(
      'admin',
      '12 / ADMIN DEMO',
      'අලුත් Elephant Profile එකක් සාදන්න',
      'Private local demo එකක් — custom profile එක refresh කළත් නැති වෙන්නේ නැහැ.',
      workshop(state),
    ) +
    section(
      'pledge',
      '13 / SAVE ELEPHANTS',
      'අලියා සුරකිමු — ඔබේ pledge එක',
      'අනාගත පරපුර වෙනුවෙන් අලි ඇතුන් රැකගැනීමට පොරොන්දුවක් දෙන්න.',
      pledge(state),
      'journey-tint',
    ) +
    '<section id="journey-finalCta" class="journey-final"><div class="shell final-content"><div><span class="eyebrow">OUR SHARED FUTURE / අපේ වගකීම</span><h2>අලියා රැකීම — වනය, ජලය සහ අනාගතය රැකීමයි.</h2><p>Discover. Understand. Protect.</p><div class="actions">' +
    btn('Checklist කරන්න', 'checklist', 'primary', 'shield') +
    btn('Profiles බලන්න', 'profiles', 'glass', 'book') +
    '</div></div><img src="./assets/brand.svg" alt="" loading="lazy"></div></section></div>'
  );
}
