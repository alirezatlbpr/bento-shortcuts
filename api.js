/* ============================================================
   TapCard API layer — Phase 1 local multi-profile adapter
   ------------------------------------------------------------
   Every UI screen talks ONLY to `window.TapAPI`. In Phase 2 the
   bodies below can be replaced by REST calls to the server
   (same method names, same return shapes, all async) without
   touching the UI.

   Errors are thrown as `Error` objects with a stable `.code`:
     username_taken · not_found · invalid_code · already_friend
     · self · unknown_account
   ============================================================ */
(function () {
  'use strict';

  const DB_KEY = 'tapcard.v3.db';
  const listeners = new Set();

  const SEED = {
    accounts: [
      { id: 'acc_sara', username: 'sara', displayName: 'Sara', code: 'TC-4829', createdAt: 1735400000000 },
      { id: 'acc_amir', username: 'amir', displayName: 'Amir', code: 'TC-7K2M', createdAt: 1735400100000 }
    ]
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = (p) => p + '_' + Math.random().toString(36).slice(2, 10);

  function load() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) {
        const db = JSON.parse(raw);
        if (db && db.v === 1) return db;
      }
    } catch (e) { /* ignore corrupt storage */ }
    const fresh = {
      v: 1,
      accounts: clone(SEED.accounts),
      sessionId: null,
      friendships: [],
      shared: []
    };
    save(fresh);
    return fresh;
  }

  function save(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { /* storage full / private mode */ }
  }

  function notify() {
    listeners.forEach((fn) => { try { fn(); } catch (e) { /* noop */ } });
  }

  function err(code) {
    const e = new Error(code);
    e.code = code;
    return e;
  }

  function findByCode(db, code) {
    const norm = String(code || '').trim().toUpperCase();
    return db.accounts.find((a) => a.code.toUpperCase() === norm);
  }

  function findByUsername(db, username) {
    const norm = String(username || '').trim().replace(/^@/, '').toLowerCase();
    return db.accounts.find((a) => a.username.toLowerCase() === norm);
  }

  function genCode(db) {
    const chars = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    for (let i = 0; i < 50; i++) {
      let c = 'TC-';
      for (let k = 0; k < 4; k++) c += chars[Math.floor(Math.random() * chars.length)];
      if (!findByCode(db, c)) return c;
    }
    return 'TC-' + String(Date.now()).slice(-4);
  }

  function genUsername(db, displayName) {
    let base = String(displayName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!base) base = 'user';
    base = base.slice(0, 12);
    let name = base;
    let i = 1;
    while (findByUsername(db, name)) { name = base + i; i++; }
    return name;
  }

  function isFriend(db, a, b) {
    return db.friendships.some((f) => (f.a === a && f.b === b) || (f.a === b && f.b === a));
  }

  function publicAccount(a) {
    return { id: a.id, username: a.username, displayName: a.displayName, code: a.code, createdAt: a.createdAt };
  }

  const API = {
    /* ---- events ---- */
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    /* ---- auth ---- */
    async getSession() {
      const db = load();
      const me = db.accounts.find((a) => a.id === db.sessionId);
      return me ? publicAccount(me) : null;
    },

    async listAccounts() {
      const db = load();
      return db.accounts.map(publicAccount);
    },

    async signUp({ displayName, username } = {}) {
      const db = load();
      const name = String(displayName || '').trim();
      if (!name) throw err('invalid_name');
      let uname = String(username || '').trim().replace(/^@/, '').toLowerCase();
      if (uname) {
        if (!/^[a-z0-9_]{3,16}$/.test(uname)) throw err('invalid_username');
        if (findByUsername(db, uname)) throw err('username_taken');
      } else {
        uname = genUsername(db, name);
      }
      const acc = {
        id: uid('acc'),
        username: uname,
        displayName: name.slice(0, 32),
        code: genCode(db),
        createdAt: Date.now()
      };
      db.accounts.push(acc);
      db.sessionId = acc.id;
      save(db);
      notify();
      return publicAccount(acc);
    },

    async signIn(accountId) {
      const db = load();
      const acc = db.accounts.find((a) => a.id === accountId);
      if (!acc) throw err('not_found');
      db.sessionId = acc.id;
      save(db);
      notify();
      return publicAccount(acc);
    },

    async signInWith(query) {
      const db = load();
      const q = String(query || '').trim();
      if (!q) throw err('not_found');
      const acc = q.toUpperCase().startsWith('TC-') ? findByCode(db, q) : (findByUsername(db, q) || findByCode(db, q));
      if (!acc) throw err('not_found');
      db.sessionId = acc.id;
      save(db);
      notify();
      return publicAccount(acc);
    },

    async signOut() {
      const db = load();
      db.sessionId = null;
      save(db);
      notify();
      return true;
    },

    /* ---- friends ---- */
    async suggestions() {
      const db = load();
      const me = db.sessionId;
      return db.accounts
        .filter((a) => a.id !== me && !isFriend(db, me, a.id))
        .map(publicAccount);
    },

    async friends() {
      const db = load();
      const me = db.sessionId;
      if (!me) return [];
      return db.friendships
        .filter((f) => f.a === me || f.b === me)
        .map((f) => {
          const otherId = f.a === me ? f.b : f.a;
          const acc = db.accounts.find((a) => a.id === otherId);
          return acc ? Object.assign(publicAccount(acc), { since: f.since }) : null;
        })
        .filter(Boolean);
    },

    async addFriend(code) {
      const db = load();
      const me = db.sessionId;
      if (!me) throw err('not_found');
      const other = findByCode(db, code);
      if (!other) throw err('invalid_code');
      if (other.id === me) throw err('self');
      if (isFriend(db, me, other.id)) throw err('already_friend');
      db.friendships.push({ a: me, b: other.id, since: Date.now() });
      save(db);
      notify();
      return publicAccount(other);
    },

    async removeFriend(id) {
      const db = load();
      const me = db.sessionId;
      db.friendships = db.friendships.filter((f) => !((f.a === me && f.b === id) || (f.a === id && f.b === me)));
      save(db);
      notify();
      return true;
    },

    /* ---- shared tasks & shortcuts ---- */
    async shared() {
      const db = load();
      const me = db.sessionId;
      if (!me) return [];
      return db.shared
        .filter((s) => s.createdBy === me || s.withId === me)
        .sort((a, b) => b.createdAt - a.createdAt)
        .map((s) => {
          const otherId = s.createdBy === me ? s.withId : s.createdBy;
          const other = db.accounts.find((a) => a.id === otherId);
          return Object.assign(clone(s), {
            mine: s.createdBy === me,
            partner: other ? publicAccount(other) : null
          });
        });
    },

    async createSharedTask({ withId, title }) {
      const db = load();
      const me = db.sessionId;
      if (!me) throw err('not_found');
      if (!withId || !isFriend(db, me, withId)) throw err('unknown_account');
      const t = String(title || '').trim();
      if (!t) throw err('invalid_name');
      const item = { id: uid('sh'), kind: 'task', title: t.slice(0, 80), done: false, createdBy: me, withId, createdAt: Date.now() };
      db.shared.push(item);
      save(db);
      notify();
      return clone(item);
    },

    async shareShortcut({ withId, shortcut }) {
      const db = load();
      const me = db.sessionId;
      if (!me) throw err('not_found');
      if (!withId || !isFriend(db, me, withId)) throw err('unknown_account');
      if (!shortcut) throw err('invalid_name');
      const item = {
        id: uid('sh'),
        kind: 'shortcut',
        title: shortcut.name,
        shortcut: clone({ name: shortcut.name, icon: shortcut.icon, tint: shortcut.tint, actions: shortcut.actions }),
        done: false,
        createdBy: me,
        withId,
        createdAt: Date.now()
      };
      db.shared.push(item);
      save(db);
      notify();
      return clone(item);
    },

    async toggleShared(id) {
      const db = load();
      const me = db.sessionId;
      const item = db.shared.find((s) => s.id === id && (s.createdBy === me || s.withId === me));
      if (!item) throw err('not_found');
      item.done = !item.done;
      save(db);
      notify();
      return clone(item);
    },

    async deleteShared(id) {
      const db = load();
      const me = db.sessionId;
      db.shared = db.shared.filter((s) => !(s.id === id && (s.createdBy === me || s.withId === me)));
      save(db);
      notify();
      return true;
    }
  };

  window.TapAPI = API;
})();
