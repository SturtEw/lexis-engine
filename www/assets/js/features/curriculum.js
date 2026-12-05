/**
 * Lexis Engine - Curriculum Loader & Filter
 * Loads curriculum.json and provides filtered access by domain/mode
 */

import { state } from '../core/state.js';

let curriculumCache = null;
let curriculumPromise = null;

/**
 * Guard: a curriculum without the "core" track is an old copy (service worker
 * or WebView cache). Drop the caches and reload once. Returns true if reloading.
 */
async function clearStaleCopies() {
  try {
    if (sessionStorage.getItem('lexis:stale-curriculum')) return false;
    sessionStorage.setItem('lexis:stale-curriculum', '1');
    const regs = await navigator.serviceWorker?.getRegistrations?.() || [];
    await Promise.all(regs.map(r => r.unregister()));
    if (window.caches) {
      const names = await caches.keys();
      await Promise.all(names.filter(n => n.startsWith('lexis-engine-')).map(n => caches.delete(n)));
    }
    location.reload();
    return true;
  } catch {
    return false;
  }
}

export class Curriculum {
  static async load() {
    if (curriculumCache) return curriculumCache;
    if (curriculumPromise) return curriculumPromise;

    curriculumPromise = (async () => {
      try {
        const response = await fetch('./assets/data/curriculum.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('Failed to load curriculum');
        const data = await response.json();
        if (!data?.domains?.tech?.core && await clearStaleCopies()) return new Promise(() => {});
        curriculumCache = data;
        return curriculumCache;
      } catch (e) {
        console.error('Curriculum load failed:', e);
        // Fallback minimal curriculum
        curriculumCache = {
          version: '1.0',
          levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
          domains: {
            tech: {
              name: 'Tecnologia & Desenvolvimento',
              speaking: { A1: { modules: [] } }
            }
          }
        };
        return curriculumCache;
      }
    })();

    return curriculumPromise;
  }

  static getCurriculum() {
    return curriculumCache;
  }

  /**
   * Resolve qual trilha (área + habilidade) atende o nível pedido.
   * Ordem: trilha própria da habilidade -> 'core' da área (todas as
   * habilidades estudam a trilha completa; cada lição traz a dica do foco
   * escolhido) -> 'speaking' (formato antigo). Retorna null se a área não
   * tiver nada nesse nível; a tela de estudo mostra então as trilhas disponíveis.
   */
  static resolveTrack(level) {
    if (!curriculumCache) return null;
    const domain = this.getCurrentDomain();
    const mode = this.getCurrentMode();
    const domainData = curriculumCache.domains[domain];
    if (!domainData) return null;
    for (const m of [mode, 'core', 'speaking']) {
      const levelData = domainData[m]?.[level];
      if (levelData?.modules?.length) {
        return { domain, mode: m, data: levelData, exact: m === mode || m === 'core' };
      }
    }
    return null;
  }

  static getLevel(level) {
    return this.resolveTrack(level)?.data || null;
  }

  /** Lista as trilhas que têm lições neste nível (para a tela de "sem conteúdo"). */
  static getAvailableTracks(level) {
    if (!curriculumCache) return [];
    const tracks = [];
    for (const [domainId, domainData] of Object.entries(curriculumCache.domains)) {
      for (const [mode, modeData] of Object.entries(domainData)) {
        if (mode === 'name' || typeof modeData !== 'object') continue;
        if (modeData[level]?.modules?.length) {
          tracks.push({ domainId, domainName: domainData.name, mode: mode === 'core' ? 'full' : mode });
        }
      }
    }
    return tracks;
  }

  static getModule(level, moduleIndex) {
    const levelData = this.getLevel(level);
    if (!levelData || !levelData.modules) return null;
    return levelData.modules[moduleIndex] || null;
  }

  static getLesson(level, moduleIndex, lessonIndex) {
    const module = this.getModule(level, moduleIndex);
    if (!module || !module.lessons) return null;
    return module.lessons[lessonIndex] || null;
  }

  static getExam(level) {
    const levelData = this.getLevel(level);
    if (!levelData) return null;
    // Real exam from curriculum.json, if any. exam.js completes it with lesson
    // exercises and the level bank (question-bank.js).
    return levelData.exam || null;
  }

  static getNextLesson(currentLevel, currentModule, currentLesson) {
    const levelData = this.getLevel(currentLevel);
    if (!levelData || !levelData.modules) return null;

    const currentModuleData = levelData.modules[currentModule];
    if (!currentModuleData || !currentModuleData.lessons) return null;

    // Next lesson in same module
    if (currentLesson + 1 < currentModuleData.lessons.length) {
      return {
        level: currentLevel,
        module: currentModule,
        lesson: currentLesson + 1,
        data: currentModuleData.lessons[currentLesson + 1]
      };
    }

    // First lesson of next module
    if (currentModule + 1 < levelData.modules.length) {
      const nextModule = levelData.modules[currentModule + 1];
      if (nextModule.lessons && nextModule.lessons.length > 0) {
        return {
          level: currentLevel,
          module: currentModule + 1,
          lesson: 0,
          data: nextModule.lessons[0]
        };
      }
    }

    // No more lessons - exam time
    return { action: 'exam', level: currentLevel };
  }

  /** Área do aluno. "Personalizada" (custom) e áreas sem trilha usam Negócios, a mais geral. */
  static getCurrentDomain() {
    const id = state.get('user.domainId') || 'tech';
    if (curriculumCache && !curriculumCache.domains?.[id]) {
      return curriculumCache.domains?.business ? 'business' : Object.keys(curriculumCache.domains || {})[0] || id;
    }
    return id;
  }

  static getCurrentMode() {
    return state.get('user.interactionMode') || 'speaking';
  }

  static getAllLevels() {
    return curriculumCache?.levels || ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  }

  static getLevelIndex(level) {
    const levels = this.getAllLevels();
    return levels.indexOf(level);
  }

  static getNextLevel(level) {
    const levels = this.getAllLevels();
    const idx = levels.indexOf(level);
    if (idx >= 0 && idx < levels.length - 1) {
      return levels[idx + 1];
    }
    return null;
  }

  static filterByDomainMode(domain, mode) {
    if (!curriculumCache) return null;
    const domainData = curriculumCache.domains[domain];
    if (!domainData) return null;
    return domainData[mode] || null;
  }
}

export default Curriculum;