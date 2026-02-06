# Modernvet Booking Prototype

A proof of concept for a veterinary clinic booking page.

## Tech Stack

<!-- Change this section per implementation -->

| Stack | Value |
|-------|-------|
| **Framework** | React 19 |
| **Build Tool** | Vite |
| **UI Library** | Radix UI |
| **Styling** | Tailwind CSS |

---

## Specification

### UX Pattern

Waterfall-style form (similar to Typeform). Show the next field only after the user fills or selects the current one.

### Screens

#### 1. Patient Screen

| Field | Type | Behavior |
|-------|------|----------|
| Phone Number | Input | If user exists → show OTP field. If new → skip OTP |
| Species | Horizontal scroll | Show for new users: Cat, Dog, Goat, Bunny, Turtle, Snake, Fish, Bird (with icons) |
| Pet Name | Input | Show after species selected |
| My Pets | Horizontal scroll | Show for existing users: list of their pets with icon and name |

- Disable "Next" button until all required fields are filled

#### 2. Reasons Screen

- Searchable list of visit reasons displayed as cards

#### 3. Vet Selection Screen

| Field | Type | Behavior |
|-------|------|----------|
| Clinic | Searchable dropdown | Auto-detect nearest location via browser geolocation |
| Date | Horizontal scroll | Default to today, show available dates |
| Vet | Card list | Show avatar, name, and available time slots |

#### 4. OTP Screen

- Show only for new users before success screen

#### 5. Success Screen

- Show thank you message and booking confirmation

---

## Mock Data

### Existing User Detection

- Phone `+62 812 8888 8888` → Existing user (show OTP + pet list)
- Any other phone → New user (show species + pet name)

### Clinics

| Name | Coordinates |
|------|-------------|
| Kemang | -6.2615, 106.8106 |
| Radio Dalam | -6.2486, 106.7942 |
| Kuningan | -6.2297, 106.8295 |
| PIK | -6.1114, 106.7446 |

### Veterinarians

- drh. Ester
- drh. Icha
- drh. Budi
- drh. Sari

### Species

Cat, Dog, Goat, Bunny, Turtle, Snake, Fish, Bird

### Visit Reasons

Vaccination, Grooming, Check-up, Surgery, Dental, Emergency, Consultation

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Booking completion rate | > 60% |
| Time to book | < 2 min |