/**
 * CEW English - Loads the content files generated from content/ (other than
 * the curriculum): stories.json (Story Mode) and, from Phase 4, listening and
 * dialogues. Each file is fetched once; a failed fetch gives an empty set so
 * a screen can show "sem conteúdo" instead of breaking.
 */

const cache = new Map();

export function loadContent(name, empty) {
  if (!cache.has(name)) {
    cache.set(name, fetch(`./assets/data/${name}.json`, { cache: 'no-cache' })
      .then(r => { if (!r.ok) throw new Error(`${name}.json: ${r.status}`); return r.json(); })
      .catch(e => { console.warn('Conteúdo indisponível:', e.message); cache.delete(name); return empty; }));
  }
  return cache.get(name);
}

export const loadStories = () => loadContent('stories', { version: 0, stories: [] });
