/**
 * Letras Quietas — IndexedDB Database Layer
 * Wraps IndexedDB operations for quotes, emotions, visibility, history & bank.
 */

const DB_NAME = 'letras_quietas';
const DB_VERSION = 1;

let dbInstance = null;

function openDB() {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = (e) => {
      const db = e.target.result;

      // Quotes store
      if (!db.objectStoreNames.contains('quotes')) {
        const qs = db.createObjectStore('quotes', { keyPath: 'id' });
        qs.createIndex('author', 'author', { unique: false });
        qs.createIndex('genre', 'genre', { unique: false });
        qs.createIndex('is_manual', 'is_manual', { unique: false });
      }

      // Emotions store
      if (!db.objectStoreNames.contains('emotions')) {
        db.createObjectStore('emotions', { keyPath: 'id' });
      }

      // Quote-Emotions mapping (compound key)
      if (!db.objectStoreNames.contains('quote_emotions')) {
        const qe = db.createObjectStore('quote_emotions', { autoIncrement: true });
        qe.createIndex('quote_id', 'quote_id', { unique: false });
        qe.createIndex('emotion_id', 'emotion_id', { unique: false });
        qe.createIndex('compound', ['quote_id', 'emotion_id'], { unique: true });
      }

      // Interaction log
      if (!db.objectStoreNames.contains('interaction_log')) {
        const il = db.createObjectStore('interaction_log', { keyPath: 'id', autoIncrement: true });
        il.createIndex('quote_id', 'quote_id', { unique: false });
        il.createIndex('action', 'action', { unique: false });
        il.createIndex('timestamp', 'timestamp', { unique: false });
      }

      // Quote visibility
      if (!db.objectStoreNames.contains('quote_visibility')) {
        db.createObjectStore('quote_visibility', { keyPath: 'quote_id' });
      }

      // Saved quotes (bank)
      if (!db.objectStoreNames.contains('saved_quotes')) {
        const sq = db.createObjectStore('saved_quotes', { keyPath: 'id', autoIncrement: true });
        sq.createIndex('quote_id', 'quote_id', { unique: true });
        sq.createIndex('saved_at', 'saved_at', { unique: false });
      }
    };

    req.onsuccess = (e) => {
      dbInstance = e.target.result;
      resolve(dbInstance);
    };

    req.onerror = (e) => reject(e.target.error);
  });
}

// === Generic helpers ===

async function getStore(storeName, mode = 'readonly') {
  const db = await openDB();
  return db.transaction(storeName, mode).objectStore(storeName);
}

function promisifyRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAll(storeName) {
  const store = await getStore(storeName);
  return promisifyRequest(store.getAll());
}

async function getByKey(storeName, key) {
  const store = await getStore(storeName);
  return promisifyRequest(store.get(key));
}

async function put(storeName, data) {
  const store = await getStore(storeName, 'readwrite');
  return promisifyRequest(store.put(data));
}

async function add(storeName, data) {
  const store = await getStore(storeName, 'readwrite');
  return promisifyRequest(store.add(data));
}

async function deleteByKey(storeName, key) {
  const store = await getStore(storeName, 'readwrite');
  return promisifyRequest(store.delete(key));
}

async function clearStore(storeName) {
  const store = await getStore(storeName, 'readwrite');
  return promisifyRequest(store.clear());
}

async function getAllByIndex(storeName, indexName, value) {
  const store = await getStore(storeName);
  const index = store.index(indexName);
  return promisifyRequest(index.getAll(value));
}

async function countStore(storeName) {
  const store = await getStore(storeName);
  return promisifyRequest(store.count());
}

// === Domain-specific API ===

/** Get all quotes with their emotions attached */
async function getAllQuotesWithEmotions() {
  const quotes = await getAll('quotes');
  const qeAll = await getAll('quote_emotions');

  const emotionMap = {};
  for (const qe of qeAll) {
    if (!emotionMap[qe.quote_id]) emotionMap[qe.quote_id] = [];
    emotionMap[qe.quote_id].push(qe.emotion_id);
  }

  return quotes.map(q => ({
    ...q,
    emotions: emotionMap[q.id] || []
  }));
}

/** Get a single quote with emotions */
async function getQuoteWithEmotions(quoteId) {
  const quote = await getByKey('quotes', quoteId);
  if (!quote) return null;
  const emotions = await getAllByIndex('quote_emotions', 'quote_id', quoteId);
  return { ...quote, emotions: emotions.map(e => e.emotion_id) };
}

/** Get visibility for a quote */
async function getVisibility(quoteId) {
  return getByKey('quote_visibility', quoteId);
}

/** Get all visibilities */
async function getAllVisibilities() {
  return getAll('quote_visibility');
}

