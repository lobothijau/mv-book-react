# Web Booking Research

## Overview

This document outlines options for enabling appointment booking via web for ModernVet (MV).

**Important Note:** This research has already eliminated the possibility of connecting Digitail's booking page authentication with the MV app, as both use client-side authentication, making such integration difficult to implement.

---

## User Story

> As a new user, I want to be able to register and make my first appointment booking through a web booking page, and subsequently log in or register in the MV app with minimal steps.

---

## Strategic Options

### Option 1: Use Digitail's Existing Booking Page

**Flow:**
1. User registers and books an appointment through Digitail's booking page
2. User downloads the MV app
3. User logs in or registers through the MV app
4. MV backend checks if the user's email is already registered in Digitail
5. If not registered → user is prompted to register
6. If registered → user data is fetched from Digitail and user is registered using that data

**Pros:**
- No need to develop a new web booking page
- Users see real data (veterinarians, schedules, etc.) directly from Digitail
- Appointment bookings are sent directly to Digitail

**Cons:**
- MV cannot control the user experience on Digitail's booking page (required fields, featured visit types, etc.)
- The booking flow for new users on Digitail is currently quite complex, especially on mobile browsers
- Design language inconsistency between MV app and Digitail's booking page
- Since Digitail's booking page allows existing users to log in, MV would need to update backend logic to set passwords when creating users in Digitail, as well as update existing user passwords

---

### Option 2: Build Custom MV Booking Page

**Flow:**
1. User books an appointment through MV's booking page with minimal data
2. User downloads the MV app
3. User logs in or registers through the MV app
4. MV backend checks if the email is already registered in Digitail
5. If not registered → user is prompted to register
6. If registered → user data is fetched from Digitail and user is registered using that data

**Pros:**
- Full control over the booking and registration experience
- Design consistency between booking process and MV app
- Ability to restrict whether existing users can book via web

**Cons:**
- Additional development effort required
- Potential scope creep if existing users are also allowed to book via web
- Need to manage user expectations about what can and cannot be done through the booking page

---

## Recommendation

**Choose Option 2** — MV develops its own web booking page with the following constraints:

- Only new users can book through the web page
- Existing users are directed to download, log in, and book through the MV app

This approach minimizes development effort in the initial phase while focusing on the primary goal: **accelerating booking time for new users to improve user acquisition rate**.

---

## Goals

1. **Speed up new user acquisition** — Reduce friction in the onboarding process
2. **Prevent booking drop-offs** — Avoid losing users due to too many required steps (register, create pet, etc.)
3. **Reduce app download barrier** — Allow initial engagement before requiring app installation

---

## Technology Options

### 1. Flutter for Web

Use the existing Flutter codebase to generate a web application.

**Pros:**
- Fastest development time (reuse existing code and components)
- Team familiarity with Flutter
- Shared codebase with mobile app

**Cons:**
- Very large bundle size (~23 MB initial load - see measurements below)
- Need to verify each plugin works on web
- Limited SEO capabilities (not critical for booking page)
- Canvas-based rendering may have accessibility issues

**MV Flutter Web Bundle Size (Actual Measurements):**

| File | Size |
|------|------|
| `main.dart.js` | 16 MB |
| `canvaskit.wasm` | 6.7 MB |
| `flutter.js` | 8.3 KB |
| `index.html` | 1.2 KB |
| **Total FCP-blocking** | **~23 MB** |

These measurements are from the MV Flutter production build and represent the files required before First Contentful Paint (FCP).

---

### 2. New Web App (React/Next.js/Svelte/Vue)

Build a dedicated web application from scratch using modern web frameworks.

| Framework | Strengths | Considerations |
|-----------|-----------|----------------|
| **React** | Large ecosysteme | Needs additional setup for routing/SSR |
| **Next.js** | Built-in routing, SSR, great DX | Slightly opinionated structure |
| **Svelte** | Smallest bundle, great performance | Smaller ecosystem |
| **Vue** | Easy learning curve, good docs | Middle ground between React and Svelte |

**Pros:**
- Ideal for web-first experience
- Can start as standalone booking and extend to full app later
- Better SEO and accessibility out of the box
- Smaller bundle sizes (50-200 KB typical)

**Cons:**
- Requires learning new framework (if team is Flutter-only)
- Separate codebase to maintain
- Different state management patterns

**MV React Web Bundle Size (Actual Measurements):**

| File | Size | Gzipped |
|------|------|---------|
| `index.html` | 0.46 KB | 0.30 KB |
| `index.js` | 401.65 KB | 127.24 KB |
| `index.css` | 21.90 KB | 4.80 KB |
| **Total FCP-blocking** | **424 KB** | **132 KB** |

These measurements are from the MV React production build (Vite + React 19). Images and other assets load after First Contentful Paint.

---

### 3. Vanilla HTML/CSS/JS

Build without any framework, using plain web technologies.

**Pros:**
- Smallest possible file size (~10-50 KB)
- Fastest loading time
- No framework overhead or dependencies
- Simple to deploy

**Cons:**
- Only feasible if this remains a standalone, simple booking form
- No component reusability
- Harder to maintain as complexity grows
- Manual DOM manipulation becomes tedious

---

## Comparison Table

| Criteria | Flutter Web | React/Next/Svelte/Vue | Vanilla |
|----------|-------------|----------------------|---------|
| **Development Speed** | ⭐⭐⭐ Fast (reuse code) | ⭐⭐ Moderate | ⭐ Slow for complex UIs |
| **Bundle Size** | ⭐ Large (23 MB measured) | ⭐⭐⭐ Small (424 KB measured) | ⭐⭐⭐ Small (10-50 KB) |
| **Maintainability** | ⭐⭐⭐ Good (shared code) | ⭐⭐⭐ Good (ecosystem) | ⭐ Poor at scale |
| **SEO** | ⭐ Limited | ⭐⭐⭐ Excellent | ⭐⭐⭐ Excellent |
| **Team Familiarity** | ⭐⭐⭐ High | ⭐⭐ Moderate | ⭐⭐ Moderate |
| **Future Extensibility** | ⭐⭐ Moderate | ⭐⭐⭐ High | ⭐ Low |

---

## Bundle Size Comparison (Actual Measurements)

| Metric | React | Flutter Web | Difference |
|--------|-------|-------------|------------|
| **FCP Bundle (raw)** | 424 KB | 23 MB | **55x smaller** |
| **FCP Bundle (gzip)** | 132 KB | ~8 MB | **60x smaller** |

This comparison uses actual production builds from the MV codebase. The React bundle is significantly smaller, resulting in faster load times and better user experience, especially on mobile networks.

---

## Final Recommendation

**Recommended Stack: React**

**Reasoning:**
1. Good balance between development speed and performance
2. React has the largest ecosystem and hiring pool
3. Can start simple and extend to full web app if needed
4. Better user experience (faster load times) than Flutter web
5. Easier to integrate with existing web tools (analytics, A/B testing, etc.)

**Suggested Approach:**
1. Start with a minimal booking form (5 screens max)
2. Integrate with Digitail API for real-time availability
3. Focus on mobile-first responsive design
4. Add app download prompts after successful booking
5. Iterate based on user feedback and conversion metrics
