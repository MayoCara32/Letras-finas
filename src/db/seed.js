/**
 * Letras Quietas — Seed Loader
 * Loads initial quote data into IndexedDB on first run.
 */

import seedData from './seed-data.json';
import { openDB, getAll, put, add } from './database.js';

function generateId(index) {
  return 'seed_' + String(index).padStart(4, '0');
}

export async function seedDatabase() {
  // Check if already seeded
  const existingQuotes = await getAll('quotes');
  if (existingQuotes.length > 0) {
    console.log(`Database already has ${existingQuotes.length} quotes. Skipping seed.`);
    return false;
  }

  console.log('Seeding database...');

  const db = await openDB();

  // 1. Seed emotions
  const emotionTx = db.transaction('emotions', 'readwrite');
  const emotionStore = emotionTx.objectStore('emotions');
  for (const emotion of seedData.emotions) {
    emotionStore.put(emotion);
  }
  await new Promise((res, rej) => {
    emotionTx.oncomplete = res;
    emotionTx.onerror = () => rej(emotionTx.error);
  });

  // 2. Seed quotes
  const quoteTx = db.transaction('quotes', 'readwrite');
  const quoteStore = quoteTx.objectStore('quotes');
  for (let i = 0; i < seedData.quotes.length; i++) {
    const q = seedData.quotes[i];
    quoteStore.put({
      id: generateId(i),
      text: q.text,
      author: q.author,
      source: q.source,
      genre: q.genre,
      is_manual: 0,
      include_in_recs: 1,
      created_at: new Date().toISOString()
    });
  }
  await new Promise((res, rej) => {
    quoteTx.oncomplete = res;
    quoteTx.onerror = () => rej(quoteTx.error);
  });

  // 3. Seed quote-emotion associations
  const qeTx = db.transaction('quote_emotions', 'readwrite');
  const qeStore = qeTx.objectStore('quote_emotions');
  for (let i = 0; i < seedData.quotes.length; i++) {
    const q = seedData.quotes[i];
    for (const emoId of (q.emotions || [])) {
      qeStore.add({ quote_id: generateId(i), emotion_id: emoId });
    }
  }
  await new Promise((res, rej) => {
    qeTx.oncomplete = res;
    qeTx.onerror = () => rej(qeTx.error);
  });

  console.log(`Seeded ${seedData.quotes.length} quotes and ${seedData.emotions.length} emotions.`);
  return true;
}
