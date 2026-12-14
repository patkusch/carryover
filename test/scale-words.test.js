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
