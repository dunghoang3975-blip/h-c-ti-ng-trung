const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'app.js'),'utf8').replace(/^import .*$/m,'').split('\ninitFontScale();')[0];
const clone = o => JSON.parse(JSON.stringify(o));
// Fake Firestore implements per-leaf merge masks and listeners; no connection to real user data.
function fakeStore() {
  const docs = new Map(), listeners = new Map(), writes = [], pending = [];
  let fail = false;
  const snapshot = (uid, fromCache = false) => ({exists:()=>docs.has(uid),data:()=>clone(docs.get(uid)),metadata:{fromCache,hasPendingWrites:false}});
  const emit = (uid,fromCache=false) => (listeners.get(uid)||[]).forEach(cb=>cb(snapshot(uid,fromCache)));
  const api = {
    doc:(_db,collection,uid)=>{assert.equal(collection,'users');return uid},
    FieldPath:class{constructor(...parts){this.parts=parts}},
    serverTimestamp:()=>123,
    onSnapshot(uid,options,cb,error) {
      const list = listeners.get(uid)||[]; list.push(cb);listeners.set(uid,list);
      return ()=>listeners.set(uid,(listeners.get(uid)||[]).filter(x=>x!==cb));
    },
    setDoc(uid,data,options) {
      const paths = options.mergeFields.map(f=>typeof f==='string'?[f]:[...f.parts]);
      assert(paths.every(p=>p.length===2&&p[0]==='known'||p.length===1&&p[0]==='updatedAt'));
      assert.equal(paths.length,Object.keys(data.known).length+1);
      writes.push({uid,data:clone(data),paths});
      return new Promise((resolve,reject)=>pending.push(()=>{
        if(fail){fail=false;reject({code:'permission-denied'});return;}
        const doc=docs.get(uid)||{};
        doc.known={...doc.known,...clone(data.known)};doc.updatedAt=data.updatedAt;
        docs.set(uid,doc);emit(uid);resolve();
      }));
    }
  };
  return {docs,listeners,emit,writes,pending,api,rejectNext(){fail=true}};
}
const store=fakeStore();
function device(uid){
  const ctx=vm.createContext({window:{alert(){},confirm(){return true}},document:{getElementById(){return {}}},console});
  vm.runInContext(source,ctx);
  ctx.fakeApi=store.api;ctx.uid=uid;
  vm.runInContext('fsApi=fakeApi; db={}; refreshProgressViews=()=>{}; setSyncNote=message=>{globalThis.note=message}; state.user={uid}; loadProgressFromFirestore(uid)',ctx);
  return {ctx,run:s=>vm.runInContext(s,ctx),known:()=>clone(vm.runInContext('state.known',ctx))};
}
(async()=>{
  store.docs.set('dung',{known:{old:true,'4:字|zì|chữ. viết':true,rare:true},unrelated:'keep'});
  const a=device('dung'), b=device('dung');
  // Cache isn't proof of initial load. Block any mutation until server snapshot.
  store.emit('dung',true);
  assert.equal(await a.run('saveProgressToFirestore({wrong:true})'),false);
  assert.equal(store.writes.length,0);
  store.emit('dung');
  assert.equal(a.known().old,true);
  const wa=a.run('saveProgressToFirestore({A:true})');
  const wb=b.run('saveProgressToFirestore({B:true})');
  assert.equal(a.known().A,true);
  // Commit in different order, preserve existing keys and unrelated fields.
  store.pending.splice(1,1)[0](); await wb;
  store.pending.shift()(); await wa;
  assert.deepEqual(store.docs.get('dung').known,{old:true,'4:字|zì|chữ. viết':true,rare:true,A:true,B:true});
  assert.equal(store.docs.get('dung').unrelated,'keep');
  assert.deepEqual(a.known(),b.known());
  const off=a.run("saveProgressToFirestore({'4:字|zì|chữ. viết':false})");
  store.pending.shift()(); await off;
  assert.equal(b.known()['4:字|zì|chữ. viết'],false);
  assert.equal(b.known().rare,true);
  assert.equal(await a.run('saveProgressToFirestore({})'),true);
  const fail=a.run('saveProgressToFirestore({old:false})');
  store.rejectNext();store.pending.shift()(); assert.equal(await fail,false);
  assert.equal(store.docs.get('dung').known.old,true);
  assert.equal(a.known().old,true);
  // Re-login to another account: late responses may not mutate new session.
  const late=a.run('saveProgressToFirestore({late:true})');
  const stale=store.listeners.get('dung')[0];
  a.run("state.user={uid:'other'}; loadProgressFromFirestore('other')");
  store.docs.set('other',{known:{other:true}});store.emit('other');
  stale({exists:()=>true,data:()=>({known:{old:true}}),metadata:{fromCache:false,hasPendingWrites:false}});
  store.pending.shift()(); await late;
  assert.deepEqual(a.known(),{other:true});
  assert.equal(store.docs.get('dung').known.late,true);
  assert.deepEqual(store.docs.get('other').known,{other:true});
  console.log('PASS: giữ khóa cũ; cập nhật từng từ từ 2 thiết bị; bỏ thuộc đúng từ; không ghi map rỗng; lỗi ghi; tách tài khoản');
})().catch(err=>{console.error(err);process.exitCode=1});
