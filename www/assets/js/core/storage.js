/**
 * Lexis Engine - localStorage Persistence Layer
 * Versioned schema with migration, debounced saves, export/import
 */

import { SCHEMA_VERSION, defaultState, migrate as migrateState } from './migrations.js';

const STORAGE_KEY = 'lexis:v1';
const BACKUP_KEY = 'lexis:v1:backup';
const STORAGE_VERSION = SCHEMA_VERSION;
const SAVE_DEBOUNCE_MS = 300;

let saveTimeout = null;
let isSaving = false;
let pendingResolves = [];
let latestState = null;
// What this page last read or wrote. flush() writes only if the stored copy is
// still that one: a restore from the cloud, an import or a reset that wrote
// localStorage and reloads must not be overwritten by the page going away.
let knownRaw;

function write(state, { urgent = false } = {}) {
  clearTimeout(saveTimeout);
  saveTimeout = null;
  const waiting = pendingResolves.splice(0);
  isSaving = true;
  try {
    const toSave = {
      ...state,
      _version: STORAGE_VERSION,
      _savedAt: Date.now()
    };
    const raw = JSON.stringify(toSave);
    localStorage.setItem(STORAGE_KEY, raw);
    knownRaw = raw;
    // cloud-sync.js listens and uploads to Firestore when signed in
    window.dispatchEvent(new CustomEvent('lexis:saved', { detail: { urgent } }));
  } catch (e) {
    console.error('Storage save failed:', e);
  } finally {
    isSaving = false;
    waiting.forEach(r => r());
  }
}

export class Storage {
  static load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      knownRaw = raw;
      if (!raw) return defaultState();

      const parsed = JSON.parse(raw);
      // Keep the progress as it was before its first upgrade, to roll back by hand.
      if ((parsed._version || 0) < STORAGE_VERSION && !localStorage.getItem(BACKUP_KEY)) {
        try { localStorage.setItem(BACKUP_KEY, raw); } catch { /* storage full: go on */ }
      }
      return this.migrate(parsed);
    } catch (e) {
      console.error('Storage load failed:', e);
      return defaultState();
    }
  }

  static save(state) {
    latestState = state;
    if (isSaving) return Promise.resolve();

    clearTimeout(saveTimeout);
    return new Promise((resolve) => {
      // A newer save replaces the timer: resolve every waiting caller when the
      // write happens, or an earlier `await Storage.save()` would hang forever.
      pendingResolves.push(resolve);
      saveTimeout = setTimeout(() => write(latestState), SAVE_DEBOUNCE_MS);
    });
  }

  /**
   * Write right now, with no debounce: after every answer, so closing the
   * app a moment later loses nothing. cloud-sync uploads it sooner, too.
   */
  static saveNow(state) {
    latestState = state;
    write(state, { urgent: true });
  }

  /** Write a save that is still waiting for its debounce (app going away). */
  static flush() {
    if (!saveTimeout || !latestState) return;
    if (knownRaw !== undefined && localStorage.getItem(STORAGE_KEY) !== knownRaw) {
      clearTimeout(saveTimeout); // someone else wrote it (restore, import, reset)
      saveTimeout = null;
      return;
    }
    write(latestState, { urgent: true });
  }

  /** Any saved version -> current schema (see migrations.js). */
  static migrate(data) {
    return migrateState(data);
  }

  static exportJSON() {
    try {
      const data = this.load();
      const exportData = {
        version: STORAGE_VERSION,
        exportedAt: new Date().toISOString(),
        data
      };
      return JSON.stringify(exportData, null, 2);
    } catch (e) {
      console.error('Export failed:', e);
      return null;
    }
  }

  static importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);

      if (!parsed.data) {
        throw new Error('Invalid backup format: missing data');
      }

      if (parsed.version && parsed.version > STORAGE_VERSION) {
        throw new Error(`Backup is from newer version (v${parsed.version}). Please update the app.`);
      }

      const merged = this.migrate(parsed.data);

      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...merged,
        _version: STORAGE_VERSION,
        _savedAt: Date.now()
      }));

      window.dispatchEvent(new CustomEvent('lexis:saved'));
      return { success: true, data: merged };
    } catch (e) {
      console.error('Import failed:', e);
      return { success: false, error: e.message };
    }
  }

  static clear() {
    localStorage.removeItem(STORAGE_KEY);
    return defaultState();
  }

  static getSchemaVersion() {
    return STORAGE_VERSION;
  }

  static async downloadBackup() {
    const json = this.exportJSON();
    if (!json) return false;

    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lexis-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  }

  static async uploadBackup(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = this.importJSON(e.target.result);
        resolve(result);
      };
      reader.onerror = () => resolve({ success: false, error: 'Failed to read file' });
      reader.readAsText(file);
    });
  }
}

export default Storage;