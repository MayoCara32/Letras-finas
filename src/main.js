/**
 * Letras Quietas — Main Entry Point
 * Initializes database, handles routing, and manages theme.
 */

import { seedDatabase } from './db/seed.js';
import { renderHome } from './pages/home.js';
import { renderBank } from './pages/bank.js';
import { renderSettings } from './pages/settings.js';

// === State ===
let currentPage = 'home';

// === Init ===
async function init() {
  console.log('✦ Letras Quietas — Initializing...');

  // Load saved theme
  const savedTheme = localStorage.getItem('lq-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Seed database on first run
  await seedDatabase();

  // Set up navigation
  setupNavigation();

  // Set up theme toggle
  setupThemeToggle();

  // Render initial page
  await navigateTo('home');

  console.log('✦ Ready.');
}

// === Navigation ===
function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.dataset.page;
      if (page && page !== currentPage) {
        navigateTo(page);
      }
    });
  });
}

async function navigateTo(page) {
  currentPage = page;

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  const main = document.getElementById('app-main');

  // Remove keyboard handlers when leaving home
  if (page !== 'home' && window._homeKeyHandler) {
    document.removeEventListener('keydown', window._homeKeyHandler);
  }

  switch (page) {
    case 'home':
      await renderHome(main);
      break;
    case 'bank':
      await renderBank(main);
      break;
    case 'settings':
      await renderSettings(main);
      break;
    default:
      main.innerHTML = '<p>Página no encontrada.</p>';
  }
}

// === Theme ===
function setupThemeToggle() {
  const btn = document.getElementById('btn-theme');
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('lq-theme', next);
    updateThemeIcon(next);
  });
  updateThemeIcon(document.documentElement.getAttribute('data-theme') || 'dark');
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('btn-theme');
  if (theme === 'light') {
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    btn.title = 'Cambiar a modo oscuro';
  } else {
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `;
    btn.title = 'Cambiar a modo claro';
  }
}

// === Start ===
document.addEventListener('DOMContentLoaded', init);
