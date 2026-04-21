/**
 * Letras Quietas — Home Page
 * Shows the "quote of the day" with actions.
 */

import { selectQuote, hasActiveFilters, getFilters, setFilters, clearFilters } from '../engine/selector.js';
import { handleCopy, handleSave, handleDiscard, handleShare } from '../engine/visibility.js';
import { isQuoteSaved, getAll } from '../db/database.js';
import { showToast } from '../utils/toast.js';
import { openFilters } from './filters.js';

let currentQuote = null;

export async function renderHome(container) {
  container.innerHTML = `<div class="home-page page-enter" id="home-content"></div>`;
  await showNextQuote();
}

async function showNextQuote() {
  const content = document.getElementById('home-content');
  if (!content) return;

  currentQuote = await selectQuote();

  if (!currentQuote) {
    content.innerHTML = renderEmptyState();
    return;
  }

  const emotions = await getAll('emotions');
  const emotionMap = {};
  for (const e of emotions) emotionMap[e.id] = e;

  const isSaved = await isQuoteSaved(currentQuote.id);
  const isLong = currentQuote.text.length > 280;
  const filters = getFilters();

  content.innerHTML = `
    ${renderActiveFilters(filters, emotionMap)}
    ${renderQuoteCard(currentQuote, emotionMap, isLong)}
    ${renderActionBar(isSaved)}
    ${renderNextButton()}
  `;

  attachHomeEvents(emotionMap);
}

function renderActiveFilters(filters, emotionMap) {
  const chips = [];

  if (filters.emotions.length > 0) {
    for (const eid of filters.emotions) {
      const emo = emotionMap[eid];
      if (emo) chips.push({ label: emo.label, type: 'emotion', value: eid });
    }
  }
  if (filters.author) {
    chips.push({ label: filters.author, type: 'author', value: filters.author });
  }
  if (filters.genre) {
    const genreLabels = { cite: 'Cita', poem: 'Poema', paragraph: 'Párrafo', long: 'Segmento largo' };
    chips.push({ label: genreLabels[filters.genre] || filters.genre, type: 'genre', value: filters.genre });
  }

  const hasFilters = chips.length > 0;

  return `
    <div class="active-filters ${hasFilters ? '' : 'hidden'}" id="active-filters">
      ${chips.map(c => `
        <span class="filter-chip">
          ${c.label}
          <button class="filter-chip-remove" data-filter-type="${c.type}" data-filter-value="${c.value}" aria-label="Quitar filtro">✕</button>
        </span>
      `).join('')}
    </div>
    <button class="filter-open-btn" id="btn-open-filters">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="4" y1="21" x2="4" y2="14"></line>
        <line x1="4" y1="10" x2="4" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="3"></line>
        <line x1="20" y1="21" x2="20" y2="16"></line>
        <line x1="20" y1="12" x2="20" y2="3"></line>
        <line x1="1" y1="14" x2="7" y2="14"></line>
        <line x1="9" y1="8" x2="15" y2="8"></line>
        <line x1="17" y1="16" x2="23" y2="16"></line>
      </svg>
      Filtros
    </button>
  `;
}

function renderQuoteCard(quote, emotionMap, isLong) {
  const author = quote.author || 'Autor desconocido';
  const truncated = isLong ? quote.text.substring(0, 280) + '…' : quote.text;

  return `
    <div class="quote-card" id="quote-card">
      <p class="quote-text ${isLong ? '' : ''}" id="quote-text">
        ${isLong ? truncated : quote.text}
      </p>
      ${isLong ? `
        <button class="quote-expand-btn" id="btn-expand">
          Leer completa ▾
        </button>
      ` : ''}
      <div class="quote-meta">
        <span class="quote-author">
          <span class="quote-author-name" id="quote-author-name">${author}</span>
        </span>
        ${quote.source ? `<span class="quote-source">${quote.source}</span>` : ''}
      </div>
      <div class="quote-emotions">
        ${(quote.emotions || []).map(eid => {
          const emo = emotionMap[eid];
          return emo ? `<span class="emotion-tag emotion-tag--${eid}"><span class="dot"></span>${emo.label}</span>` : '';
        }).join('')}
      </div>
    </div>
  `;
}

function renderActionBar(isSaved) {
  return `
    <div class="action-bar" id="action-bar">
      <button class="action-btn action-btn--copy" id="btn-copy" title="Copiar al portapapeles (se oculta después)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        Copiar
      </button>
      <button class="action-btn action-btn--save ${isSaved ? 'saved' : ''}" id="btn-save" title="Guardar en banco personal">
        <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        ${isSaved ? 'Guardada' : 'Guardar'}
      </button>
      <button class="action-btn action-btn--discard" id="btn-discard" title="Pasar (baja probabilidad de reaparecer)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        Pasar
      </button>
      <button class="action-btn action-btn--share" id="btn-share" title="Compartir frase">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Compartir
      </button>
    </div>
  `;
}

