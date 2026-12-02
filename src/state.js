const prefix = 'gaja:v2:';
export function read(key, fallback, validate = () => true) {
  try {
    const raw = localStorage.getItem(prefix + key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    return validate(value) ? value : fallback;
  } catch {
    return fallback;
  }
}
export function write(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export function legacy(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
export function escapeHtml(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}
export function safeUrl(url) {
  if (typeof url !== 'string') return '';
  if (/^\.\/assets\/[a-z0-9/_.-]+$/i.test(url)) return url;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.href : '';
  } catch {
    return '';
  }
}
export function searchProfiles(profiles, query = '', category = 'all', order = 'featured') {
  const q = query.trim().toLocaleLowerCase();
  const result = profiles.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!q ||
        [p.name, p.type, p.era, p.theme, p.short, ...(Array.isArray(p.tags) ? p.tags : [])]
          .join(' ')
          .toLocaleLowerCase()
          .includes(q)),
  );
  return order === 'name' ? result.sort((a, b) => a.name.localeCompare(b.name, 'si')) : result;
}
export function calculateQuiz(answers, questions) {
  return questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
}
export function uniqueToggle(list, id) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}
export function validateCustom(name, description, image = '') {
  return (
    typeof name === 'string' &&
    name.trim().length >= 2 &&
    name.trim().length <= 80 &&
    typeof description === 'string' &&
    description.trim().length >= 10 &&
    description.length <= 800 &&
    (!image || safeUrl(image).startsWith('https://'))
  );
}
