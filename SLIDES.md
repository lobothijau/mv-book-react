---
title: MV Web Booking Research
theme: white
highlightTheme: github
revealOptions:
  transition: slide
  controls: true
  progress: true
  center: true
---

# MV Web Booking

---

## The Problem

- Users must download app before booking <!-- .element: class="fragment" -->
- Too many steps to first appointment <!-- .element: class="fragment" -->
- High drop-off rate possibilities <!-- .element: class="fragment" -->

---

## The Goal

Let users book **before** downloading the app

---

## So we can...

- Speed up new user acquisition <!-- .element: class="fragment" -->
- Prevent booking drop-offs <!-- .element: class="fragment" -->
- Reduce app download barrier <!-- .element: class="fragment" -->

---

## The Decision

Build a custom booking page

---

## Technology Option

- Flutter Web <!-- .element: class="fragment" -->
- Frontend Framework <!-- .element: class="fragment" -->
- Vanilla Web <!-- .element: class="fragment" -->

---

## Flutter Web

---

### Flutter - Pros

- Reuse existing code <!-- .element: class="fragment" -->
- Team already knows it <!-- .element: class="fragment" -->
- Shared codebase with app <!-- .element: class="fragment" -->

---

### Flutter - Cons

- 23 MB bundle size <!-- .element: class="fragment" -->
- Plugin compatibility issues <!-- .element: class="fragment" -->

---

## React

---

### Frontend Framework - Pros

- Large ecosystem <!-- .element: class="fragment" -->
- Smaller bundle size <!-- .element: class="fragment" -->
- Better SEO & accessibility (if choosing Next or Nuxt) <!-- .element: class="fragment" -->
- Easy to extend later <!-- .element: class="fragment" -->

---

### Frontend Framework - Cons

- New framework to learn <!-- .element: class="fragment" -->
- Separate codebase <!-- .element: class="fragment" -->
- Time to develop <!-- .element: class="fragment" -->

---

## Vanilla Web Technologies

---

### Vanilla - Pros

- Smallest bundle possibility (10-50 KB) <!-- .element: class="fragment" -->
- No framework overhead <!-- .element: class="fragment" -->
- Simple to deploy <!-- .element: class="fragment" -->
- Fun <!-- .element: class="fragment" -->
- Back to basic <!-- .element: class="fragment" -->

---

### Vanilla - Cons

- Hard to maintain at scale <!-- .element: class="fragment" -->
- Manual DOM manipulation (Unless using library) <!-- .element: class="fragment" -->

---

Which One?

---

## Bundle Size Comparison

|  | React | Flutter |
|--|:-----:|:-------:|
| **Raw** | 424 KB | 23 MB |
| **Gzip** | 132 KB | ~8 MB |

---

## React is 55x smaller

*Based on actual MV production builds*

---

## User Flow

Contact Information → Reasons → Clinic & Vet Selection → Done

4 screens with **minimal** data overhead

---

## Data Collected

- Pet name & type <!-- .element: class="fragment" -->
- Owner contact info <!-- .element: class="fragment" -->
- Service & time <!-- .element: class="fragment" -->

---

## Success Metrics

- Booking completion > 60% <!-- .element: class="fragment" -->
- Time to book < 2 min <!-- .element: class="fragment" -->

---

## Decision Needed

Which tech stack?

- Flutter Web <!-- .element: class="fragment" -->
- Frontend Framework <!-- .element: class="fragment" -->
- Vanilla Web Technologies <!-- .element: class="fragment" -->

---

# Prototype Demo

---

# Questions?
