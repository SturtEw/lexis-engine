/**
 * CEW English - Reading and visual accessibility.
 * Saved in state.a11y and applied as attributes on <html>, read by tokens.css:
 *   data-contrast="high"         stronger borders and text colors
 *   data-font-size="large|xlarge" bigger root font (every rem scales)
 *   data-font="dyslexic"         OpenDyslexic font with wider spacing
 */

export const FONT_SIZES = [
  { id: 'normal', label: 'Normal' },
  { id: 'large', label: 'Grande' },
  { id: 'xlarge', label: 'Muito grande' }
];

export function defaultA11y() {
  return { contrast: 'normal', fontSize: 'normal', dyslexia: false };
}

export function applyA11y(prefs) {
  const p = { ...defaultA11y(), ...(prefs || {}) };
  const root = document.documentElement;
  if (p.contrast === 'high') root.setAttribute('data-contrast', 'high');
  else root.removeAttribute('data-contrast');
  if (p.fontSize && p.fontSize !== 'normal') root.setAttribute('data-font-size', p.fontSize);
  else root.removeAttribute('data-font-size');
  if (p.dyslexia) root.setAttribute('data-font', 'dyslexic');
  else root.removeAttribute('data-font');
  return p;
}
