/**
 * Text highlighting utilities
 */

export interface HighlightInfo {
  word: string;
  charIndex: number;
  wordLength: number;
}

export const getHighlightedSegments = (text: string, currentCharIndex: number): { before: string, highlight: string, after: string } => {
  if (!text) return { before: '', highlight: '', after: '' };
  
  // Find the word at currentCharIndex
  const words = text.split(/(\s+)/);
  let currentPos = 0;
  let highlightWord = '';
  let beforeText = '';
  let afterText = '';
  let found = false;

  for (const part of words) {
    if (!found && currentPos <= currentCharIndex && currentCharIndex < currentPos + part.length) {
      highlightWord = part;
      found = true;
    } else if (!found) {
      beforeText += part;
    } else {
      afterText += part;
    }
    currentPos += part.length;
  }

  return { before: beforeText, highlight: highlightWord, after: afterText };
};
