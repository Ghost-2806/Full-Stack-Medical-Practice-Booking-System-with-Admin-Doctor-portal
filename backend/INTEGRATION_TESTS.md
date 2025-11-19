# Backend Integration Tests

This document explains how to run, understand, and extend the backend integration tests for the Phele Clinic app.

## What these tests cover

The tests exercise multiple modules working together (routes, controllers, middleware, models, and MongoDB):

- User flow: register → book appointment → list appointments → cancel appointment
- Doctor protected flow: list doctor appointments (auth required) → mark appointment as completed

Success criteria:
- Controllers persist and query data correctly in MongoDB
- Auth middleware accepts valid headers and injects userId/docId as expected
- Appointment lifecycle transitions are reflected in returned payloads

## Test-by-test breakdown

Below is a step-by-step explanation of each spec in `tests/integration.user-appointment.test.js`, what it sends, what it expects back, and what behavior it proves.

### 1) register, book, list, cancel flow integrates models and middleware

Systems under test:
- Routes/controllers: `/api/user/register`, `/api/user/book-appointment`, `/api/user/list-appointments`, `/api/user/cancel-appointment`
- Middleware: user auth header `token`
- Models: `doctorModel`, `appointmentModel`

Sequence:
1. Seed a doctor
  - Helper creates a doctor with `available: true`, empty `slots_booked`, and fixed fees/speciality.
2. Register a user
  - POST `/api/user/register` with `{ name, email, password }`
  - Expect: `success: true` and a `token` in response.
3. Book an appointment
  - Compute a near-future slot using helper `makeSlot(daysFromNow=1, time='10:00 am')` → returns `{ slotDate: 'DD_MM_YYYY', slotTime: '10:00 am' }`.
  - POST `/api/user/book-appointment` with header `token: <user-jwt>` and body `{ docId, slotDate, slotTime }`.
  - Expect: `success: true`. Controller should reserve the slot in `doctor.slots_booked[slotDate]`.
4. List appointments
  - GET `/api/user/list-appointments` with header `token`.
  - Expect: `success: true`, `appointments` is an array of length 1, containing the just-booked appointment (includes `docData` snapshot).
5. Cancel the appointment
  - POST `/api/user/cancel-appointment` with header `token` and body `{ appointmentId }` from step 4.
  - Expect: `success: true`.
6. Verify slot release (data integrity check)
  - Fetch the doctor from DB and inspect `slots_booked[slotDate]`.
  - Expect: the `slotTime` is no longer present (slot freed).

What this proves:
- User auth header `token` is validated and userId injected by middleware.
- Booking persists both the appointment and the doctor’s reserved slot.
- Listing aggregates correct appointment data for the authenticated user.
- Cancel flow updates appointment state and releases the slot on the doctor.

### 2) doctor protected routes: list and complete appointment

Systems under test:
- Routes/controllers: `/api/doctor/appointments`, `/api/doctor/complete-appointment`
- Middleware: doctor auth header `dtoken`
- Models: `doctorModel`, `appointmentModel`

Sequence:
1. Seed a doctor and mint a doctor token
  - Create a doctor via helper.
  - Sign a JWT with `{ id: <docId> }` using `process.env.JWT_SECRET` to simulate a valid doctor session.
2. Seed an appointment directly in DB
  - Insert an appointment referencing the doctor, with `isCompleted: false` and a future `{ slotDate, slotTime }`.
  - Rationale: keeps the test focused on doctor-side behavior without re-testing user booking.
3. List doctor appointments
  - GET `/api/doctor/appointments` with header `dtoken: <doctor-jwt>`.
  - Expect: `success: true` and at least one appointment (the seeded one).
4. Complete the appointment
  - POST `/api/doctor/complete-appointment` with header `dtoken` and body `{ appointmentId }` of the seeded appointment.
  - Expect: `success: true`.
5. Verify completion persisted
  - Fetch the appointment by id and expect `isCompleted: true`.

What this proves:
- Doctor auth via `dtoken` is enforced and used to scope doctor views/actions.
- The completion endpoint transitions appointment state from active → completed and persists it correctly.

## Where the tests live

- Vitest config: `backend/vitest.config.mjs`
- Test app factory: `backend/tests/testApp.js`
- Global setup (Mongo + env): `backend/tests/setup.js`
- Specs: `backend/tests/integration.user-appointment.test.js`

## How to run (Windows PowerShell)

- Run entire suite:
  - From `backend/`: `npm run test:run`
- Watch mode (dev):
  - From `backend/`: `npm test`

The scripts are defined in `backend/package.json`.

## Environment and database

- Primary: `mongodb-memory-server` spins up an ephemeral MongoDB for fast, isolated test runs.
- Fallback: If the in-memory server cannot start (e.g., antivirus/permissions), tests fall back to a local Mongo at `mongodb://127.0.0.1:27017/phele_test`. Ensure `mongod` is running if fallback is used.

The global setup in `tests/setup.js` configures and tears down the database for each run.

## Authentication headers

- User endpoints: `Authorization` header with user JWT
- Doctor endpoints: `dtoken` header with doctor JWT
- Admin endpoints (not in current tests): `atoken` header with admin JWT

Our tests assert that protected routes fail without the required headers and succeed with them.

## Typical output

You should see something like:

- "Test Files 1 passed (1)"
- Individual test names for the user flow and doctor flow both passing

## Troubleshooting

- Duplicate key errors (`E11000`): The tests randomize seed emails to avoid unique index collisions. If you still see this, drop the test DB or ensure a clean DB is used.
- In-memory Mongo timeout: The setup falls back to local Mongo automatically. Start `mongod` if needed.
- Port conflicts: Tests use an in-memory Express app via Supertest—no HTTP port is opened.

## Extending the suite

Add additional scenarios to `tests/integration.user-appointment.test.js` or new files under `tests/`:

- Negative booking cases:
  - Attempt to book when doctor is `available: false` → expect 400/409 with clear message
  - Attempt to book the same slot twice → expect "Slot Not Available"
- Auth failures:
  - Omit `Authorization`/`dtoken` headers on protected routes → expect 401
- Data integrity:
  - After booking, verify `slots_booked` updates; after cancel, it reverts

Keep tests small and focused. Use the existing factory (`tests/testApp.js`) and helpers in `tests/setup.js` for DB and env.

## Notes

- These tests are designed to be deterministic and fast (<5s on a typical dev machine).
- If you change route paths, headers, or controller behavior, update the tests accordingly to keep them meaningful.
