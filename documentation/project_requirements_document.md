# Project Requirements Document: Akademik-Connect

## 1. Project Overview
Akademik-Connect is a full-stack web application starter template designed to bootstrap a university’s academic information system. It solves the time-consuming and error-prone setup of user authentication, role-based access control, database integration, and responsive UI. Developers can focus on building academic features (student registration, course enrollment, grade management, etc.) without reinventing the core infrastructure.

This project is being built to streamline campus operations and give students, lecturers, and administrators a unified portal for all academic activities. Key objectives include: 1) Secure, role-based login for students, lecturers, and admins; 2) A responsive, brandable user interface; 3) A type-safe, reliable data layer for courses, schedules, and grades; 4) A modular codebase that supports rapid feature development and easy maintenance. Success will be measured by deployment stability, user satisfaction, data accuracy, and development velocity.

## 2. In-Scope vs. Out-of-Scope

### In-Scope (First Version)
- User authentication with Better Auth, supporting sign-up, sign-in, password reset
- Role-Based Access Control (RBAC) to separate Student, Lecturer, and Admin portals
- Protected dashboards for each role using Next.js App Router route groups
- Core database schema in PostgreSQL (via Drizzle ORM) for users, students, lecturers, admins, courses, enrollments (KRS), grades, schedules, and announcements
- Student portal features:
  - New student registration form
  - KRS (course enrollment) submission and validation
  - View personal course schedule and grades
- Lecturer portal features:
  - View assigned courses and enrolled students
  - Grade entry and editing interface
- Admin portal features:
  - User management (create/edit/delete students, lecturers, admins)
  - Course and semester management
  - Announcements management
- Responsive UI built with shadcn/ui components and Tailwind CSS (including dark mode)
- Containerized local environment with Docker and Docker Compose
- Basic CI setup (e.g., GitHub Actions) to run linting and tests on push

### Out-of-Scope (Later Phases)
- Mobile application or native iOS/Android clients
- Real-time chat or video conferencing between students and lecturers
- External system integrations (e.g., payment gateways, library systems)
- Advanced analytics or reporting dashboards
- Alumni portal and historical transcript management
- AI chatbot integration for answering academic FAQs

## 3. User Flow
A new user (student, lecturer, or admin) visits the landing page and clicks “Sign Up” if they don’t have an account, completes a short form (name, email, password, role). Upon validation, they receive a confirmation email. After confirming, they “Sign In” and land on their role-specific dashboard. Navigation uses a left sidebar with links like Profile, Courses, Schedule, and Logout; the main area displays personalized widgets (e.g., upcoming classes for students, pending grade submissions for lecturers, system metrics for admins).

From the student dashboard, the user clicks “KRS Enrollment,” which opens a table of available courses for the active semester. They select courses, submit, and instantly see a confirmation message or validation errors (“Prerequisite not met,” “Credit limit exceeded”). The schedule page then visualizes their weekly timetable. Lecturers follow a similar flow: login, click “My Courses,” view enrolled students in a table, click each class to enter grades. Admins manage users and courses via forms and tables, all within the same layout framework.

## 4. Core Features
- Authentication & Authorization: Better Auth for secure sign-up/sign-in and session management, extended in `lib/auth.ts` for RBAC (Student/Lecturer/Admin)
- Protected Dashboards: Next.js App Router route groups under `app/(mahasiswa)/`, `app/(dosen)/`, `app/(admin)/`
- Student Portal:
  - Registration form (`app/sign-up/page.tsx`)
  - KRS submission with server-side validation
  - Schedule view using `Calendar` components
  - Grade viewer table
- Lecturer Portal:
  - Course list and student roster tables
  - Grade input forms
- Admin Portal:
  - User CRUD operations
  - Course & semester management pages
  - Announcement management
- Database Entities: `users` (base), `students`, `lecturers`, `admins`, `courses`, `semesters`, `enrollments`, `grades`, `schedules`, `announcements`
- API Routes & Server Actions: Centralized in `app/api/`, with type-safe queries via Drizzle ORM
- UI Components: shadcn/ui (DataTable, Form, Card, Calendar) and Tailwind CSS for styling
- Containerization: Dockerfile and `docker-compose.yml` for Node, Postgres, and migration services
- CI Setup: GitHub Actions workflow to run ESLint, TypeScript compile check, and tests

## 5. Tech Stack & Tools
- Frontend & Backend Framework: Next.js (App Router) with TypeScript
- Runtime: Node.js (v18 LTS)
- Authentication: Better Auth (OAuth and credentials flows) extended for RBAC
- Database: PostgreSQL
- ORM: Drizzle ORM for type-safe queries and migrations
- Styling & UI: Tailwind CSS and shadcn/ui component library (accessible React components)
- Containerization: Docker & Docker Compose
- Testing: Jest for unit tests, Playwright or Cypress for end-to-end tests
- CI/CD: GitHub Actions for linting, tests, and (optional) deployment
- Dev Tools: VSCode with ESLint, Prettier, and Docker extensions

## 6. Non-Functional Requirements
- Performance: Page load time under 2 seconds on 3G mobile; API responses under 300 ms
- Security:
  - HTTPS/TLS for all traffic
  - OWASP Top 10 protections (XSS, CSRF, SQL injection)
  - Passwords hashed with bcrypt or Argon2
  - Strict RBAC enforcement on both client and server
- Compliance: GDPR-compatible data handling (right to be forgotten, data export)
- Usability & Accessibility:
  - Responsive design (desktop, tablet, mobile)
  - WCAG 2.1 AA standards (semantic HTML, keyboard navigation)
- Availability & Scalability:
  - Target uptime of 99.9%
  - Horizontally scalable stateless backend
  - Connection pooling for Postgres

## 7. Constraints & Assumptions
- Requires Node.js v18+, Docker & Docker Compose installed locally
- PostgreSQL must be reachable on the designated port in Docker
- Roles are limited to Student, Lecturer, and Admin for v1
- University branding colors and logos will be provided separately
- Developers will follow GitFlow branching strategy and code reviews
- No external AI or third-party services beyond authentication and database

## 8. Known Issues & Potential Pitfalls
- RBAC Complexity: Missing middleware checks can expose data—mitigation: centralize permission logic in `lib/auth.ts` and add integration tests
- Database Schema Migrations: Drizzle ORM migrations may require manual intervention—mitigation: define clear migration steps and test on CI
- Performance Bottlenecks: Large data tables (e.g., thousands of students) can slow queries—mitigation: add proper indexes, use pagination
- UI Consistency: Overriding Tailwind defaults can cause style drift—mitigation: establish a design system in `components/ui/theme` and enforce via lint rules
- Container Networking: Misconfigured Docker Compose networks can block services—mitigation: include a sample `.env` and clear docs in `README.md`