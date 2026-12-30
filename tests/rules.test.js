const test = require('node:test');
const assert = require('node:assert');
const { listSlots, book, cancel } = require('../rules.js');

const allHours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

test('1.1 listSlots gives 8 slots from 09:00 to 16:00, all free on an empty day', () => {
  const slots = listSlots({}, '2026-12-30');
  assert.strictEqual(slots.length, 8);
  assert.deepStrictEqual(slots.map((slot) => slot.hour), allHours);
  assert.ok(slots.every((slot) => slot.name === null));
});

test('1.2 listSlots shows only the appointments of the asked date', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  const other = listSlots(data, '2026-12-31');
  assert.strictEqual(other.length, 8);
  assert.ok(other.every((slot) => slot.name === null));
  const same = listSlots(data, '2026-12-30');
  assert.strictEqual(same[1].name, 'Dana');
});

test('1.3 listSlots gives the name for a taken slot and null for a free slot', () => {
  const slots = listSlots({ '2026-12-30': { '10:00': 'Dana' } }, '2026-12-30');
  assert.deepStrictEqual(slots[1], { hour: '10:00', name: 'Dana' });
  assert.deepStrictEqual(slots[0], { hour: '09:00', name: null });
});

test('1.3 listSlots does not change the object it receives', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  listSlots(data, '2026-12-30');
  listSlots(data, '2027-01-01');
  assert.deepStrictEqual(data, { '2026-12-30': { '10:00': 'Dana' } });
});

test('2.1 book saves a trimmed name in a free slot', () => {
  const result = book({}, '2026-12-30', '10:00', '  Dana  ');
  assert.deepStrictEqual(result, { appointments: { '2026-12-30': { '10:00': 'Dana' } } });
});

test('2.1 book keeps other appointments and does not change the object it receives', () => {
  const data = { '2026-12-30': { '09:00': 'Avi' } };
  const result = book(data, '2026-12-30', '10:00', 'Dana');
  assert.deepStrictEqual(result.appointments, { '2026-12-30': { '09:00': 'Avi', '10:00': 'Dana' } });
  assert.deepStrictEqual(data, { '2026-12-30': { '09:00': 'Avi' } });
  assert.notStrictEqual(result.appointments, data);
});

test('2.2 book rejects an empty name with "Enter a name"', () => {
  const data = {};
  assert.deepStrictEqual(book(data, '2026-12-30', '10:00', ''), { error: 'Enter a name' });
  assert.deepStrictEqual(data, {});
});

test('2.2 book rejects a name of spaces with "Enter a name"', () => {
  const data = {};
  assert.deepStrictEqual(book(data, '2026-12-30', '10:00', '   '), { error: 'Enter a name' });
  assert.deepStrictEqual(data, {});
});

test('2.3 book rejects a taken slot with "This hour is taken"', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  const result = book(data, '2026-12-30', '10:00', 'Avi');
  assert.deepStrictEqual(result, { error: 'This hour is taken' });
});

test('2.3 keeps the existing appointment', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  book(data, '2026-12-30', '10:00', 'Avi');
  assert.deepStrictEqual(data, { '2026-12-30': { '10:00': 'Dana' } });
});

test('2.3 the same hour on another date is free', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  const result = book(data, '2026-12-31', '10:00', 'Avi');
  assert.strictEqual(result.error, undefined);
  assert.strictEqual(result.appointments['2026-12-31']['10:00'], 'Avi');
});

test('3.2 cancel frees the slot and keeps the other appointments', () => {
  const data = { '2026-12-30': { '09:00': 'Avi', '10:00': 'Dana' } };
  const result = cancel(data, '2026-12-30', '10:00');
  assert.deepStrictEqual(result, { '2026-12-30': { '09:00': 'Avi' } });
  assert.strictEqual(listSlots(result, '2026-12-30')[1].name, null);
});

test('3.2 cancel removes the date when it becomes empty', () => {
  const result = cancel({ '2026-12-30': { '10:00': 'Dana' } }, '2026-12-30', '10:00');
  assert.deepStrictEqual(result, {});
});

test('3.2 cancel does not change the object it receives', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  const result = cancel(data, '2026-12-30', '10:00');
  assert.deepStrictEqual(data, { '2026-12-30': { '10:00': 'Dana' } });
  assert.notStrictEqual(result, data);
});

test('3.2 cancel of a free slot changes nothing', () => {
  const data = { '2026-12-30': { '10:00': 'Dana' } };
  assert.deepStrictEqual(cancel(data, '2026-12-30', '11:00'), data);
  assert.deepStrictEqual(cancel(data, '2027-01-01', '11:00'), data);
});
