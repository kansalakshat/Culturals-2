# Equipment Booking and Admin Panel Integration Plan

## Goal
Integrate a full equipment-management system into the existing React + Vite website using Express.js for the backend, with:
- an admin panel for managing equipment, slots, and issue reports
- student accounts identified by roll numbers such as B23CS001
- equipment booking through admin-created time slots
- fault reporting and admin resolution workflows

---

## 1. Overall architecture

### Frontend
- Keep the current React/Vite site as the public-facing UI.
- Add new pages for:
  - Admin dashboard
  - Student portal
  - Equipment inventory page
  - Booking/slot page
  - Issue reporting page

### Backend
- Add an Express.js server to handle all business logic and data storage.
- Use a local database such as SQLite via better-sqlite3 for quick startup and easy local development.
- Expose REST APIs under /api/*.

### Suggested folder structure
- server/
  - src/
    - app.ts
    - db.ts
    - routes/
      - auth.ts
      - equipment.ts
      - bookings.ts
      - issues.ts
      - admin.ts
    - middleware/
      - auth.ts
- src/
  - pages/
    - AdminDashboard.tsx
    - StudentDashboard.tsx
    - EquipmentPage.tsx
    - BookingPage.tsx
    - IssuesPage.tsx
  - services/
    - api.ts

---

## 2. Core database model

### Users
Fields:
- id
- rollNumber (unique, e.g. B23CS001)
- name
- email
- passwordHash
- role (admin | student)
- createdAt

### Equipment
Fields:
- id
- name
- category
- description
- quantity
- status (available | damaged | unavailable)
- createdAt

### BookingSlots
Fields:
- id
- adminId
- equipmentId
- slotDate
- startTime
- endTime
- studentRollNumber
- status (booked | cancelled | completed)
- notes

### Issues
Fields:
- id
- equipmentId
- reportedByRollNumber
- description
- severity
- status (open | in-progress | resolved)
- adminComment
- createdAt
- resolvedAt

---

## 3. Backend API design

### Authentication
- POST /api/auth/login
- POST /api/auth/register (for admin or student creation)
- GET /api/auth/me

### Equipment management
- GET /api/equipment
- POST /api/equipment
- PUT /api/equipment/:id
- DELETE /api/equipment/:id

### Booking management
- GET /api/bookings
- POST /api/bookings
- PUT /api/bookings/:id
- DELETE /api/bookings/:id

### Issue reporting
- GET /api/issues
- POST /api/issues
- PUT /api/issues/:id

### Admin-only routes
- GET /api/admin/dashboard
- POST /api/admin/slots
- PUT /api/admin/slots/:id
- PUT /api/admin/issues/:id/resolve

---

## 4. Functional workflow

### Admin flow
1. Admin logs in.
2. Admin adds equipment items such as camera, guitar, tripod, microphone, etc.
3. Admin creates booking slots for a given day and assigns equipment to a slot.
4. Admin can assign a particular student (by roll number) to that slot.
5. Admin monitors reported faults and marks them resolved with comments.

### Student flow
1. Student logs in using roll number-based identity.
2. Student sees available equipment and slots.
3. Student can request or confirm a booking slot assigned by the admin.
4. Student can report a fault for a borrowed or damaged item.
5. Student can view issue status and admin comments.

---

## 5. Frontend integration plan

### Routing
Add routes such as:
- /admin
- /student
- /equipment
- /bookings
- /issues

### API layer
Create a shared API service in src/services/api.ts using fetch.
This should:
- centralize error handling
- attach auth tokens or session headers
- reuse the same endpoints for all pages

### UI components
- AdminDashboard: summary cards, booking table, issue table
- StudentDashboard: personal bookings, issue history, slot view
- EquipmentPage: inventory list with status badges
- BookingPage: slot calendar and booking assignment view
- IssuesPage: create and view issue reports

---

## 6. Authentication and access control

Recommended approach:
- Use session-based auth for simplicity.
- Store a signed session cookie after login.
- Protect admin routes with middleware that checks role === admin.
- Protect student routes with middleware that checks role === student.

For local development, an initial admin account can be seeded directly in the database.

---

## 7. Security considerations
- Hash passwords before saving.
- Validate roll numbers with a format check like ^B\d{2}[A-Z]{2}\d{3}$.
- Ensure only admins can create or modify equipment and slots.
- Prevent students from editing other students’ bookings or issues.
- Add basic input validation and error responses.

---

## 8. Development phases

### Phase 1 — backend foundation
- Set up Express server
- Connect SQLite database
- Create schemas for users, equipment, bookings, and issues
- Add auth endpoints

### Phase 2 — admin module
- Build equipment CRUD
- Build slot creation and assignment flow
- Build issue management dashboard

### Phase 3 — student module
- Build student login and dashboard
- Connect booking visibility and issue reporting

### Phase 4 — polish and deployment
- Add UI polish and loading/error states
- Add production build script
- Deploy backend and frontend together or behind a single server

---

## 9. Recommended implementation order
1. Create Express app and health route
2. Add database schema and seed one admin user
3. Implement authentication
4. Implement equipment APIs
5. Implement booking APIs
6. Implement issue APIs
7. Build React pages and connect them to the API
8. Add route protection and final validation

---

## 10. Suggested starter scripts
Add scripts such as:
- npm run dev:server
- npm run dev:client
- npm run dev

The dev flow should run:
- Vite frontend on port 3000
- Express backend on port 5000 or 3001

For local development, configure Vite proxy so requests to /api/* are forwarded to the Express server.

---

## 11. Recommended first milestone
The first milestone should be a working MVP with:
- one admin account
- at least one equipment item
- one booking slot
- one student account identified by a roll number
- one issue report flow

Once this MVP works, the system can be expanded with richer UI, filtering, and reporting.
