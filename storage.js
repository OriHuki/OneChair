// The key under which all appointments are saved.
var STORAGE_KEY = 'onechair';

// Tells if a value is a plain object (not null, not an array).
function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Reads the saved text and turns it into appointments. Throws if it is not an object.
function parseAppointments(text) {
  var data = JSON.parse(text);
  if (!isPlainObject(data)) {
    throw new Error('Saved data is not an object');
  }
  return data;
}

// Reads the appointments. Gives { appointments, unreadable }.
function load(storage) {
  try {
    var text = storage.getItem(STORAGE_KEY);
    if (text === null || text === undefined) {
      return { appointments: {}, unreadable: false };
    }
    return { appointments: parseAppointments(text), unreadable: false };
  } catch (error) {
    return { appointments: {}, unreadable: true };
  }
}

// Saves the appointments. Gives true if saved, false if the storage threw an error.
function save(storage, appointments) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    return true;
  } catch (error) {
    return false;
  }
}

if (typeof module !== 'undefined') {
  module.exports = { load: load, save: save };
}
