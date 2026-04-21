/**
 * Letras Quietas — Quote Selection Engine
 * Selects quotes using weighted random, respecting filters and visibility.
 */

import {
  getAllQuotesWithEmotions,
  getAllVisibilities,
  logInteraction
} from '../db/database.js';

/** Active filters state */
let currentFilters = {
  emotions: [],
  author: null,
  genre: null
};

/** History of recently shown quote IDs (to avoid immediate repeats) */
let recentlyShown = [];
const RECENT_LIMIT = 10;

export function setFilters(filters) {
  currentFilters = { ...currentFilters, ...filters };
}

export function getFilters() {
  return { ...currentFilters };
}

export function clearFilters() {
  currentFilters = { emotions: [], author: null, genre: null };
}

export function hasActiveFilters() {
  return (
    currentFilters.emotions.length > 0 ||
    currentFilters.author !== null ||
    currentFilters.genre !== null
  );
}

/**
 * Select the next quote based on active filters, visibility, and weights.
 * @returns {Object|null} The selected quote with emotions, or null if pool is empty.
 */
export async function selectQuote() {
  const allQuotes = await getAllQuotesWithEmotions();
  const visibilities = await getAllVisibilities();

  // Build visibility lookup
  const visMap = {};
  for (const v of visibilities) {
    visMap[v.quote_id] = v;
  }

  // 1. Filter pool
  let pool = allQuotes.filter(q => {
    // Must be included in recommendations
    if (!q.include_in_recs) return false;

    // Exclude hidden
    const vis = visMap[q.id];
    if (vis && vis.status === 'hidden') return false;

    // Filter by emotions (if any selected, quote must have at least one)
    if (currentFilters.emotions.length > 0) {
      const hasMatch = currentFilters.emotions.some(e => q.emotions.includes(e));
      if (!hasMatch) return false;
    }

    // Filter by author
    if (currentFilters.author) {
      const qAuthor = q.author || 'Autor desconocido';
      if (qAuthor !== currentFilters.author) return false;
    }

    // Filter by genre
    if (currentFilters.genre) {
      if (q.genre !== currentFilters.genre) return false;
    }

    return true;
  });

  if (pool.length === 0) return null;

  // 2. Compute weights
  const weighted = pool.map(q => {
    const vis = visMap[q.id];
    let weight = vis ? vis.weight : 1.0;

    // Deprioritize recently shown
    if (recentlyShown.includes(q.id)) {
      weight *= 0.1;
    }

    return { quote: q, weight: Math.max(weight, 0.01) };
  });

  // 3. Weighted random selection
  const totalWeight = weighted.reduce((sum, w) => sum + w.weight, 0);
  let random = Math.random() * totalWeight;

  let selected = weighted[0].quote;
  for (const w of weighted) {
    random -= w.weight;
    if (random <= 0) {
      selected = w.quote;
      break;
    }
  }

  // 4. Track in recent history
  recentlyShown.push(selected.id);
  if (recentlyShown.length > RECENT_LIMIT) {
    recentlyShown.shift();
  }

  // 5. Log view
  await logInteraction(selected.id, 'view');

  return selected;
}

/**
 * Get the count of available quotes in the current filter pool.
 */
export async function getPoolSize() {
  const allQuotes = await getAllQuotesWithEmotions();
  const visibilities = await getAllVisibilities();

  const visMap = {};
  for (const v of visibilities) visMap[v.quote_id] = v;

  return allQuotes.filter(q => {
    if (!q.include_in_recs) return false;
    const vis = visMap[q.id];
    if (vis && vis.status === 'hidden') return false;

    if (currentFilters.emotions.length > 0) {
      const hasMatch = currentFilters.emotions.some(e => q.emotions.includes(e));
      if (!hasMatch) return false;
    }

    if (currentFilters.author) {
      const qAuthor = q.author || 'Autor desconocido';
      if (qAuthor !== currentFilters.author) return false;
    }

    if (currentFilters.genre && q.genre !== currentFilters.genre) return false;

    return true;
  }).length;
}
