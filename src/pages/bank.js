/**
 * Letras Quietas — Bank Page
 * Personal quote bank with search, add, export, and management.
 */

import {
  getSavedQuotesWithDetails,
  removeFromBank,
  deleteManualQuote,
  getAll,
  isQuoteSaved,
  addManualQuote
} from '../db/database.js';
import { handleBankCopy } from '../engine/visibility.js';
import { exportBank } from '../utils/export.js';
import { showToast } from '../utils/toast.js';
import { openModal, closeModal } from '../utils/modal.js';

let searchQuery = '';

export async function renderBank(container) {
  container.innerHTML = `<div class="bank-page page-enter" id="bank-content"></div>`;
  await refreshBank();
}

async function refreshBank() {
  const content = document.getElementById('bank-content');
  if (!content) return;

  const saved = await getSavedQuotesWithDetails();
  const emotions = await getAll('emotions');
  const emotionMap = {};
  for (const e of emotions) emotionMap[e.id] = e;

  // Filter by search
  let displayQuotes = saved;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    displayQuotes = saved.filter(s =>
      s.text.toLowerCase().includes(q) ||
      (s.author || '').toLowerCase().includes(q) ||
      (s.source || '').toLowerCase().includes(q)
    );
  }

  content.innerHTML = `
    <div class="bank-header">
      <h2 class="bank-title">Banco Personal</h2>
      <input
        type="text"
        class="bank-search"
        id="bank-search"
        placeholder="Buscar en mi banco..."
        value="${searchQuery}"
        autocomplete="off"
      />
      <button class="bank-add-btn" id="btn-add-quote">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Agregar
      </button>
    </div>

    ${displayQuotes.length === 0 ? renderBankEmpty() : renderBankList(displayQuotes, emotionMap)}

    ${saved.length > 0 ? `
      <div style="text-align: center; margin-top: var(--sp-8);">
        <button class="btn-secondary" id="btn-export" style="display: inline-flex; align-items: center; gap: var(--sp-2);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Exportar banco
        </button>
      </div>
    ` : ''}
  `;

  attachBankEvents(emotionMap);
}

function renderBankEmpty() {
  return `
    <div class="bank-empty">
      <div class="bank-empty-icon">📚</div>
      <p class="bank-empty-text">${searchQuery ? 'Sin resultados' : 'Tu banco está vacío'}</p>
      <p class="bank-empty-hint">${searchQuery ? 'Intenta con otra búsqueda.' : 'Guarda frases desde la pantalla principal o agrega las tuyas.'}</p>
    </div>
  `;
}

function renderBankList(quotes, emotionMap) {
  return `
    <div class="bank-list" id="bank-list">
      ${quotes.map(q => renderBankItem(q, emotionMap)).join('')}
    </div>
  `;
}

function renderBankItem(quote, emotionMap) {
  const author = quote.author || 'Autor desconocido';
  return `
    <div class="bank-item" data-quote-id="${quote.id}">
      <p class="bank-item-text">"${quote.text}"</p>
      <div class="bank-item-meta">
        <div>
          <span class="bank-item-author">${author}</span>
          ${quote.source ? `<span class="bank-item-source"> · ${quote.source}</span>` : ''}
          ${quote.is_manual ? `<span class="bank-item-manual">✎ Manual</span>` : ''}
        </div>
        <div class="bank-item-emotions">
          ${(quote.emotions || []).map(eid => {
            const emo = emotionMap[eid];
            return emo ? `<span class="emotion-tag emotion-tag--${eid}" style="font-size: 0.65rem; padding: 1px 6px;"><span class="dot" style="width:5px;height:5px;"></span>${emo.label}</span>` : '';
          }).join('')}
        </div>
      </div>
      <div class="bank-item-actions">
        <button class="bank-item-action" data-action="copy" data-id="${quote.id}" title="Copiar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
        <button class="bank-item-action bank-item-action--delete" data-action="delete" data-id="${quote.id}" data-manual="${quote.is_manual || 0}" title="Eliminar del banco">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  `;
}

function attachBankEvents(emotionMap) {
  // Search
  const searchInput = document.getElementById('bank-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      refreshBank();
    });
    // Focus if user was searching
    if (searchQuery) searchInput.focus();
  }

  // Copy
  document.querySelectorAll('[data-action="copy"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const quoteId = btn.dataset.id;
      const quotes = await getSavedQuotesWithDetails();
      const quote = quotes.find(q => q.id === quoteId);
      if (quote) {
        await handleBankCopy(quote);
        showToast('Copiada al portapapeles', 'success');
      }
    });
  });

  // Delete
  document.querySelectorAll('[data-action="delete"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const quoteId = btn.dataset.id;
      const isManual = btn.dataset.manual === '1';

      if (isManual) {
        openModal({
          title: 'Eliminar frase',
          body: `
            <p class="confirm-text">Esta es una frase manual. ¿Quieres eliminarla por completo o solo quitarla del banco?</p>
          `,
          footer: `
            <button class="btn-secondary" id="modal-cancel">Cancelar</button>
            <button class="btn-secondary" id="modal-remove-bank">Solo del banco</button>
            <button class="btn-primary" id="modal-delete-all" style="background: var(--action-danger);">Eliminar todo</button>
          `
        });

        document.getElementById('modal-cancel').addEventListener('click', closeModal);
        document.getElementById('modal-remove-bank').addEventListener('click', async () => {
          await removeFromBank(quoteId);
          closeModal();
          showToast('Eliminada del banco', 'info');
          await refreshBank();
        });
        document.getElementById('modal-delete-all').addEventListener('click', async () => {
          await deleteManualQuote(quoteId);
          closeModal();
          showToast('Frase eliminada', 'info');
          await refreshBank();
        });
      } else {
        await removeFromBank(quoteId);
        showToast('Eliminada del banco', 'info');
        await refreshBank();
      }
    });
  });

  // Add quote
  const btnAdd = document.getElementById('btn-add-quote');
  if (btnAdd) {
    btnAdd.addEventListener('click', () => openAddQuoteModal(emotionMap));
  }

  // Export
  const btnExport = document.getElementById('btn-export');
  if (btnExport) {
    btnExport.addEventListener('click', () => openExportModal());
  }
}

