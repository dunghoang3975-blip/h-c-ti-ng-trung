// Chỉ được chạy bằng emulator cục bộ và project demo. Không truy cập Firebase thật.
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, collection, setDoc, deleteDoc, FieldPath, serverTimestamp } from 'firebase/firestore';
import assert from 'node:assert/strict';

const host = process.env.FIRESTORE_EMULATOR_HOST || '';
if (!/^127\.0\.0\.1:\d+$/.test(host)) {
  throw new Error('Chỉ chạy khi FIRESTORE_EMULATOR_HOST trỏ đến emulator 127.0.0.1.');
}
const projectId = 'demo-hsk-rules-test';
const env = await initializeTestEnvironment({
  projectId,
  firestore: { host: '127.0.0.1', port: Number(host.split(':')[1]), rules: readFileSync(new URL('./firestore.rules',import.meta.url),'utf8') }
});
try {
  await env.clearFirestore();
  const oldKey = '4:字|zì|chữ. viết';
  await env.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'users', 'alice'), {known:{[oldKey]:true, untouched:true}, updatedAt:serverTimestamp(), profile:'keep'});
    await setDoc(doc(context.firestore(), 'users', 'bob'), {known:{bobOnly:true}, updatedAt:serverTimestamp()});
  });
  const alice = env.authenticatedContext('alice').firestore();
  const bob = env.authenticatedContext('bob').firestore();
  const guest = env.unauthenticatedContext().firestore();
  const a = doc(alice,'users','alice');
  const write = (db,uid,key,value) => setDoc(doc(db,'users',uid),{known:{[key]:value},updatedAt:serverTimestamp()},{mergeFields:[new FieldPath('known',key),'updatedAt']});
  await assertSucceeds(getDoc(a));
  await assertFails(getDoc(doc(bob,'users','alice')));
  await assertFails(getDoc(doc(guest,'users','alice')));
  await assertFails(getDocs(collection(alice,'users')));
  await assertFails(write(bob,'alice','evil',true));
  await assertFails(write(guest,'alice','evil',true));
  await assertSucceeds(write(alice,'alice','id:w4-0001',true));
  await assertSucceeds(write(alice,'alice',oldKey,false));
  const snap=await getDoc(a);
  assert.deepEqual(snap.data().known,{[oldKey]:false,untouched:true,'id:w4-0001':true});
  assert.equal(snap.data().profile,'keep');
  await assertFails(setDoc(a,{profile:'tampered'},{merge:true}));
  await assertFails(setDoc(a,{known:'bad',updatedAt:serverTimestamp()},{merge:true}));
  await assertFails(deleteDoc(a));
  const newcomer=env.authenticatedContext('newbie').firestore();
  await assertSucceeds(write(newcomer,'newbie','id:w1-0001',true));
  await assertFails(write(newcomer,'someone-else','id:w1-0001',true));
  console.log('PASS: đọc/ghi chính chủ, tạo tiến độ mới, giữ trường cũ, từ chối truy cập chéo/khách/list/delete.');
} finally {
  await env.cleanup();
}
