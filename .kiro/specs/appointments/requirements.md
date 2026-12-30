# Requirements Document

## Introduction

OneChair is a small one-page tool for the owner of a one-person business, such as a barber. Today the owner writes appointments on paper and may give one hour to two customers. OneChair shows each day as 8 one-hour slots and allows only one appointment per slot.

Limits: one page, no server, no accounts, one browser. Past dates are allowed. Out of scope: reminders, payments, and booking by customers.

Priority is shown in each requirement title. Must: OneChair does not solve the problem without it. Should: important, but the problem is solved without it.

## Glossary

- **SYSTEM**: The OneChair page that runs in the owner's browser.
- **Owner**: The only user. The business owner who writes and reads the appointments.
- **Slot**: One one-hour time of a day. There are 8 slots a day, which start at 09:00, 10:00 and so on until 16:00. The last slot ends at 17:00.
- **Appointment**: A customer name saved for one slot of one date.
- **Free**: The label of a slot that has no appointment.

## Requirements

### Requirement 1: See the day (must)

**User Story:** As the owner, I want to see the slots of a day, so that I know which hours are free.

#### Acceptance Criteria

1. WHEN the owner opens the page, THE SYSTEM SHALL show today's date and its 8 one-hour slots, which start at 09:00, 10:00 and so on until 16:00.
2. WHEN the owner selects another date, THE SYSTEM SHALL show the slots of that date.
3. THE SYSTEM SHALL show each slot as "Free" or with the name of its customer.

### Requirement 2: Book an appointment (must)

**User Story:** As the owner, I want to save a customer name in a free slot, so that I do not give one hour to two customers.

#### Acceptance Criteria

1. WHEN the owner submits a customer name for a free slot, THE SYSTEM SHALL save the appointment and show the name in that slot.
2. IF the submitted name is empty or contains only spaces, THEN THE SYSTEM SHALL save nothing and show "Enter a name".
3. IF the submitted slot already has an appointment, THEN THE SYSTEM SHALL keep the existing appointment and show "This hour is taken".

### Requirement 3: Cancel an appointment (should)

**User Story:** As the owner, I want to cancel an appointment, so that the hour is free again.

#### Acceptance Criteria

1. WHEN the owner presses Cancel on an appointment, THE SYSTEM SHALL ask for confirmation before it changes anything.
2. WHEN the owner confirms the cancellation, THE SYSTEM SHALL remove the appointment and show its slot as "Free".
3. IF the owner declines the cancellation, THEN THE SYSTEM SHALL keep the appointment unchanged.

### Requirement 4: Keep the data (must)

**User Story:** As the owner, I want my appointments to stay after I close the page, so that I do not lose them.

#### Acceptance Criteria

1. WHEN the owner reloads the page in the same browser, THE SYSTEM SHALL show the appointments that were saved before.
2. THE SYSTEM SHALL keep appointments only in the browser and send them to no server.
3. IF the saved data cannot be read, THEN THE SYSTEM SHALL show an empty day and the message "Saved data could not be read".
4. IF the browser cannot save a change, THEN THE SYSTEM SHALL keep the last saved appointments and show "Could not save".

### Requirement 5: Small screen and plain text (should)

**User Story:** As the owner, I want the page to fit a small screen and to show every name as plain text, so that I can use it on a phone-sized screen and no name can change the page.

#### Acceptance Criteria

1. WHILE the page is 360 CSS px wide, THE SYSTEM SHALL need no horizontal scrolling and SHALL make every button and field at least 44 px high.
2. THE SYSTEM SHALL show customer names as plain text.

## Decisions and assumptions

- Assumption: one owner uses one browser on one computer.
- Today is the date on the owner's computer. The page does not update by itself at midnight. After a reload it shows today.
- Spaces at the start and end of a name are removed. There is no maximum length, and a long name wraps.
- One customer may have several appointments.
- An appointment cannot be edited. The owner cancels it and books again.
- After "Saved data could not be read", the next booking replaces the unreadable data.