async function openAddQuoteModal(emotionMap) {
  const emotions = await getAll('emotions');

  openModal({
    title: 'Agregar frase',
    body: `
      <div class="form-group">
        <label class="form-label">Texto de la frase *</label>
        <textarea class="form-textarea" id="add-text" maxlength="500" placeholder="Escribe o pega la frase aquí..."></textarea>
        <div class="form-char-count" id="add-char-count">0 / 500</div>
      </div>
      <div class="form-group">
        <label class="form-label">Autor <span class="optional">(opcional)</span></label>
        <input class="form-input" id="add-author" placeholder="Nombre del autor" />
      </div>
      <div class="form-group">
        <label class="form-label">Obra / Fuente <span class="optional">(opcional)</span></label>
        <input class="form-input" id="add-source" placeholder="Nombre del libro, poema, etc." />
      </div>
      <div class="form-group">
        <label class="form-label">Emociones * <span class="optional">(al menos una)</span></label>
        <div class="drawer-emotions-grid" id="add-emotions">
          ${emotions.map(e => `
            <span class="emotion-tag emotion-tag--${e.id}" data-emotion="${e.id}">
              <span class="dot"></span>
              ${e.label}
            </span>
          `).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Género *</label>
        <select class="form-select form-input" id="add-genre">
          <option value="cite" selected>Cita célebre</option>
          <option value="poem">Fragmento de poema</option>
          <option value="paragraph">Párrafo</option>
          <option value="long">Segmento largo</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-checkbox">
          <input type="checkbox" id="add-include-recs" checked />
          Incluir en recomendaciones
        </label>
      </div>
    `,
    footer: `
      <button class="btn-secondary" id="modal-cancel-add">Cancelar</button>
      <button class="btn-primary" id="modal-save-add">Guardar frase</button>
    `
  });

  // Char count
  const textarea = document.getElementById('add-text');
  const charCount = document.getElementById('add-char-count');
  textarea.addEventListener('input', () => {
    const len = textarea.value.length;
    charCount.textContent = `${len} / 500`;
    charCount.classList.toggle('over', len > 500);
  });

  // Emotion toggles
  const selectedEmotions = [];
  document.querySelectorAll('#add-emotions .emotion-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const eid = tag.dataset.emotion;
      const idx = selectedEmotions.indexOf(eid);
      if (idx >= 0) {
        selectedEmotions.splice(idx, 1);
        tag.classList.remove('active');
      } else {
        selectedEmotions.push(eid);
        tag.classList.add('active');
      }
    });
  });

  // Cancel
  document.getElementById('modal-cancel-add').addEventListener('click', closeModal);

  // Save
  document.getElementById('modal-save-add').addEventListener('click', async () => {
    const text = textarea.value.trim();
    if (!text) {
      showToast('Escribe una frase', 'info');
      return;
    }
    if (text.length > 500) {
      showToast('Máximo 500 caracteres', 'info');
      return;
    }
    if (selectedEmotions.length === 0) {
      showToast('Selecciona al menos una emoción', 'info');
      return;
    }

    const author = document.getElementById('add-author').value.trim() || null;
    const source = document.getElementById('add-source').value.trim() || null;
    const genre = document.getElementById('add-genre').value;
    const includeInRecs = document.getElementById('add-include-recs').checked ? 1 : 0;

    await addManualQuote({
      text,
      author,
      source,
      genre,
      emotions: selectedEmotions,
      include_in_recs: includeInRecs
    });

    closeModal();
    showToast('Frase agregada a tu banco', 'success');
    await refreshBank();
  });
}

function openExportModal() {
  openModal({
    title: 'Exportar banco',
    body: `
      <p class="confirm-text">Elige el formato de exportación:</p>
      <div class="export-options" id="export-options">
        <div class="export-option selected" data-format="json">
          <div>
            <div class="export-option-name">JSON</div>
            <div class="export-option-desc">Formato estructurado, ideal para respaldo</div>
          </div>
        </div>
        <div class="export-option" data-format="csv">
          <div>
            <div class="export-option-name">CSV</div>
            <div class="export-option-desc">Compatible con Excel y Google Sheets</div>
          </div>
        </div>
        <div class="export-option" data-format="txt">
          <div>
            <div class="export-option-name">TXT</div>
            <div class="export-option-desc">Texto plano legible</div>
          </div>
        </div>
      </div>
    `,
    footer: `
      <button class="btn-secondary" id="modal-cancel-export">Cancelar</button>
      <button class="btn-primary" id="modal-do-export">Exportar</button>
    `
  });

  let selectedFormat = 'json';

  document.querySelectorAll('.export-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.export-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedFormat = opt.dataset.format;
    });
  });

  document.getElementById('modal-cancel-export').addEventListener('click', closeModal);
  document.getElementById('modal-do-export').addEventListener('click', async () => {
    await exportBank(selectedFormat);
    closeModal();
    showToast('Banco exportado', 'success');
  });
}
