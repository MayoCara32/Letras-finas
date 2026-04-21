/**
 * Letras Quietas — Visibility Manager
 * Handles the visibility rules when users interact with quotes.
 */

import {
  getVisibility,
  setVisibility,
  logInteraction,
  saveToBank,
  isQuoteSaved
} from '../db/database.js';

const DISCARD_MULTIPLIER = 0.7;

/**
 * Handle COPY action:
 * - Copy text to clipboard
 * - Mark as hidden (won't appear again until reset)
 * - Log interaction
 */
export async function handleCopy(quote) {
  const formattedText = formatForClipboard(quote);

  try {
    await navigator.clipboard.writeText(formattedText);
  } catch (err) {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = formattedText;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  await setVisibility(quote.id, 'hidden', 0);
  await logInteraction(quote.id, 'copy');

  return true;
}

/**
 * Handle SAVE action:
 * - Save to bank
 * - Do NOT change visibility
 * - Do NOT copy to clipboard
 * - Log interaction
 */
export async function handleSave(quote) {
  await saveToBank(quote.id);
  await logInteraction(quote.id, 'save');
  return true;
}

/**
 * Handle DISCARD action:
 * - Lower weight (deprioritize)
 * - Do NOT hide completely
 * - Log interaction
 */
export async function handleDiscard(quote) {
  const existing = await getVisibility(quote.id);
  const currentWeight = existing ? existing.weight : 1.0;
  const newWeight = currentWeight * DISCARD_MULTIPLIER;

  await setVisibility(quote.id, 'deprioritized', newWeight);
  await logInteraction(quote.id, 'discard');

  return true;
}

/**
 * Handle SHARE action:
 * - Format text for sharing
 * - Use Web Share API if available, otherwise copy formatted text
 */
export async function handleShare(quote) {
  const text = formatForShare(quote);

  if (navigator.share) {
    try {
      await navigator.share({ text });
      return 'shared';
    } catch (err) {
      // User cancelled or error
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
      }
    }
  }

  // Fallback: copy formatted text
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'error';
  }
}

/**
 * Copy a quote from the bank (doesn't change visibility)
 */
export async function handleBankCopy(quote) {
  const formattedText = formatForClipboard(quote);
  try {
    await navigator.clipboard.writeText(formattedText);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = formattedText;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  }
}

// === Formatting ===

function formatForClipboard(quote) {
  const author = quote.author || 'Autor desconocido';
  let text = `"${quote.text}"`;
  text += `\n— ${author}`;
  if (quote.source) text += `, ${quote.source}`;
  return text;
}

function formatForShare(quote) {
  const author = quote.author || 'Autor desconocido';
  let text = `"${quote.text}"`;
  text += `\n— ${author}`;
  if (quote.source) text += `, ${quote.source}`;
  text += `\n\nvía Letras Quietas ✦`;
  return text;
}
