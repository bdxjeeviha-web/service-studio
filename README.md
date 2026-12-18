# Swynex Technologies — Task 01: Responsive Service Booking Website
A responsive front-end demo for browsing fictional home and personal services and completing a simulated booking.

## Run the website
1. Extract this ZIP to a normal folder (do not run from inside a ZIP/RAR temporary preview).
2. Open the extracted `Swynex-Task-01-Refresh` folder in VS Code.
3. Open `index.html` in a browser. For development, open the folder in VS Code and use Live Server.
4. Select Explore services, search/filter/sort, choose a service, select an available time, and confirm the demo booking.

## Features
- 12 fictional services: home cleaning, deep cleaning, sofa/carpet care, wall painting, furniture touch-up, plumbing, electrical help, AC service, garden care, pest control, salon at home, carpentry/assembly.
- Search by service name, ID, category or description.
- Filter by category and available time; sort by price, duration or name; clear filters.
- Booking page receives selected service ID, lists that service's available slots and displays a local demo confirmation.
- Responsive desktop/tablet/mobile layouts.
- No backend, external API, login, payment or real customer data.

## Data notes
The original `practice-data.csv`, `data-dictionary.csv`, and validation template are preserved. The UI uses a separate synthetic catalogue embedded in `js/data-loader.js`, so it does not depend on CSV fetch and will not show “Failed to fetch” when opened directly. See `docs/assumptions.md`.

## Structure
- `index.html`, `services.html`, `booking.html` — pages
- `css/style.css` — responsive design
- `js/` — local catalogue, filters, booking behaviour
- `data/` — original supplied data
- `docs/` — assumptions
- `evidence/` — validation template

Before submission, personally test all pages, filtering, booking, and mobile layout; capture your own screenshots. Do not claim tests that you have not run. This is a fictional demonstration, not a live booking service.
