/**
 * Letras Quietas — Export Module
 * Exports the personal bank in various formats.
 */

import { getSavedQuotesWithDetails } from '../db/database.js';

/**
 * Export saved quotes in specified format.
 * @param {'json'|'csv'|'txt'} format
 */
export async function exportBank(format = 'json') {
  const quotes = await getSavedQuotesWithDetails();

  let content, filename, mimeType;

  switch (format) {
    case 'json':
      content = exportAsJSON(quotes);
      filename = 'letras-quietas-banco.json';
      mimeType = 'application/json';
      break;
    case 'csv':
      content = exportAsCSV(quotes);
      filename = 'letras-quietas-banco.csv';
      mimeType = 'text/csv';
      break;
    case 'txt':
      content = exportAsTXT(quotes);
      filename = 'letras-quietas-banco.txt';
      mimeType = 'text/plain';
      break;
    default:
      throw new Error(`Formato no soportado: ${format}`);
  }

  downloadFile(content, filename, mimeType);
}

function exportAsJSON(quotes) {
  const data = quotes.map(q => ({
    text: q.text,
    author: q.author || 'Autor desconocido',
    source: q.source || null,
    genre: q.genre,
    emotions: q.emotions,
    is_manual: !!q.is_manual,
    saved_at: q.saved_at
  }));
  return JSON.stringify(data, null, 2);
}

function exportAsCSV(quotes) {
  const header = 'Frase,Autor,Fuente,Género,Emociones,Manual,Guardada';
  const rows = quotes.map(q => {
    const text = `"${q.text.replace(/"/g, '""')}"`;
    const author = `"${(q.author || 'Autor desconocido').replace(/"/g, '""')}"`;
    const source = `"${(q.source || '').replace(/"/g, '""')}"`;
    const genre = q.genre;
    const emotions = `"${q.emotions.join(', ')}"`;
    const manual = q.is_manual ? 'Sí' : 'No';
    const saved = q.saved_at;
    return [text, author, source, genre, emotions, manual, saved].join(',');
  });
  return [header, ...rows].join('\n');
}

function exportAsTXT(quotes) {
  return quotes.map((q, i) => {
    const author = q.author || 'Autor desconocido';
    let entry = `${i + 1}.\n`;
    entry += `"${q.text}"\n`;
    entry += `— ${author}`;
    if (q.source) entry += `, ${q.source}`;
    entry += `\n`;
    return entry;
  }).join('\n───────────────────────\n\n');
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