function renderNextButton() {
  return `
    <div class="text-center">
      <button class="action-btn action-btn--next" id="btn-next">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="23 4 23 10 17 10"></polyline>
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
        Otra frase
      </button>
    </div>
  `;
}

function renderEmptyState() {
  return `
    <div class="bank-empty">
      <div class="bank-empty-icon">✦</div>
      <p class="bank-empty-text">No hay frases disponibles</p>
      <p class="bank-empty-hint">Prueba ajustando los filtros o reseteando el historial en configuración.</p>
      <button class="filter-open-btn" id="btn-open-filters" style="margin-top: 1.5rem;">
        Ajustar filtros
      </button>
    </div>
  `;
}

function attachHomeEvents(emotionMap) {
  // Copy
  const btnCopy = document.getElementById('btn-copy');
  if (btnCopy) {
    btnCopy.addEventListener('click', async () => {
      if (!currentQuote) return;
      btnCopy.style.pointerEvents = 'none';
      await handleCopy(currentQuote);
      showToast('Copiada al portapapeles', 'success');
      // Show next after brief delay
      setTimeout(() => showNextQuote(), 600);
    });
  }

  // Save
  const btnSave = document.getElementById('btn-save');
  if (btnSave) {
    btnSave.addEventListener('click', async () => {
      if (!currentQuote) return;
      const alreadySaved = await isQuoteSaved(currentQuote.id);
      if (alreadySaved) {
        showToast('Ya está en tu banco', 'info');
        return;
      }
      await handleSave(currentQuote);
      showToast('Guardada en tu banco', 'info');
      // Update button state
      btnSave.classList.add('saved');
      btnSave.querySelector('svg').setAttribute('fill', 'currentColor');
      btnSave.querySelector('svg + span, span:last-child');
      // Update text by replacing innerHTML partially
      const textNodes = btnSave.childNodes;
      for (const node of textNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = '\n        Guardada\n      ';
        }
      }
    });
  }

  // Discard
  const btnDiscard = document.getElementById('btn-discard');
  if (btnDiscard) {
    btnDiscard.addEventListener('click', async () => {
      if (!currentQuote) return;
      btnDiscard.style.pointerEvents = 'none';
      await handleDiscard(currentQuote);
      setTimeout(() => showNextQuote(), 300);
    });
  }

  // Share
  const btnShare = document.getElementById('btn-share');
  if (btnShare) {
    btnShare.addEventListener('click', async () => {
      if (!currentQuote) return;
      const result = await handleShare(currentQuote);
      if (result === 'copied') {
        showToast('Texto copiado para compartir', 'success');
      } else if (result === 'shared') {
        showToast('Compartida', 'success');
      }
    });
  }

  // Next
  const btnNext = document.getElementById('btn-next');
  if (btnNext) {
    btnNext.addEventListener('click', () => showNextQuote());
  }

  // Expand
  const btnExpand = document.getElementById('btn-expand');
  if (btnExpand && currentQuote) {
    btnExpand.addEventListener('click', () => {
      const textEl = document.getElementById('quote-text');
      textEl.textContent = currentQuote.text;
      textEl.classList.add('expanded');
      btnExpand.remove();
    });
  }

  // Open filters
  const btnFilters = document.getElementById('btn-open-filters');
  if (btnFilters) {
    btnFilters.addEventListener('click', () => openFilters(() => showNextQuote()));
  }

  // Remove individual filter chips
  document.querySelectorAll('.filter-chip-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = e.target.dataset.filterType;
      const value = e.target.dataset.filterValue;
      const filters = getFilters();

      if (type === 'emotion') {
        filters.emotions = filters.emotions.filter(e => e !== value);
      } else if (type === 'author') {
        filters.author = null;
      } else if (type === 'genre') {
        filters.genre = null;
      }

      setFilters(filters);
      showNextQuote();
    });
  });

  // Keyboard shortcuts
  const handleKeyboard = (e) => {
    if (document.querySelector('.modal-overlay.open') || document.querySelector('.drawer.open')) return;

    if (e.key === 'c' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      document.getElementById('btn-copy')?.click();
    } else if (e.key === 's' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      document.getElementById('btn-save')?.click();
    } else if (e.key === 'x' || e.key === 'Escape') {
      e.preventDefault();
      document.getElementById('btn-discard')?.click();
    } else if (e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      document.getElementById('btn-next')?.click();
    } else if (e.key === 'f') {
      e.preventDefault();
      document.getElementById('btn-open-filters')?.click();
    }
  };

  // Remove previous listener first
  document.removeEventListener('keydown', window._homeKeyHandler);
  window._homeKeyHandler = handleKeyboard;
  document.addEventListener('keydown', handleKeyboard);
}
