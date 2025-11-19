# Frontend Unit Tests: Page-by-Page Guide

Date: 2025-10-29
Environment: Windows (PowerShell), Vite + React 19, Vitest + React Testing Library (jsdom)

## Tooling
- Test runner: Vitest (jsdom, globals enabled)
- Helpers: @testing-library/react, @testing-library/jest-dom, @testing-library/user-event
- Config: vite.config.js → `test` block with `environment: 'jsdom'`, `setupFiles: './src/tests/setup.js'`, and include pattern to limit to `src/**`
- Setup file: `src/tests/setup.js` (imports jest-dom matchers)

## Test file locations
All unit tests live under:
- `src/pages/__tests__/*.test.jsx`

Pages covered:
- Home, Doctors, Appointment, Login, Myappointments, Myprofile, About, Contact

## How to run (PowerShell)
Run all tests:
```powershell
cd "C:\Users\am869\OneDrive\Documents\phele clinic2\frontend"
npm run test:run
```
Run a single page’s tests:
```powershell
# Home
npm run test:run -- src/pages/__tests__/Home.test.jsx
# Doctors
npm run test:run -- src/pages/__tests__/Doctors.test.jsx
# Appointment
npm run test:run -- src/pages/__tests__/Appointment.test.jsx
# Login
npm run test:run -- src/pages/__tests__/Login.test.jsx
# Myappointments
npm run test:run -- src/pages/__tests__/Myappointments.test.jsx
# Myprofile
npm run test:run -- src/pages/__tests__/Myprofile.test.jsx
# About
npm run test:run -- src/pages/__tests__/About.test.jsx
# Contact
npm run test:run -- src/pages/__tests__/Contact.test.jsx
```
Run a single test by name:
```powershell
npm run test:run -- src/pages/__tests__/Login.test.jsx -t "renders Login by default, toggles to Create Account"
```
Interactive watch (optional):
```powershell
npm run test
# Then press p to filter by filename, t to filter by test name
```

## What each page test verifies
- Home (`Home.test.jsx`)
  - Renders the major sections: Header, SpecialityMenu, TopDoctors, Banner (TopDoctors is mocked for stability).

- Doctors (`Doctors.test.jsx`)
  - Availability badge reflects the data: green “Available” when `item.available === true`, red “Not available” when false.

- Appointment (`Appointment.test.jsx`)
  - With no user token, clicking “Book an appointment” warns and navigates to `/login`.
  - Internally computes slot grids without backend calls; a null-guard prevents transient errors during first render.

- Login (`Login.test.jsx`)
  - Default view is Login; clicking “click here” toggles to Create Account; asserts button text to avoid duplicate text ambiguity.

- Myappointments (`Myappointments.test.jsx`)
  - Mocks `axios.get` to return three appointments; asserts UI shows a green “Completed” badge when `isCompleted` is true and a red “Appointment cancelled” badge when `cancelled` is true.

- Myprofile (`Myprofile.test.jsx`)
  - Clicking Edit enables inputs; changing the phone input triggers the `setUserData` updater (selected by index because the input has no explicit label for a11y in edit mode).

- About (`About.test.jsx`)
  - Asserts presence of key headings such as “ABOUT” and “WHY … CHOOSE US”.

- Contact (`Contact.test.jsx`)
  - Asserts the Contact heading and the “Our OFFICE” section are rendered.

## Expected outcomes
- As of this run, all page tests pass individually and together:
  - 8 files, 8 tests, all PASS
- You may see benign jsdom warnings about empty `img src` values in tests; these do not affect results and come from mocked/minimal image props.

## Maintenance tips
- When adding a new page component, add a matching test under `src/pages/__tests__/YourPage.test.jsx`.
- Keep tests focused on page behavior and UI state; mock network via `vi.mock('axios', ...)` when needed.
- If a component renders many child sections, consider mocking heavy children to keep unit tests fast and stable.

## Troubleshooting
- If Vitest tries to run non-test files, ensure `vite.config.js` has `test.include` set to `['src/**/*.{test,spec}.{js,jsx,ts,tsx}']`.
- If you see token-related redirects during tests, pass a `token` prop through `AppContext` in your test wrapper to control auth state.
- For img src warnings in jsdom, pass `null` instead of an empty string, or guard image rendering in the component for falsy sources.
