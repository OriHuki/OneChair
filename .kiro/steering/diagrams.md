---
inclusion: manual
---

# Diagrams

## Use case

```mermaid
flowchart LR
    Owner([Owner])
    Owner --> See(See the day)
    Owner --> Book(Book an appointment)
    Owner --> Cancel(Cancel an appointment)
```

## Class

```mermaid
classDiagram
    class Day {
        date
    }
    class Slot {
        hour
    }
    class Appointment {
        name
    }
    Day "1" *-- "8" Slot
    Slot "1" o-- "0..1" Appointment
```

## Deployment

```mermaid
flowchart TB
    subgraph Computer[The owner's computer]
        subgraph Browser
            Page[index.html, style.css, rules.js, storage.js, app.js]
            Store[(localStorage key onechair)]
        end
        Files[Project folder with the files]
    end
    Files -->|opened by double-click| Page
    Page <--> Store
```
