import assert from 'node:assert/strict';
import test from 'node:test';
import { getPhraseReadingTiming } from './phraseReadingTiming';

test('paces a short article and gives the closing word more time', () => {
  assert.deepEqual(getPhraseReadingTiming('a striped tiger'), [
    { text: 'a ', startMs: 0, durationMs: 180 },
    { text: 'striped ', startMs: 180, durationMs: 340 },
    { text: 'tiger', startMs: 520, durationMs: 720 },
  ]);
});

test('leaves a shorter pause after a comma than at a sentence break', () => {
  const phrase = 'Hello, Sam! Come here';
  const words = getPhraseReadingTiming(phrase);
  const pauses = words.slice(1).map((word, index) => {
    const previousWord = words[index];
    return word.startMs - (previousWord.startMs + previousWord.durationMs);
  });

  assert.deepEqual(pauses, [250, 500, 0]);
  assert.equal(words.map(word => word.text).join(''), phrase);
});
