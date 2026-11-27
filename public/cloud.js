// Shared Google sign-in + Firestore sync for Small Tools.
// A tool keeps its whole state as JSON in localStorage[key] and writes Date.now() to
// localStorage[key + ':at'] whenever that JSON changes. Each tool gets its own document:
// users/{uid}/tools/{tool}. Firestore rules allow only the owner's account.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyAuP_0sqmRc0h0vqJ0CovhHlcVY1N1WgjM',
  authDomain: 'small-tools-plus-sync.firebaseapp.com',
  projectId: 'small-tools-plus-sync',
  appId: '1:555050104549:web:eaebb583aba511583b460c',
});
const auth = getAuth(app);
const db = getFirestore(app);
const ls = {
  get: k => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v) } catch {} },
};

// onApply(data): replace the tool's state with data from the account
// onStatus(state, user): state is off | syncing | on | error | denied
// onConflict(local, remote) -> Promise<'local' | 'cloud' | null>; null signs out
export function sync({ tool, key, onApply, onStatus, onConflict }) {
  const AT = key + ':at', SYNCED = key + ':synced', num = k => +ls.get(k) || 0;
  let ref = null, unsub = null, timer = null, user = null, denied = false;
  const status = s => onStatus(s, user);

  function fail(e) {
    console.warn('sync', e);
    if (e?.code === 'permission-denied') { denied = true; signOut(auth) } else status('error');
  }
  function take(d) {
    ls.set(key, d.data); ls.set(AT, String(d.at)); ls.set(SYNCED, String(d.at));
    onApply(JSON.parse(d.data));
  }
  async function push() {
    const data = ls.get(key); if (!ref || data == null) return;
    const at = num(AT) || Date.now();
    status('syncing');
    try { await setDoc(ref, { data, at }); ls.set(SYNCED, String(at)); status('on') } catch (e) { fail(e) }
  }

  onAuthStateChanged(auth, async u => {
    unsub?.(); unsub = null; ref = null; user = u;
    if (!u) return status(denied ? 'denied' : 'off');
    denied = false; status('syncing');
    ref = doc(db, 'users', u.uid, 'tools', tool);
    try {
      const snap = await getDoc(ref), cloud = snap.exists() ? snap.data() : null;
      const synced = num(SYNCED), localChanged = num(AT) > synced, cloudChanged = !!cloud && cloud.at > synced;
      if (cloudChanged && localChanged && cloud.data !== ls.get(key)) {
        const pick = await onConflict(JSON.parse(ls.get(key)), JSON.parse(cloud.data));
        if (pick === 'cloud') take(cloud);
        else if (pick === 'local') await push();
        else return signOut(auth);
      } else if (cloudChanged) take(cloud);
      else if (localChanged || !cloud) await push();
      // ponytail: last write wins while both devices are online; fine for one person
      unsub = onSnapshot(ref, s => {
        if (s.metadata.hasPendingWrites || !s.exists()) return;
        const d = s.data();
        if (d.at > num(AT) && d.data !== ls.get(key)) take(d);
      }, fail);
      status('on');
    } catch (e) { fail(e) }
  });

  return {
    changed() { if (!ref) return; clearTimeout(timer); timer = setTimeout(() => num(AT) > num(SYNCED) && push(), 800) },
    signIn() {
      denied = false;
      return signInWithPopup(auth, new GoogleAuthProvider()).catch(e => {
        if (!['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(e.code)) fail(e);
      });
    },
    signOut: () => signOut(auth),
  };
}
