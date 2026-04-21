/**
 * Letras Quietas — Modal Controller
 */

let currentCloseCallback = null;

export function openModal({ title, body, footer, onClose }) {
  const overlay = document.getElementById('modal-overlay');
  const headerEl = document.getElementById('modal-header');
  const bodyEl = document.getElementById('modal-body');
  const footerEl = document.getElementById('modal-footer');

  headerEl.innerHTML = `
    <h3>${title}</h3>
    <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  `;

  bodyEl.innerHTML = body;
  footerEl.innerHTML = footer || '';

  currentCloseCallback = onClose || null;

  overlay.classList.add('open');

  // Close handlers
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  overlay.addEventListener('click', handleOverlayClick);

  return { headerEl, bodyEl, footerEl };
}

function handleOverlayClick(e) {
  if (e.target.id === 'modal-overlay') {
    closeModal();
  }
}

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');

  overlay.removeEventListener('click', handleOverlayClick);

  if (currentCloseCallback) {
    currentCloseCallback();
    currentCloseCallback = null;
  }
}
