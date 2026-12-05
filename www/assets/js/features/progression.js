/**
 * Lexis Engine - Progression Engine
 * XP, accuracy, upscale/downscale logic, level advancement
 */

import { canonicalCategory } from './diagnostics.js';
import { state, computed } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { router } from '../core/router.js';
import { Storage } from '../core/storage.js';
import { showToast } from '../ui/components.js';
import { localDay, addDays } from '../core/dates.js';

const XP_VALUES = {
  FIRST_TRY: 100,
  RETRY: 50,
  ADVANCED_BONUS: 30,
  ERROR_PENALTY: -20
};

const UPSCALE_THRESHOLD = 90; // % accuracy over 2 modules
const DOWNSCALE_THRESHOLD = 65; // % accuracy triggers reinforcement
const EXAM_PASS_THRESHOLD = 75; // % to pass level exam

let lastAccuracyWindow = [];

export class Progression {
  static init() {
    // Subscribe to accuracy changes for upscale/downscale detection
    state.subscribe((path) => {
      if (path === 'accuracy' || path === 'exerciseHistory') {
        this.checkProgression();
      }
    });
  }

  /**
   * Award XP for exercise attempt
   */
  static awardXP(isFirstTry, isAdvanced = false) {
    let xp = 0;
    if (isFirstTry) {
      xp += XP_VALUES.FIRST_TRY;
    } else {
      xp += XP_VALUES.RETRY;
    }
    if (isAdvanced) {
      xp += XP_VALUES.ADVANCED_BONUS;
    }

    const currentXP = state.get('xp') || 0;
    state.set('xp', currentXP + xp);

    this.updateStreak();
    return xp;
  }

  /**
   * Apply error penalty
   */
  static applyErrorPenalty() {
    const currentXP = state.get('xp') || 0;
    const newXP = Math.max(0, currentXP + XP_VALUES.ERROR_PENALTY);
    state.set('xp', newXP);
    return XP_VALUES.ERROR_PENALTY;
  }

  /**
   * Record exercise result for accuracy calculation
   */
  static recordExerciseResult(correct, category = 'general') {
    const history = state.get('exerciseHistory') || [];
    history.push({
      correct,
      category,
      timestamp: Date.now(),
      level: state.get('level'),
      module: state.get('module'),
      lesson: state.get('lesson')
    });

    // Keep last 100 exercises
    if (history.length > 100) history.shift();

    state.set('exerciseHistory', history);
    this.recalculateAccuracy();
  }

  /**
   * Recalculate rolling accuracy (last 20 exercises)
   */
  static recalculateAccuracy() {
    const history = state.get('exerciseHistory') || [];
    const recent = history.slice(-20);

    if (recent.length === 0) {
      state.set('accuracy', 100);
      return 100;
    }

    const correct = recent.filter(r => r.correct).length;
    const accuracy = Math.round((correct / recent.length) * 100);
    state.set('accuracy', accuracy);

    // Track for upscale/downscale (last 2 modules ~ 10 lessons each = ~40 exercises)
    lastAccuracyWindow = history.slice(-40);
    return accuracy;
  }

  /**
   * Update daily streak
   */
  static updateStreak() {
    // Local calendar days: an evening session in Brazil is still "today".
    const today = localDay();
    let lastSession = state.get('lastSessionDate');
    // Dates saved in UTC by older versions can be "tomorrow" in the evening.
    if (lastSession && lastSession > today) lastSession = today;
    let streak = state.get('streak') || 0;

    if (lastSession === today && streak > 0) return streak; // already counted today

    if (lastSession === addDays(today, -1)) {
      streak += 1;
    } else if (lastSession !== today || streak === 0) {
      streak = 1;
    }

    state.set('streak', streak);
    state.set('lastSessionDate', today);
    return streak;
  }

  /**
   * Get streak data for heatmap (last 30 days)
   */
  static getStreakHeatmap() {
    const history = state.get('exerciseHistory') || [];
    const days = {};

    for (const entry of history) {
      const date = localDay(new Date(entry.timestamp));
      days[date] = true;
    }

    const heatmap = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = localDay(date);
      heatmap.push({
        date: dateStr,
        active: !!days[dateStr],
        today: i === 0
      });
    }

