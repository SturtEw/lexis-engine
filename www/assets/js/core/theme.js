/**
 * Lexis Engine - Theme Management
 * Light/Dark/System with persistence and media query listener
 */

import { state } from './state.js';
import { Storage } from './storage.js';

const THEMES = ['light', 'dark', 'system'];
const THEME_STORAGE_KEY = 'lexis:theme';

export class Theme {
  constructor() {
    this._current = 'system';
    this._mediaQuery = null;
    this._initialized = false;
  }

  init() {
    if (this._initialized) return;

    // Load saved theme
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.includes(saved)) {
      this._current = saved;
    } else {
      // Check state for theme
      const stateTheme = state.get('theme');
      if (stateTheme && THEMES.includes(stateTheme)) {
        this._current = stateTheme;
      }
    }

    // Media query must exist before applying, or 'system' resolves to light
    this._setupMediaQuery();
    this._applyTheme();
    this._initialized = true;
  }

  _setupMediaQuery() {
    if (this._mediaQuery) return;

    this._mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    this._mediaQuery.addEventListener('change', () => {
      if (this._current === 'system') {
        this._applyTheme();
      }
    });
  }

  _getResolvedTheme() {
    if (this._current === 'system') {
      return this._mediaQuery?.matches ? 'dark' : 'light';
    }
    return this._current;
  }

  _applyTheme() {
    const resolved = this._getResolvedTheme();
    document.documentElement.setAttribute('data-theme', resolved);

    // Update meta theme-color for PWA
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const primaryColor = resolved === 'dark' ? '#818CF8' : '#4F46E5';
      metaThemeColor.setAttribute('content', primaryColor);
    }

    // App Android (Capacitor): ícones da barra de status legíveis no tema atual
    try {
      const bars = window.Capacitor?.Plugins?.SystemBars;
      if (bars?.setStyle) {
        bars.setStyle({ style: resolved === 'dark' ? 'DARK' : 'LIGHT' }).catch(() => {});
      }
    } catch (_) { /* fora do app nativo */ }
  }

  get current() {
    return this._current;
  }

  get resolved() {
    return this._getResolvedTheme();
  }

  toggle() {
    const currentIndex = THEMES.indexOf(this._current);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    this.set(THEMES[nextIndex]);
    return this._current;
  }

  set(theme) {
    if (!THEMES.includes(theme)) {
      console.warn(`Invalid theme: ${theme}`);
      return false;
    }

    this._current = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    state.set('theme', theme);
    this._applyTheme();
    return true;
  }

  isDark() {
    return this._getResolvedTheme() === 'dark';
  }
}

export const theme = new Theme();
export default theme;