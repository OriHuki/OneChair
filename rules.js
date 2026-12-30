// The 8 hours of a day, from 09:00 to 16:00.
var HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

// Makes a new copy of all appointments, so the original is never changed.
function copyAppointments(appointments) {
  var copy = {};
  for (var date in appointments) {
    copy[date] = Object.assign({}, appointments[date]);
  }
  return copy;
}

// Gives the 8 slots of a date. Each slot has an hour and a name (null if free).
function listSlots(appointments, date) {
  var day = appointments[date] || {};
  return HOURS.map(function (hour) {
    var name = day[hour] === undefined ? null : day[hour];
    return { hour: hour, name: name };
  });
}

// Saves a name in a free slot. Gives the new appointments, or an error message.
function book(appointments, date, hour, name) {
  var cleanName = String(name).trim();
  if (cleanName === '') {
    return { error: 'Enter a name' };
  }
  var day = appointments[date] || {};
  if (day[hour] !== undefined) {
    return { error: 'This hour is taken' };
  }
  var updated = copyAppointments(appointments);
  updated[date] = Object.assign({}, day);
  updated[date][hour] = cleanName;
  return { appointments: updated };
}

// Removes the appointment of a slot. Removes the date too if it becomes empty.
function cancel(appointments, date, hour) {
  var updated = copyAppointments(appointments);
  if (updated[date]) {
    delete updated[date][hour];
    if (Object.keys(updated[date]).length === 0) {
      delete updated[date];
    }
  }
  return updated;
}

if (typeof module !== 'undefined') {
  module.exports = { listSlots: listSlots, book: book, cancel: cancel };
}
