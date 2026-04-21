/**
 * Letras Quietas — Filters Drawer
 * Side panel for selecting emotions, author, and genre.
 */

import { getAll, getAuthors } from '../db/database.js';
import { getFilters, setFilters } from '../engine/selector.js';

let onApplyCallback = null;
let tempFilters = {};

export async function openFilters(onApply) {
  onApplyCallback = onApply;
  tempFilters = { ...getFilters() };
  if (!tempFilters.emotions) tempFilters.emotions = [];

  const emotions = await getAll('emotions');
  const authors = await getAuthors();

  renderDrawerContent(emotions, authors);

  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('filter-drawer');
  overlay.classList.add('open');
  drawer.classList.add('open');

  // Close handlers
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDrawer();
  });
}

function closeDrawer() {
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('filter-drawer');
  overlay.classList.remove('open');
  drawer.classList.remove('open');
}

function renderDrawerContent(emotions, authors) {
  const body = document.getElementById('drawer-body');

  const primaryEmotions = emotions.filter(e => e.category === 'primary').sort((a, b) => a.sort_order - b.sort_order);
  const advancedEmotions = emotions.filter(e => e.category === 'advanced').sort((a, b) => a.sort_order - b.sort_order);

  const genres = [
    { id: 'cite', label: 'Cita célebre' },
    { id: 'poem', label: 'Fragmento de poema' },
    { id: 'paragraph', label: 'Párrafo' },
    { id: 'long', label: 'Segmento largo' }
  ];

  body.innerHTML = `
    <div class="drawer-section">
      <h3 class="drawer-section-title">Emociones</h3>
      <p class="drawer-section-subtitle">Principales</p>
      <div class="drawer-emotions-grid" id="filter-emotions-primary">
        ${primaryEmotions.map(e => renderEmotionTag(e)).join('')}
      </div>
      <p class="drawer-section-subtitle" style="margin-top: var(--sp-4);">Avanzadas</p>
      <div class="drawer-emotions-grid" id="filter-emotions-advanced">
        ${advancedEmotions.map(e => renderEmotionTag(e)).join('')}
      </div>
    </div>

    <div class="drawer-section">
      <h3 class="drawer-section-title">Autor</h3>
      <input
        type="text"
        class="drawer-author-search"
        id="filter-author-search"
        placeholder="Buscar autor..."
        autocomplete="off"
      />
      <div class="drawer-author-list" id="filter-author-list">
        <div class="drawer-author-item ${!tempFilters.author ? 'active' : ''}" data-author="">
          Todos los autores
          <span class="drawer-author-count">${authors.reduce((s, a) => s + a.count, 0)}</span>
        </div>
        ${authors.map(a => `
          <div class="drawer-author-item ${tempFilters.author === a.name ? 'active' : ''}" data-author="${a.name}">
            ${a.name}
            <span class="drawer-author-count">${a.count}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="drawer-section">
      <h3 class="drawer-section-title">Género</h3>
      <div class="drawer-genre-list" id="filter-genre-list">
        <div class="drawer-genre-item ${!tempFilters.genre ? 'active' : ''}" data-genre="">
          Todos los géneros
        </div>
        ${genres.map(g => `
          <div class="drawer-genre-item ${tempFilters.genre === g.id ? 'active' : ''}" data-genre="${g.id}">
            ${g.label}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Add action buttons
  const drawer = document.getElementById('filter-drawer');
  let actionsEl = drawer.querySelector('.drawer-actions');
  if (!actionsEl) {
    actionsEl = document.createElement('div');
    actionsEl.className = 'drawer-actions';
    drawer.appendChild(actionsEl);
  }
  actionsEl.innerHTML = `
    <button class="btn-secondary" id="btn-clear-filters">Limpiar</button>
    <button class="btn-primary" id="btn-apply-filters">Aplicar filtros</button>
  `;

  attachFilterEvents(authors);
}

function renderEmotionTag(emotion) {
  const isActive = tempFilters.emotions.includes(emotion.id);
  return `
    <span class="emotion-tag emotion-tag--${emotion.id} ${isActive ? 'active' : ''}" data-emotion="${emotion.id}">
      <span class="dot"></span>
      ${emotion.label}
    </span>
  `;
}

function attachFilterEvents(authors) {
  // Emotion toggles
  document.querySelectorAll('.drawer-emotions-grid .emotion-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const emoId = tag.dataset.emotion;
      const idx = tempFilters.emotions.indexOf(emoId);
      if (idx >= 0) {
        tempFilters.emotions.splice(idx, 1);
        tag.classList.remove('active');
      } else {
        tempFilters.emotions.push(emoId);
        tag.classList.add('active');
      }
    });
  });

  // Author selection
  document.querySelectorAll('.drawer-author-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.drawer-author-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      tempFilters.author = item.dataset.author || null;
    });
  });

  // Author search
  const searchInput = document.getElementById('filter-author-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.drawer-author-item').forEach(item => {
        const name = item.dataset.author.toLowerCase();
        const show = !q || name.includes(q) || item.dataset.author === '';
        item.style.display = show ? '' : 'none';
      });
    });
  }

  // Genre selection
  document.querySelectorAll('.drawer-genre-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.drawer-genre-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      tempFilters.genre = item.dataset.genre || null;
    });
  });

  // Apply
  document.getElementById('btn-apply-filters').addEventListener('click', () => {
    setFilters(tempFilters);
    closeDrawer();
    if (onApplyCallback) onApplyCallback();
  });

  // Clear
  document.getElementById('btn-clear-filters').addEventListener('click', () => {
    tempFilters = { emotions: [], author: null, genre: null };
    // Reset UI
    document.querySelectorAll('.emotion-tag').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.drawer-author-item').forEach(i => {
      i.classList.remove('active');
      if (!i.dataset.author) i.classList.add('active');
    });
    document.querySelectorAll('.drawer-genre-item').forEach(i => {
      i.classList.remove('active');
      if (!i.dataset.genre) i.classList.add('active');
    });
  });
}
