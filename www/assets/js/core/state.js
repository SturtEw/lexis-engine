/**
 * Lexis Engine - Reactive State Management
 * Minimal PubSub store with path-based access
 */

export class State {
  constructor(initialState = {}) {
    this._state = {
      user: null,
      level: 'A1',
      module: 0,
      lesson: 0,
      xp: 0,
      accuracy: 100,
      streak: 0,
      lastSessionDate: null,
      history: [],
      errors: [],
      exerciseHistory: [],
      onboardingStep: 0,
      onboardingComplete: false,
      theme: 'system',
      ...initialState
    };
    this._subscribers = new Set();
    this._pathCache = new Map();
  }

  /**
   * Get value at path (e.g., 'user.domain', 'level')
   */
  get(path) {
    if (!path) return this._state;
    const keys = path.split('.');
    let value = this._state;
    for (const key of keys) {
      if (value === null || value === undefined) return undefined;
      value = value[key];
    }
    return value;
  }

  /**
   * Set value at path, returns true if changed
   */
  set(path, value) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let target = this._state;

    for (const key of keys) {
      if (target[key] === undefined || target[key] === null) {
        target[key] = {};
      }
      target = target[key];
    }

    const oldValue = target[lastKey];
    if (oldValue === value) return false;

    target[lastKey] = value;
    this._notify(path, value, oldValue);
    return true;
  }

  /**
   * Update multiple paths at once
   */
  update(updates) {
    let changed = false;
    for (const [path, value] of Object.entries(updates)) {
      if (this.set(path, value)) changed = true;
    }
    return changed;
  }

  /**
   * Subscribe to changes
   * @param {Function} callback - receives (path, newValue, oldValue)
   * @returns {Function} unsubscribe
   */
  subscribe(callback) {
    this._subscribers.add(callback);
    return () => this._subscribers.delete(callback);
  }

  /**
   * Notify all subscribers
   */
  _notify(path, newValue, oldValue) {
    for (const callback of this._subscribers) {
      try {
        callback(path, newValue, oldValue, this._state);
      } catch (e) {
        console.error('State subscriber error:', e);
      }
    }
  }

  /**
   * Get entire state snapshot
   */
  snapshot() {
    return JSON.parse(JSON.stringify(this._state));
  }

  /**
   * Replace entire state (for hydration)
   */
  hydrate(state) {
    this._state = { ...this._state, ...state };
    this._notify('*', this._state, null);
  }

  /**
   * Reset to defaults
   */
  reset() {
    const oldState = this._state;
    this._state = {
      user: null,
      level: 'A1',
      module: 0,
      lesson: 0,
      xp: 0,
      accuracy: 100,
      streak: 0,
      lastSessionDate: null,
      history: [],
      errors: [],
      exerciseHistory: [],
      onboardingStep: 0,
      onboardingComplete: false,
      theme: 'system'
    };
    this._notify('*', this._state, oldState);
  }
}

// Singleton instance
export const state = new State();

// Helper for computed values
export const computed = {
  get currentLesson() {
    const level = state.get('level');
    const module = state.get('module');
    const lesson = state.get('lesson');
    return { level, module, lesson };
  },

  get isOnboardingComplete() {
    return state.get('onboardingComplete') === true;
  },

  get userDomain() {
    return state.get('user.domain');
  },

  get userInteractionMode() {
    return state.get('user.interactionMode');
  },

  get xp() {
    return state.get('xp') || 0;
  },

  get accuracy() {
    return state.get('accuracy') || 100;
  },

  get streak() {
    return state.get('streak') || 0;
  },

  get engineStatus() {
    // Needs real answers first: a new student starts at 100% and must not
    // see "Modo Aceleração" before doing any exercise.
    if ((state.get('exerciseHistory') || []).length < 10) return 'normal';
    const acc = computed.accuracy;
    if (acc >= 90) return 'upscale';
    if (acc < 65) return 'downscale';
    return 'normal';
  }
};

export default state;