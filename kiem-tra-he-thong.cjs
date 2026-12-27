const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
function load(file, vars = {}) {
  const ctx = vm.createContext({window: {}, document: {addEventListener() {}}, console, ...vars});
  vm.runInContext(read(file), ctx, {filename: file});
  return ctx;
}
const sentence = load('game-dich-cau.js');
const pinyin = load('game-pinyin.js');
for (const input of ['nu:3', 'NU:3', 'nu：3', 'nv3', 'nǚ', 'nu\u0308\u030c']) {
  assert.equal(sentence.gradeSentenceAnswer(input, {zh:'女',py:'nǚ'}, 'han-py'), 2, input);
  assert.equal(pinyin.gradePinyinAnswer(input, 'nǚ'), 2, input);
}
for (const [input, target, grade] of [
  ['nu3','nǚ',0], ['nv4','nǚ',1], ['nv','nǚ',1], ['','nǚ',0],
  ['lüe4','lüè',2], ['shui3','shuǐ',2], ['liu2','liú',2], ['ni3 hao3','nǐ hǎo',2],
  ['ma5','ma',2], ['ma0','ma',2], ['ma6','ma',0], ['','',0]
]) {
  assert.equal(sentence.gradeSentenceAnswer(input,{py:target},'han-py'),grade,input);
  assert.equal(pinyin.gradePinyinAnswer(input,target),grade,input);
}
console.log('PASS: Pinyin chữ ü, u:, v, thanh số, thanh điệu, chữ hoa, NFC, đầu vào rỗng');
