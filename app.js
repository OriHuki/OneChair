// Connects the page to rules.js and storage.js. Uses the globals they define.
// The first hour is picked at the start, so a booking always has an hour.
// מחבר את הדף לקבצים האחרים; בהתחלה נבחרת השעה הראשונה.
var selectedHour = HOURS[0];

// Gives today's date on the owner's computer as YYYY-MM-DD (local time, not UTC).
// מחזיר את תאריך היום במחשב, בפורמט שנה-חודש-יום, בשעון מקומי.
function getTodayText() {
  var now = new Date();
  var month = String(now.getMonth() + 1).padStart(2, '0');
  var day = String(now.getDate()).padStart(2, '0');
  return now.getFullYear() + '-' + month + '-' + day;
}

// Gives the date chosen on the page. Falls back to today if the field is empty.
// מחזיר את התאריך שנבחר בדף; אם השדה ריק, ממלא את היום.
function getChosenDate() {
  var field = document.getElementById('date');
  if (field.value === '') {
    field.value = getTodayText();
  }
  return field.value;
}

// Shows a message. An empty text clears it.
// מציג הודעה בדף. טקסט ריק מנקה את ההודעה.
function showMessage(text) {
  document.getElementById('message').textContent = text;
}

// Makes the radio button that picks one hour.
// יוצר כפתור רדיו לבחירת שעה אחת.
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
// יוצר תווית עם השעה והשם, או "Free" אם פנוי.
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
// יוצר כפתור ביטול לשעה תפוסה.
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
// יוצר שורה ברשימה למשבצת, עם כפתור ביטול אם היא תפוסה.
function makeSlotItem(slot) {
  var item = document.createElement('li');
  item.appendChild(makeSlotLabel(slot));
  if (slot.name !== null) {
    item.appendChild(makeCancelButton(slot.hour));
  }
  return item;
}

// Draws the 8 slots of the chosen date.
// מצייר את שמונה המשבצות של התאריך הנבחר.
function drawDay(appointments) {
  var list = document.getElementById('slots');
  list.textContent = '';
  listSlots(appointments, getChosenDate()).forEach(function (slot) {
    list.appendChild(makeSlotItem(slot));
  });
}

// Gives the browser's storage, or null if the browser blocks it.
// load(null) counts as unreadable and save(null) as not saved, so the owner sees a message.
// מחזיר את אחסון הדפדפן, או null אם הדפדפן חוסם אותו.
function getStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    return null;
  }
}

// Loads again, shows the message if the data is unreadable, and gives the appointments.
// טוען שוב את התורים, ומציג הודעה אם אי אפשר לקרוא אותם.
function loadFresh() {
  var result = load(getStorage());
  if (result.unreadable) {
    showMessage('Saved data could not be read');
  }
  return result.appointments;
}

// Saves the new appointments. Draws them only if saved, else draws the last saved day.
// שומר תורים חדשים ומצייר אותם; אם השמירה נכשלה, מצייר את השמור.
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
// מזמין את השעה שנבחרה עבור השם שבשדה.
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
// מבטל תור אחרי שהבעלים מאשר.
function handleCancel(hour) {
  showMessage('');
  if (!window.confirm('Cancel the appointment at ' + hour + '?')) {
    return;
  }
  var saved = loadFresh();
  saveAndDraw(saved, cancel(saved, getChosenDate(), hour));
}

// Shows the slots again when the owner picks another date.
// מציג שוב את המשבצות כשהבעלים בוחר תאריך אחר.
function handleDateChange() {
  showMessage('');
  drawDay(loadFresh());
}

// Starts the page on today's date.
// מפעיל את הדף עם תאריך היום.
function startPage() {
  document.getElementById('date').value = getTodayText();
  document.getElementById('date').addEventListener('change', handleDateChange);
  document.getElementById('bookForm').addEventListener('submit', handleBook);
  drawDay(loadFresh());
}

startPage();
