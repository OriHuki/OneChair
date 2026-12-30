const test = require('node:test');
const assert = require('node:assert');
const rules = require('../rules.js');
const storage = require('../storage.js');

// A fake storage that keeps text in memory, like localStorage.
function makeFakeStorage() {
  const data = {};
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => { data[key] = String(value); },
  };
}

test('4.1 2.1 books, saves, loads again and sees the same name', () => {
  const fake = makeFakeStorage();
  const booked = rules.book(storage.load(fake).appointments, '2026-12-30', '10:00', ' Dana ');
  assert.strictEqual(storage.save(fake, booked.appointments), true);
  const slots = rules.listSlots(storage.load(fake).appointments, '2026-12-30');
  assert.strictEqual(slots.find((s) => s.hour === '10:00').name, 'Dana');
});

test('3.2 4.1 books, cancels, saves and loads again and sees the slot free', () => {
  const fake = makeFakeStorage();
  const booked = rules.book({}, '2026-12-30', '10:00', 'Dana');
  storage.save(fake, booked.appointments);
  const cancelled = rules.cancel(storage.load(fake).appointments, '2026-12-30', '10:00');
  assert.strictEqual(storage.save(fake, cancelled), true);
  const slots = rules.listSlots(storage.load(fake).appointments, '2026-12-30');
  assert.strictEqual(slots.find((s) => s.hour === '10:00').name, null);
});

test('2.3 4.4 a taken slot is rejected and a failing storage keeps the last saved data', () => {
  const fake = makeFakeStorage();
  storage.save(fake, rules.book({}, '2026-12-30', '10:00', 'Dana').appointments);
  const again = rules.book(storage.load(fake).appointments, '2026-12-30', '10:00', 'Omer');
  assert.strictEqual(again.error, 'This hour is taken');
  fake.setItem = () => { throw new Error('full'); };
  assert.strictEqual(storage.save(fake, {}), false);
  assert.strictEqual(storage.load(fake).appointments['2026-12-30']['10:00'], 'Dana');
});

// 4.3: unreadable data gives an empty day, and the next booking replaces it.
test('4.3 unreadable data shows an empty day and the next booking replaces it', () => {
  const fake = makeFakeStorage();
  fake.setItem('onechair', '{bad json');
  const result = storage.load(fake);
  assert.strictEqual(result.unreadable, true);
  assert.strictEqual(rules.listSlots(result.appointments, '2026-12-30').every((s) => s.name === null), true);
  storage.save(fake, rules.book(result.appointments, '2026-12-30', '09:00', 'Dana').appointments);
  const again = storage.load(fake);
  assert.strictEqual(again.unreadable, false);
  assert.strictEqual(again.appointments['2026-12-30']['09:00'], 'Dana');
});
