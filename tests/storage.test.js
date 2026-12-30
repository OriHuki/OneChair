const test = require('node:test');
const assert = require('node:assert');
const { load, save } = require('../storage.js');

// A fake storage that keeps text in memory.
function makeFakeStorage(initial) {
  const items = Object.assign({}, initial);
  return {
    getItem: (key) => (key in items ? items[key] : null),
    setItem: (key, value) => { items[key] = String(value); },
  };
}

// A fake storage that throws on every call.
function makeThrowingStorage() {
  const fail = () => { throw new Error('storage is broken'); };
  return { getItem: fail, setItem: fail };
}

test('4.3 load gives an empty day and unreadable false when the key is missing', () => {
  assert.deepStrictEqual(load(makeFakeStorage()), { appointments: {}, unreadable: false });
});

test('4.3 load gives an empty day and unreadable true for bad JSON', () => {
  const storage = makeFakeStorage({ onechair: '{not json' });
  assert.deepStrictEqual(load(storage), { appointments: {}, unreadable: true });
});

test('4.3 load gives unreadable true for a value that is not an object', () => {
  for (const text of ['5', '"hello"', 'null', '[1,2]', 'true']) {
    const storage = makeFakeStorage({ onechair: text });
    assert.deepStrictEqual(load(storage), { appointments: {}, unreadable: true }, text);
  }
});

test('4.3 load gives an empty day and unreadable true when the storage throws', () => {
  assert.deepStrictEqual(load(makeThrowingStorage()), { appointments: {}, unreadable: true });
  // app.js passes null when the browser blocks storage.
  assert.deepStrictEqual(load(null), { appointments: {}, unreadable: true });
});

test('4.1 saves and loads again', () => {
  const storage = makeFakeStorage();
  const appointments = { '2026-12-30': { '10:00': 'Dana' } };
  assert.strictEqual(save(storage, appointments), true);
  assert.deepStrictEqual(load(storage), { appointments, unreadable: false });
});

test('4.4 save returns false and keeps the last saved data when the storage throws', () => {
  const items = {};
  const storage = {
    getItem: (key) => (key in items ? items[key] : null),
    setItem: (key, value) => { items[key] = String(value); },
  };
  const first = { '2026-12-30': { '10:00': 'Dana' } };
  assert.strictEqual(save(storage, first), true);

  storage.setItem = () => { throw new Error('quota exceeded'); };
  const second = { '2026-12-30': { '10:00': 'Dana', '11:00': 'Avi' } };
  assert.strictEqual(save(storage, second), false);
  assert.deepStrictEqual(load(storage), { appointments: first, unreadable: false });
});

test('4.4 save returns false when the storage always throws', () => {
  assert.strictEqual(save(makeThrowingStorage(), {}), false);
  assert.strictEqual(save(null, {}), false);
});
