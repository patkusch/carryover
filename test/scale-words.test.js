import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../src/compare.js';

const clean = (source, target, to) => assert.deepEqual(check(source, target, { sourceLang: 'en', targetLang: to }).issues, [], `${source} / ${target}`);
const caught = (source, target, to) => assert.equal(check(source, target, { sourceLang: 'en', targetLang: to }).ok, false, `${source} / ${target}`);

test('Dutch and Italian words for million and billion are read', () => {
  clean('It cost 5 million.', 'Het kostte 5 miljoen.', 'nl');
  clean('It cost 5 billion.', 'Het kostte 5 miljard.', 'nl');
  clean('It cost 5 billion.', 'È costato 5 miliardi.', 'it');
  clean('It cost 1 billion.', 'È costato 1 miliardo.', 'it');
  caught('It cost 5 billion.', 'Het kostte 5 miljoen.', 'nl');
});

test('the word for thousand is read in each language', () => {
  for (const [to, text] of [['es', 'Tiene 5 mil usuarios.'], ['pt', 'Tem 5 mil utilizadores.'], ['de', 'Es hat 5 Tausend Nutzer.'], ['fr', 'Il y a 5 mille abonnés.'], ['it', 'Ha 5 mila utenti.'], ['nl', 'Er zijn 5 duizend gebruikers.']]) {
    clean('It has 5 thousand users.', text, to);
    caught('It has 5 million users.', text, to);
  }
  clean('It cost 5 billion.', 'Costó 5 mil millones.', 'es');
  clean('It cost 5 billion.', 'Custou 5 mil milhões.', 'pt');
});

test('a small word between the million and the currency does not hide the amount', () => {
  clean('It cost 5 million euros.', 'Costó 5 millones de euros.', 'es');
  clean('It cost 5 million euros.', 'Il a coûté 5 millions d’euros.', 'fr');
  clean('It cost 5 million euros.', 'È costato 5 milioni di euro.', 'it');
  caught('It cost 5 million euros.', 'Costó 6 millones de euros.', 'es');
  caught('It cost 5 million euros.', 'Costó 5 millones de dólares.', 'es');
});

test('a decimal number of millions matches the same number written out', () => {
  clean('It cost 16.4 million.', 'Es kostete 16.400.000.', 'de');
  clean('It cost 1.005 million.', 'Es kostete 1.005.000.', 'de');
  for (let i = 1; i < 1000; i++) {
    const tenths = `${Math.floor(i / 10)}.${i % 10}`;
    clean(`It cost ${tenths} million.`, `Es kostete ${i * 100000}.`, 'de');
  }
});

test('a Swiss amount is read with a straight or a curly apostrophe', () => {
  clean('It cost CHF 1,234.50.', "Es kostete CHF 1'234.50.", 'de');
  clean('It cost CHF 1,234.50.', 'Es kostete CHF 1’234.50.', 'de');
  clean('It cost CHF 1,234,567.', 'Es kostete CHF 1’234’567.', 'de');
  caught('It cost CHF 1,234.50.', 'Es kostete CHF 1’324.50.', 'de');
});
