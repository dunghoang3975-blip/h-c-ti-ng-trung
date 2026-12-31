const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const ctx=vm.createContext({window:{},document:{getElementById(){return {}}},console});
const files=['hsk1.js','hsk2.js','hsk3.js','hsk4.js','hsk4-luyentap-bo-sung-bai19.js','hsk4-luyentap-bo-sung-bai20.js'];
for(const f of files)vm.runInContext(read(f),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
const all=[], identities=[];
// GĐ14: khóa cũ phải khớp baseline trước kiểm định, không tính lại từ nội dung mới.
const baseline=[
 'cf4c7f4179a1b511d35f33d0a63bbbdf86d5b9c942a829dcce2d31bcd5b5a14f',
 '2dcccaf588f93eb078cfc341494c36d5e6b64b25600893fe26c53441b66c98ca',
 '4f5fc7304055c04cdf0d851f4e24a41dd84fddbb13ae4590c2db69835274f981',
 '25796fc5c2bf597bbb73201efc9b712a3bb7c9a43f48ddd6dbae5c5d61f7b527'
];
const digest=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
for(let level=1;level<=4;level++){
 const rows=run('HSK'+level);
 for(const w of rows){
   assert.match(w.progressId,/^w[1-4]-\d{4,}$/);
   assert.equal(w.progressId[1],String(level));
   assert.ok(w.legacyProgressKey.startsWith(level+':'));
   identities.push([w.progressId,w.legacyProgressKey]);
   all.push(w.progressId);
 }
 if(process.argv.includes('--verify-baseline'))assert.equal(digest(rows.map(({progressId,legacyProgressKey,...rest})=>rest)),baseline[level-1]);
}
assert.equal(new Set(all).size,all.length);
if(process.argv.includes('--verify-baseline')){
 assert.equal(all.length,2588);
 assert.equal(digest(identities),'e25aeb4c0c3e6ce143aaee9d7f89f695e5a419559522ca2fa7a66ebee972e5b6');
 assert.equal(digest(ctx.window.HSK4_PRACTICE_SUPPLEMENTS),'c68cf50a8b301595dd49a452d2e402dfa8ac6302a1467d80ae395403cba9e982');
}
run(read('app.js').replace(/^import .*$/m,'').split('\ninitFontScale();')[0]);
// Every previously-known word still resolves from exactly its original key.
assert(run('state.known=Object.fromEntries(ALL_WORDS.map(w=>[w.legacyProgressKey,true])); ALL_WORDS.every(isKnown)'));
assert(run(`(()=>{const w=WORDS_BY_LEVEL[4][0]; const edited={...w,m:'đã sửa nghĩa',p:'đã sửa pinyin',h:'字',bai:20}; return wordKey(w)===wordKey(edited) && isKnown(edited) && legacyWordKey(w)===legacyWordKey(edited)})()`));
assert(run(`(()=>{const w=WORDS_BY_LEVEL[4][0];const patch=wordProgressPatch(w,false);Object.assign(state.known,patch);return !isKnown(w)&&patch[w.legacyProgressKey]===false&&patch[wordKey(w)]===false})()`));
assert(run(`(()=>{const pair=WORDS_BY_LEVEL[2].filter(w=>w.legacyProgressKey==='2:老|lǎo'); if(pair.length!==2)return false;
 const [a,b]=pair;
 if(!isKnown(a)||!isKnown(b))return false;
 const patch=wordProgressPatch(a,false);Object.assign(state.known,patch);
 return !isKnown(a)&&isKnown(b)&&!Object.prototype.hasOwnProperty.call(patch,a.legacyProgressKey);
})()`));
console.log('PASS: '+all.length+' ID cố định duy nhất, tương thích tất cả khóa tiến độ cũ, xử lý khóa HSK2 trùng; không mất thuộc khi sửa nội dung.'+(process.argv.includes('--verify-baseline')?' Dữ liệu HSK và bài tập B19–20 khớp checksum nội dung đã duyệt sau GĐ14, các khóa khớp baseline trước GĐ14.':''));
// All visible vocabulary counts come from loaded rows, not hard-coded figures.
const opts=()=>[1,2,3,4].map(value=>({value:String(value),textContent:''}));
const els={'auth-vocab-count':{},'vocab-total-heading':{},level:{options:opts()},'vocab-level':{options:[{value:'all'},...opts()]}};
const btns=opts().map(o=>({dataset:{level:o.value},textContent:''}));
ctx.document.getElementById=id=>els[id];
ctx.document.querySelectorAll=selector=>{assert.equal(selector,'.ent-level-btn');return btns};
run('renderVocabularyCounts()');
const expected=run('ALL_WORDS.length').toLocaleString('vi-VN');
assert.equal(els['auth-vocab-count'].textContent,'HSK 3.0 · '+expected+' từ');
assert.equal(els['vocab-total-heading'].textContent,'Tra cứu toàn bộ '+expected+' từ');
assert(els['vocab-level'].options[0].textContent.includes(expected));
for(let i=1;i<=4;i++){
 const count=run('WORDS_BY_LEVEL['+i+'].length').toLocaleString('vi-VN');
 assert(els.level.options[i-1].textContent.includes(count));
 assert(els['vocab-level'].options[i].textContent.includes(count));
 assert(btns[i-1].textContent.includes(count));
}
console.log('PASS: thống kê từ vựng lấy trực tiếp từ dữ liệu được nạp.');
