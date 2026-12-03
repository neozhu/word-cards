const shortWords = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);

function estimateSyllables(word: string) {
  const pronounced = word
    .replace(/([^aeiouytd])ed\b/g, '$1d')
    .replace(/([^aeiouyl])e(s?)\b/g, '$1$2');
  return Math.max(1, pronounced.match(/[aeiouy]+/g)?.length ?? 0);
}

export function getPhraseReadingTiming(phrase: string) {
  const words = phrase.match(/\s*\S+(?:\s+[–—])?\s*/g) ?? [];
  let startMs = 0;

  return words.map((text, index) => {
    const ending = text.trimEnd().replace(/["'’”)\]]+$/, '');
    const word = ending.toLowerCase().replace(/[^a-z'-]/g, '');
    const pauseMs = /[.!?…]$/.test(ending) ? 500 : /[,;:–—]$/.test(ending) ? 250 : 0;
    const endsGroup = pauseMs > 0 || index === words.length - 1;
    const spokenMs = shortWords.has(word) ? 180 : 60 + estimateSyllables(word) * 280;
    const durationMs = spokenMs + (endsGroup ? 100 : 0);
    const timing = { text, startMs, durationMs };

    startMs += durationMs + pauseMs;
    return timing;
  });
}
