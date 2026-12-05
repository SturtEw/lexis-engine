/**
 * Lexis Engine - UI Components
 * Reusable components: Toast, Modal, Confirm Modal, etc.
 */

let toastContainer = null;

export function initUIComponents() {
  toastContainer = document.getElementById('toast-container');
}

/**
 * Show toast notification
 */
export function showToast(message, type = 'info', duration = 4000) {
  if (!toastContainer) {
    toastContainer = document.getElementById('toast-container');
  }
  if (!toastContainer) return;

  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `
    <div class="toast-icon" style="color: ${type === 'success' ? 'var(--color-success)' : type === 'error' ? 'var(--color-error)' : type === 'warning' ? 'var(--color-warning)' : 'var(--color-primary)'}">${icons[type]}</div>
    <div class="toast-content">
      <p class="toast-message">${message}</p>
    </div>
    <button class="toast-close" aria-label="Fechar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.animation = 'toast-in 0.2s ease-in reverse';
    setTimeout(() => toast.remove(), 200);
  });

  toastContainer.appendChild(toast);

  if (duration > 0) {
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'toast-in 0.2s ease-in reverse';
        setTimeout(() => toast.remove(), 200);
      }
    }, duration);
  }
}

/**
 * Show confirmation modal
 * Returns Promise<boolean>
 */
export function showConfirmModal(title, message, confirmText = 'Confirmar', confirmClass = 'btn-primary') {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay confirm-modal';
    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <header class="modal-header">
          <h2 id="confirm-title" class="modal-title">${title}</h2>
        </header>
        <div class="modal-body">
          <p class="confirm-modal-message">${message}</p>
        </div>
        <footer class="modal-footer confirm-modal-footer">
          <button class="btn btn-ghost" id="cancel-btn">Cancelar</button>
          <button class="btn ${confirmClass}" id="confirm-btn">${confirmText}</button>
        </footer>
      </div>
    `;

    document.body.appendChild(overlay);

    // Focus management
    const confirmBtn = overlay.querySelector('#confirm-btn');
    const cancelBtn = overlay.querySelector('#cancel-btn');
    const modal = overlay.querySelector('.modal');

    const cleanup = (result) => {
      overlay.style.animation = 'fade-in 0.15s ease-in reverse';
      modal.style.animation = 'slide-up 0.15s ease-in reverse';
      setTimeout(() => {
        overlay.remove();
        resolve(result);
      }, 150);
    };

    confirmBtn.addEventListener('click', () => cleanup(true));
    cancelBtn.addEventListener('click', () => cleanup(false));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(false);
    });

    // Keyboard
    const handleKey = (e) => {
      if (e.key === 'Escape') cleanup(false);
      if (e.key === 'Enter' && e.target !== confirmBtn) cleanup(true);
    };
    document.addEventListener('keydown', handleKey);
    overlay.addEventListener('remove', () => document.removeEventListener('keydown', handleKey));

    confirmBtn.focus();
  });
}

/**
 * Create modal element
 */
