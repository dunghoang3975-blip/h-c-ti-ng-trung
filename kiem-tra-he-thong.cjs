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
const example = {zh:'今天我去学校。',py:'jīntiān wǒ qù xuéxiào',vi:'Hôm nay tôi đi học.'};
for (const input of ['今天我去学校。','我今天去学校',' 我 今天 去 学校。 ']) {
  assert.equal(sentence.gradeSentenceAnswer(input,example,'vi-zh'),2,input);
}
for (const input of ['jīntiān wǒ qù xuéxiào','jin1 tian1 wo3 qu4 xue2 xiao4','今天我不去学校','明天我去学校','今天学校去我','']) {
  assert.equal(sentence.gradeSentenceAnswer(input,example,'vi-zh'),0,input);
}
assert.equal(sentence.gradeSentenceAnswer('今天我去学校', {zh:'我今天去学校。'}, 'vi-zh'),2);
assert.equal(sentence.gradeSentenceAnswer('我明天不去学校', {zh:'明天我不去学校。'}, 'vi-zh'),2);
assert.equal(sentence.gradeSentenceAnswer('明天我去学校', {zh:'我明天不去学校。'}, 'vi-zh'),0);
assert.equal(sentence.gradeSentenceAnswer('我很喜欢汉语', {zh:'我喜欢汉语',zhAlternatives:['我很喜欢汉语']},'vi-zh'),2);
assert.equal(sentence.gradeSentenceAnswer('你好吗', {zh:'你好吗？'},'vi-zh'),2);
assert.equal(sentence.gradeSentenceAnswer(example.py,example,'han-py'),2);
console.log('PASS: Việt → Trung yêu cầu chữ Hán, hỗ trợ biến thể thời gian và danh sách đáp án, không đảo từ tùy ý');
assert.equal(sentence.gradeSentenceAnswer('我们今天去学校', {zh:'今天我们去学校。'},'vi-zh'),2);
assert.equal(sentence.gradeSentenceAnswer('我今天们去学校', {zh:'今天我们去学校。'},'vi-zh'),0);
assert.equal(sentence.gradeSentenceAnswer('我今天朋友来', {zh:'今天我朋友来。'},'vi-zh'),0);
const plain = value => JSON.parse(JSON.stringify(value));
assert.deepEqual(plain(sentence.extractFromPassage('你好。再见。','Nǐ hǎo. Zàijiàn.','Xin chào. Tạm biệt.')), [
  {zh:'你好。',py:'Nǐ hǎo.',vi:'Xin chào.'}, {zh:'再见。',py:'Zàijiàn.',vi:'Tạm biệt.'}
]);
assert.deepEqual(plain(sentence.extractFromPassage('你好。再见。','Nǐ hǎo.','Xin chào. Tạm biệt.')), []);
assert.deepEqual(plain(sentence.extractFromPassage('你好。再见。','Nǐ hǎo. Zàijiàn.','Hai lời chào.')), [
  {zh:'你好。',py:'Nǐ hǎo.',vi:''}, {zh:'再见。',py:'Zàijiàn.',vi:''}
]);
assert.deepEqual(plain(sentence.extractFromPassage('你好。','', 'Xin chào.')),[]);
assert.deepEqual(plain(sentence.extractFromPassage('','', '', [
  {zh:'我今天去学校。',py:'Wǒ jīntiān qù xuéxiào.',vi:'Hôm nay tôi đến trường.',zhAlternatives:['今天我去学校。']}, {zh:'缺少'}
])), [{zh:'我今天去学校。',py:'Wǒ jīntiān qù xuéxiào.',vi:'Hôm nay tôi đến trường.',zhAlternatives:['今天我去学校。']}]);
assert.deepEqual(plain(sentence.splitLatinSentences('3.5 yuán. Hǎo!')),['3.5 yuán.','Hǎo!']);
console.log('PASS: câu Hán/Pinyin/Việt được căn chỉnh, không lặp câu cuối, hỗ trợ dữ liệu từng câu');
