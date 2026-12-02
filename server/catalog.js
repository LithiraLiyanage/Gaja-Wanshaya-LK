import { profiles, places } from '../src/data/catalog.js';
import { media } from '../src/data/media.js';
import { searchProfiles } from '../src/state.js';
export function catalogResponse(params = new URLSearchParams()) {
  const type = params.get('type') || 'profiles',
    id = params.get('id'),
    query = params.get('q') || '',
    category = params.get('category') || 'all',
    order = params.get('sort') || 'featured';
  if (!['profiles', 'places', 'all'].includes(type))
    return { status: 400, body: { error: 'Invalid type. Use profiles, places, or all.' } };
  if (query.length > 150) return { status: 400, body: { error: 'Search query is too long.' } };
  if (!['all', 'famous', 'ceremonial', 'historical', 'wild', 'conservation'].includes(category))
    return { status: 400, body: { error: 'Unknown category.' } };
  if (!['featured', 'name'].includes(order))
    return { status: 400, body: { error: 'Unknown sort order.' } };
  const list = type === 'places' ? places : searchProfiles(profiles, query, category, order);
  const shape = (p) => ({
    ...p,
    ...(p.image
      ? { imageAsset: media[p.image]?.path || null, attribution: media[p.image] || null }
      : {}),
  });
  if (id) {
    const item = list.find((x) => x.id === id);
    return item
      ? { status: 200, body: { data: shape(item) } }
      : { status: 404, body: { error: 'Not found' } };
  }
  return {
    status: 200,
    body:
      type === 'all'
        ? {
            data: { profiles: list.map(shape), places },
            meta: { educational: true, liveSightings: false },
          }
        : { data: list.map(shape), count: list.length },
  };
}