export function createModal(options = {}) {
  const { title, content, footer, size = 'md', closeable = true } = options;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" style="max-width: ${getModalSize(size)}" role="dialog" aria-modal="true" ${title ? 'aria-labelledby="modal-title"' : ''}>
      ${title ? `<header class="modal-header"><h2 id="modal-title" class="modal-title">${title}</h2>${closeable ? '<button class="modal-close" aria-label="Fechar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' : ''}</header>` : ''}
      <div class="modal-body">${content}</div>
      ${footer ? `<footer class="modal-footer">${footer}</footer>` : ''}
    </div>
  `;

  if (closeable) {
    overlay.querySelector('.modal-close').addEventListener('click', () => closeModal(overlay));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  }

  document.body.appendChild(overlay);

  // Trap focus
  const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocusable = focusable[0];
  const lastFocusable = focusable[focusable.length - 1];

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
    if (e.key === 'Escape' && closeable) closeModal(overlay);
  });

  firstFocusable?.focus();

  return {
    element: overlay,
    close: () => closeModal(overlay)
  };
}

function getModalSize(size) {
  const sizes = { sm: '320px', md: '480px', lg: '640px', xl: '800px', full: '100%' };
  return sizes[size] || sizes.md;
}

function closeModal(overlay) {
  const modal = overlay.querySelector('.modal');
  overlay.style.animation = 'fade-in 0.15s ease-in reverse';
  modal.style.animation = 'slide-up 0.15s ease-in reverse';
  setTimeout(() => overlay.remove(), 150);
}

/**
 * Create dropdown menu
 */
export function createDropdown(trigger, items, options = {}) {
  const { position = 'bottom', align = 'left', onSelect } = options;

  const dropdown = document.createElement('div');
  dropdown.className = 'dropdown-menu';
  dropdown.setAttribute('role', 'menu');
  dropdown.style.position = 'absolute';
  dropdown.style.zIndex = 'var(--z-dropdown)';
  dropdown.style.minWidth = '200px';
  dropdown.style.background = 'var(--color-card)';
  dropdown.style.border = '1px solid var(--color-border)';
  dropdown.style.borderRadius = 'var(--radius-xl)';
  dropdown.style.boxShadow = 'var(--shadow-lg)';
  dropdown.style.overflow = 'hidden';
  dropdown.style.display = 'none';

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'dropdown-item';
    btn.setAttribute('role', 'menuitem');
    btn.style.display = 'flex';
    btn.style.alignItems = 'center';
    btn.style.gap = 'var(--space-2)';
    btn.style.padding = 'var(--space-2) var(--space-3)';
    btn.style.width = '100%';
    btn.style.textAlign = 'left';
    btn.style.background = 'none';
    btn.style.border = 'none';
    btn.style.color = 'var(--color-foreground)';
    btn.style.fontSize = 'var(--text-sm)';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'background var(--transition-fast)';

    if (item.icon) {
      btn.innerHTML = `${item.icon}<span>${item.label}</span>`;
    } else {
      btn.textContent = item.label;
    }

    btn.addEventListener('mouseenter', () => btn.style.background = 'var(--color-muted)');
    btn.addEventListener('mouseleave', () => btn.style.background = 'transparent');
    btn.addEventListener('click', () => {
      onSelect?.(item.value, item);
      closeDropdown(dropdown);
    });

    dropdown.appendChild(btn);
  });

  document.body.appendChild(dropdown);

  function positionDropdown() {
    const rect = trigger.getBoundingClientRect();
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const scrollX = window.scrollX || document.documentElement.scrollLeft;

    if (position === 'bottom') {
      dropdown.style.top = `${rect.bottom + scrollY + 4}px`;
    } else {
      dropdown.style.top = `${rect.top + scrollY - dropdown.offsetHeight - 4}px`;
    }

    if (align === 'left') {
      dropdown.style.left = `${rect.left + scrollX}px`;
    } else {
      dropdown.style.left = `${rect.right + scrollX - dropdown.offsetWidth}px`;
    }
  }

  function openDropdown() {
    positionDropdown();
    dropdown.style.display = 'block';
    document.addEventListener('click', closeOnOutsideClick);
    window.addEventListener('scroll', positionDropdown, { passive: true });
    window.addEventListener('resize', positionDropdown);
  }

  function closeDropdown(d) {
    d.style.display = 'none';
    document.removeEventListener('click', closeOnOutsideClick);
    window.removeEventListener('scroll', positionDropdown);
    window.removeEventListener('resize', positionDropdown);
  }

  function closeOnOutsideClick(e) {
    if (!dropdown.contains(e.target) && e.target !== trigger) {
      closeDropdown(dropdown);
    }
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dropdown.style.display === 'block') {
      closeDropdown(dropdown);
    } else {
      openDropdown();
    }
  });

  return { dropdown, open: openDropdown, close: () => closeDropdown(dropdown) };
}

// Initialize on load
if (document.readyState !== 'loading') {
  initUIComponents();
} else {
  document.addEventListener('DOMContentLoaded', initUIComponents);
}

export default { showToast, showConfirmModal, createModal, createDropdown };