    return heatmap;
  }

  /**
   * Check for upscale/downscale/exam conditions
   */
  static checkProgression() {
    const accuracy = state.get('accuracy') || 100;
    const level = state.get('level');
    const module = state.get('module');
    const lesson = state.get('lesson');

    // Check upscale (>=90% over last 2 modules)
    if (accuracy >= UPSCALE_THRESHOLD && lastAccuracyWindow.length >= 20) {
      const recentAcc = this._calculateWindowAccuracy(lastAccuracyWindow);
      if (recentAcc >= UPSCALE_THRESHOLD) {
        this.triggerUpscale();
        return { action: 'upscale' };
      }
    }

    // Check downscale (<65%)
    if (accuracy < DOWNSCALE_THRESHOLD && lastAccuracyWindow.length >= 10) {
      const recentAcc = this._calculateWindowAccuracy(lastAccuracyWindow);
      if (recentAcc < DOWNSCALE_THRESHOLD) {
        this.triggerDownscale();
        return { action: 'downscale' };
      }
    }

    // Next lesson or level exam is decided by Curriculum.getNextLesson
    // (modules have different lesson counts, so no fixed "5th lesson" here).

    return { action: 'continue' };
  }

  static _calculateWindowAccuracy(window) {
    if (window.length === 0) return 100;
    const correct = window.filter(r => r.correct).length;
    return Math.round((correct / window.length) * 100);
  }

  /**
   * Trigger upscale mode
   */
  static triggerUpscale() {
    const currentStatus = computed.engineStatus;
    if (currentStatus === 'upscale') return; // Already in upscale

    state.set('_engineStatus', 'upscale');
    showToast('🚀 Modo Aceleração ativado! Dificuldade aumentada.', 'success');
    this._notifyTelemetry();
  }

  /**
   * Trigger downscale/reinforcement mode
   */
  static triggerDownscale() {
    const currentStatus = computed.engineStatus;
    if (currentStatus === 'downscale') return; // Already in downscale

    state.set('_engineStatus', 'downscale');
    showToast('🛠️ Modo Reforço ativado. Vamos revisar seus pontos fracos.', 'warning');
    this._notifyTelemetry();

    // Insert reinforcement module logic would go here
    // For now, just flag it
  }

  /**
   * Handle exam result
   */
  static async handleExamResult(score, passed, examLevel = null) {
    const currentLevel = state.get('level');
    const level = examLevel || currentLevel;
    const history = state.get('history') || [];

    history.push({
      level,
      score,
      passed,
      date: new Date().toISOString(),
      xp: state.get('xp')
    });

    state.set('history', history);

    if (passed) {
      // Only the exam of the level being studied moves the student up.
      // The results screen stays open; its "Continuar" button goes to study.
      if (level === currentLevel) await this.advanceLevel({ navigate: false });
      else await Storage.save(state.snapshot());
      showToast(`🎉 Parabéns! Você passou no nível ${level} com ${score}%!`, 'success');
      return { action: 'advance', nextLevel: Curriculum.getNextLevel(level) };
    } else {
      showToast(`Não foi dessa vez (${score}%). Vamos revisar e tentar de novo!`, 'error');
      this.triggerDownscale();
      return { action: 'reinforce' };
    }
  }

  /**
   * Advance to next CEFR level
   */
  static async advanceLevel({ navigate = true } = {}) {
    const currentLevel = state.get('level');
    const nextLevel = Curriculum.getNextLevel(currentLevel);

    if (!nextLevel) {
      showToast('🏆 Você completou todos os níveis! Nível C2 atingido!', 'success');
      return;
    }

    state.set('level', nextLevel);
    state.set('module', 0);
    state.set('lesson', 0);
    state.set('_engineStatus', 'normal');

    await Storage.save(state.snapshot());
    this._notifyTelemetry();

    // Navigate to study with new level
    if (navigate) router.navigate('study');
  }

  /**
   * Get weakest error categories for reinforcement
   */
  static getWeakestCategories() {
    const history = state.get('exerciseHistory') || [];
    const errors = history.filter(r => !r.correct);

    const categoryCounts = {};
    for (const error of errors) {
      const cat = canonicalCategory(error.category);
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    }

    return Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([category, count]) => ({ category, count }));
  }

  /**
   * Get strongest categories
   */
  static getStrongestCategories() {
    const history = state.get('exerciseHistory') || [];
    if (history.length < 10) return [];

    const categoryStats = {};
    for (const entry of history) {
      const cat = canonicalCategory(entry.category);
      if (!categoryStats[cat]) {
        categoryStats[cat] = { total: 0, correct: 0 };
      }
      categoryStats[cat].total++;
      if (entry.correct) categoryStats[cat].correct++;
    }

    return Object.entries(categoryStats)
      .filter(([, stats]) => stats.total >= 5)
      .map(([category, stats]) => ({
        category,
        accuracy: Math.round((stats.correct / stats.total) * 100),
        total: stats.total
      }))
      .sort((a, b) => b.accuracy - a.accuracy)
      .slice(0, 3);
  }

  static _notifyTelemetry() {
    // Emit custom event for telemetry panel
    window.dispatchEvent(new CustomEvent('telemetry:update', {
      detail: {
        status: computed.engineStatus,
        accuracy: state.get('accuracy'),
        xp: state.get('xp'),
        level: state.get('level'),
        streak: state.get('streak')
      }
    }));
  }

  /**
   * Get telemetry data for dashboard
   */
  static getTelemetry() {
    return {
      level: state.get('level'),
      module: state.get('module'),
      lesson: state.get('lesson'),
      focus: `${state.get('user.domain')} / ${state.get('user.interactionMode')}`,
      accuracy: state.get('accuracy'),
      xp: state.get('xp'),
      streak: state.get('streak'),
      engineStatus: computed.engineStatus,
      strengths: this.getStrongestCategories(),
      weaknesses: this.getWeakestCategories(),
      heatmap: this.getStreakHeatmap()
    };
  }
}

export default Progression;