/** Set visibility */
async function setVisibility(quoteId, status, weight = 1.0) {
  return put('quote_visibility', {
    quote_id: quoteId,
    status,
    weight,
    updated_at: new Date().toISOString()
  });
}

/** Log an interaction */
async function logInteraction(quoteId, action) {
  return add('interaction_log', {
    quote_id: quoteId,
    action,
    timestamp: new Date().toISOString()
  });
}

/** Get interaction counts */
async function getInteractionCounts() {
  const all = await getAll('interaction_log');
  const counts = { view: 0, copy: 0, save: 0, discard: 0 };
  for (const log of all) {
    if (counts[log.action] !== undefined) counts[log.action]++;
  }
  return counts;
}

/** Check if quote is saved */
async function isQuoteSaved(quoteId) {
  const saved = await getAllByIndex('saved_quotes', 'quote_id', quoteId);
  return saved.length > 0;
}

/** Save a quote to bank */
async function saveToBank(quoteId, notes = null) {
  const already = await isQuoteSaved(quoteId);
  if (already) return;
  return add('saved_quotes', {
    quote_id: quoteId,
    saved_at: new Date().toISOString(),
    notes
  });
}

/** Remove from bank */
async function removeFromBank(quoteId) {
  const saved = await getAllByIndex('saved_quotes', 'quote_id', quoteId);
  if (saved.length > 0) {
    return deleteByKey('saved_quotes', saved[0].id);
  }
}

/** Get all saved quotes with full data */
async function getSavedQuotesWithDetails() {
  const saved = await getAll('saved_quotes');
  const results = [];
  for (const s of saved) {
    const quote = await getQuoteWithEmotions(s.quote_id);
    if (quote) {
      results.push({ ...quote, saved_at: s.saved_at, saved_id: s.id, notes: s.notes });
    }
  }
  return results.sort((a, b) => new Date(b.saved_at) - new Date(a.saved_at));
}

/** Get unique authors from quotes */
async function getAuthors() {
  const quotes = await getAll('quotes');
  const authorMap = {};
  for (const q of quotes) {
    const name = q.author || 'Autor desconocido';
    if (!authorMap[name]) authorMap[name] = 0;
    authorMap[name]++;
  }
  return Object.entries(authorMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

/** Reset all visibility */
async function resetAllVisibility() {
  return clearStore('quote_visibility');
}

/** Reactivate hidden quotes only */
async function reactivateHidden() {
  const all = await getAll('quote_visibility');
  const db = await openDB();
  const tx = db.transaction('quote_visibility', 'readwrite');
  const store = tx.objectStore('quote_visibility');

  for (const v of all) {
    if (v.status === 'hidden') {
      store.put({ ...v, status: 'active', updated_at: new Date().toISOString() });
    }
  }

  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

/** Add a manual quote */
async function addManualQuote(data) {
  const id = 'manual_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
  const quote = {
    id,
    text: data.text,
    author: data.author || null,
    source: data.source || null,
    genre: data.genre || 'cite',
    is_manual: 1,
    include_in_recs: data.include_in_recs !== undefined ? data.include_in_recs : 1,
    created_at: new Date().toISOString()
  };

  await put('quotes', quote);

  // Add emotion associations
  const db = await openDB();
  const tx = db.transaction('quote_emotions', 'readwrite');
  const store = tx.objectStore('quote_emotions');
  for (const emoId of (data.emotions || [])) {
    store.add({ quote_id: id, emotion_id: emoId });
  }

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });

  // Auto-save to bank
  await saveToBank(id);

  return id;
}

/** Delete a manual quote completely */
async function deleteManualQuote(quoteId) {
  await deleteByKey('quotes', quoteId);
  await removeFromBank(quoteId);

  // Remove emotion associations
  const qeAll = await getAllByIndex('quote_emotions', 'quote_id', quoteId);
  const db = await openDB();
  const tx = db.transaction('quote_emotions', 'readwrite');
  const store = tx.objectStore('quote_emotions');
  for (const qe of qeAll) {
    store.delete(qe.id || qe.__key);
  }
}

/** Get quote count */
async function getQuoteCount() {
  return countStore('quotes');
}

/** Get saved count */
async function getSavedCount() {
  return countStore('saved_quotes');
}

export {
  openDB,
  getAll,
  getByKey,
  put,
  add,
  deleteByKey,
  clearStore,
  getAllByIndex,
  getAllQuotesWithEmotions,
  getQuoteWithEmotions,
  getVisibility,
  getAllVisibilities,
  setVisibility,
  logInteraction,
  getInteractionCounts,
  isQuoteSaved,
  saveToBank,
  removeFromBank,
  getSavedQuotesWithDetails,
  getAuthors,
  resetAllVisibility,
  reactivateHidden,
  addManualQuote,
  deleteManualQuote,
  getQuoteCount,
  getSavedCount
};
