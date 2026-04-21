/**
 * Letras Quietas — Settings Page
 * History management, data stats, and about section.
 */

import {
  getInteractionCounts,
  getQuoteCount,
  getSavedCount,
  resetAllVisibility,
  reactivateHidden,
  getAllVisibilities
} from '../db/database.js';
import { showToast } from '../utils/toast.js';
import { openModal, closeModal } from '../utils/modal.js';

export async function renderSettings(container) {
  const counts = await getInteractionCounts();
  const totalQuotes = await getQuoteCount();
  const savedCount = await getSavedCount();
  const visibilities = await getAllVisibilities();
  const hiddenCount = visibilities.filter(v => v.status === 'hidden').length;
  const deprioritizedCount = visibilities.filter(v => v.status === 'deprioritized').length;

  container.innerHTML = `
    <div class="settings-page page-enter">
      <h2 class="settings-title">Configuración</h2>

      <div class="settings-section">
        <h3 class="settings-section-title">Historial</h3>
        <div class="settings-stat">
          <span>Frases vistas</span>
          <span class="settings-stat-value">${counts.view}</span>
        </div>
        <div class="settings-stat">
          <span>Frases copiadas (ocultas)</span>
          <span class="settings-stat-value">${hiddenCount}</span>
        </div>
        <div class="settings-stat">
          <span>Frases descartadas</span>
          <span class="settings-stat-value">${counts.discard}</span>
        </div>
        <div class="settings-stat">
          <span>Frases guardadas</span>
          <span class="settings-stat-value">${counts.save}</span>
        </div>
        <div style="margin-top: var(--sp-4);">
          <button class="settings-btn" id="btn-reactivate">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 4v6h6"></path>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
            </svg>
            Reactivar frases ocultas (${hiddenCount})
          </button>
          <button class="settings-btn settings-btn--danger" id="btn-reset">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10"></polyline>
              <polyline points="1 20 1 14 7 14"></polyline>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
            </svg>
            Resetear historial completo
          </button>
        </div>
      </div>

      <div class="settings-section">
        <h3 class="settings-section-title">Datos</h3>
        <div class="settings-stat">
          <span>Total de frases en la base</span>
          <span class="settings-stat-value">${totalQuotes}</span>
        </div>
        <div class="settings-stat">
          <span>Frases en tu banco</span>
          <span class="settings-stat-value">${savedCount}</span>
        </div>
        <div class="settings-stat">
          <span>Frases depriorizadas</span>
          <span class="settings-stat-value">${deprioritizedCount}</span>
        </div>
      </div>

      <div class="settings-section">
        <h3 class="settings-section-title">Atajos de teclado</h3>
        <div class="settings-stat">
          <span>Copiar frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">C</span>
        </div>
        <div class="settings-stat">
          <span>Guardar frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">S</span>
        </div>
        <div class="settings-stat">
          <span>Pasar / descartar</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">X</span>
        </div>
        <div class="settings-stat">
          <span>Otra frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">Espacio</span>
        </div>
        <div class="settings-stat">
          <span>Abrir filtros</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">F</span>
        </div>
      </div>

      <div class="settings-section" style="border-bottom: none;">
        <div class="settings-about">
          <div class="settings-about-name">✦ Letras Quietas</div>
          <p>Frases literarias con intención.</p>
          <p class="settings-about-version">v1.0.0</p>
        </div>
      </div>
    </div>
  `;

  attachSettingsEvents(container);
}

function attachSettingsEvents(container) {
  // Reactivate hidden
  document.getElementById('btn-reactivate').addEventListener('click', () => {
    openModal({
      title: 'Reactivar frases ocultas',
      body: `
        <p class="confirm-text">Esto hará que las frases que ocultaste al copiarlas vuelvan a aparecer en las recomendaciones.</p>
        <p class="confirm-text">Tu banco personal no se verá afectado.</p>
      `,
      footer: `
        <button class="btn-secondary" id="modal-cancel-reactivate">Cancelar</button>
        <button class="btn-primary" id="modal-confirm-reactivate">Reactivar</button>
      `
    });

    document.getElementById('modal-cancel-reactivate').addEventListener('click', closeModal);
    document.getElementById('modal-confirm-reactivate').addEventListener('click', async () => {
      await reactivateHidden();
      closeModal();
      showToast('Frases reactivadas', 'success');
      await renderSettings(container);
    });
  });

  // Reset history
  document.getElementById('btn-reset').addEventListener('click', () => {
    openModal({
      title: 'Resetear historial',
      body: `
        <p class="confirm-text">Esto reseteará toda la visibilidad: las frases ocultas volverán a aparecer y las probabilidades se restaurarán.</p>
        <div class="confirm-warning">⚠ Esta acción no se puede deshacer. Tu banco personal se conservará.</div>
      `,
      footer: `
        <button class="btn-secondary" id="modal-cancel-reset">Cancelar</button>
        <button class="btn-primary" id="modal-confirm-reset" style="background: var(--action-danger);">Resetear</button>
      `
    });

    document.getElementById('modal-cancel-reset').addEventListener('click', closeModal);
    document.getElementById('modal-confirm-reset').addEventListener('click', async () => {
      await resetAllVisibility();
      closeModal();
      showToast('Historial reseteado', 'success');
      await renderSettings(container);
    });
  });
}
