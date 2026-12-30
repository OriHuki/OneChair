// Connects the page to rules.js and storage.js. Uses the globals they define.
// The first hour is picked at the start, so a booking always has an hour.
var selectedHour = HOURS[0];

// Gives today's date on the owner's computer as YYYY-MM-DD (local time, not UTC).
function getTodayText() {
  var now = new Date();
  var month = String(now.getMonth() + 1).padStart(2, '0');
  var day = String(now.getDate()).padStart(2, '0');
  return now.getFullYear() + '-' + month + '-' + day;
}

// Gives the date chosen on the page. Falls back to today if the field is empty.
function getChosenDate() {
  var field = document.getElementById('date');
  if (field.value === '') {
    field.value = getTodayText();
  }
  return field.value;
}

// Shows a message. An empty text clears it.
function showMessage(text) {
  document.getElementById('message').textContent = text;
}

// Makes the radio button that picks one hour.
function makeRadio(hour) {
  var radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'hour';
  radio.value = hour;
  radio.checked = hour === selectedHour;
  radio.addEventListener('change', function () {
    selectedHour = hour;
  });
  return radio;
}

// Makes the label with the hour and the name (or "Free").
function makeSlotLabel(slot) {
  var label = document.createElement('label');
  var hour = document.createElement('span');
  hour.className = 'hour';
  hour.textContent = slot.hour;
  var name = document.createElement('span');
  name.className = 'slotName';
  name.textContent = slot.name === null ? 'Free' : slot.name;
  label.appendChild(makeRadio(slot.hour));
  label.appendChild(hour);
  label.appendChild(name);
  return label;
}

// Makes the Cancel button of a taken hour.
function makeCancelButton(hour) {
  var button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Cancel';
  button.addEventListener('click', function () {
    handleCancel(hour);
  });
  return button;
}

// Makes one list item for a slot.
function makeSlotItem(slot) {
  var item = document.createElement('li');
  item.appendChild(makeSlotLabel(slot));
  if (slot.name !== null) {
    item.appendChild(makeCancelButton(slot.hour));
  }
  return item;
}

// Draws the 8 slots of the chosen date.
function drawDay(appointments) {
  var list = document.getElementById('slots');
  list.textContent = '';
  listSlots(appointments, getChosenDate()).forEach(function (slot) {
    list.appendChild(makeSlotItem(slot));
  });
}

// Gives the browser's storage, or null if the browser blocks it.
// load(null) counts as unreadable and save(null) as not saved, so the owner sees a message.
function getStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    return null;
  }
}

// Loads again, shows the message if the data is unreadable, and gives the appointments.
function loadFresh() {
  var result = load(getStorage());
  if (result.unreadable) {
    showMessage('Saved data could not be read');
  }
  return result.appointments;
}

// Saves the new appointments. Draws them only if saved, else draws the last saved day.
function saveAndDraw(saved, updated) {
  if (save(getStorage(), updated)) {
    drawDay(updated);
    return true;
  }
  drawDay(saved);
  showMessage('Could not save');
  return false;
}

// Books the chosen hour for the name in the field.
function handleBook(event) {
  event.preventDefault();
  showMessage('');
  var saved = loadFresh();
  var nameField = document.getElementById('name');
  var result = book(saved, getChosenDate(), selectedHour, nameField.value);
  if (result.error) {
    drawDay(saved);
    showMessage(result.error);
    return;
  }
  if (saveAndDraw(saved, result.appointments)) {
    nameField.value = '';
    showMessage('');
  }
}

// Cancels an appointment after the owner confirms.
function handleCancel(hour) {
  showMessage('');
  if (!window.confirm('Cancel the appointment at ' + hour + '?')) {
    return;
  }
  var saved = loadFresh();
  saveAndDraw(saved, cancel(saved, getChosenDate(), hour));
}

// Shows the slots again when the owner picks another date.
function handleDateChange() {
  showMessage('');
  drawDay(loadFresh());
}

// Starts the page on today's date.
function startPage() {
  document.getElementById('date').value = getTodayText();
  document.getElementById('date').addEventListener('change', handleDateChange);
  document.getElementById('bookForm').addEventListener('submit', handleBook);
  drawDay(loadFresh());
}

startPage();
