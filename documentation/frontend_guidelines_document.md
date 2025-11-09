# Frontend Guideline Document

This document outlines the frontend architecture, design principles, and technologies used in the Akademik-Connect project. It’s written in everyday language to ensure everyone—technical or not—understands how the frontend is set up.

---

## 1. Frontend Architecture

### Overview
- **Framework**: Next.js with the App Router. This gives us file-based routing, server and client components, and a built-in layout system.
- **Language**: TypeScript for type safety throughout the frontend.
- **UI Library**: shadcn/ui for ready-made, accessible components (forms, tables, cards, etc.).
- **Styling**: Tailwind CSS for utility-first styling and rapid UI development.
- **Authentication**: Better Auth handles sign-up, sign-in, session management, and will be extended for role-based access control (RBAC).

### How It Supports Scalability, Maintainability, Performance
- **Scalability**: Clear folder separation (`app/`, `components/`, `lib/`) means teams can work on different features without stepping on each other’s toes.
- **Maintainability**: TypeScript and Drizzle ORM ensure type-safe interactions with the database, reducing bugs and making code easier to refactor.
- **Performance**: Next.js automatically does code splitting, and Tailwind’s purging removes unused CSS. We also use dynamic imports for large components.

---

## 2. Design Principles

1. **Usability**
   - Simple, consistent layouts across student, lecturer, and admin portals.
   - Clear feedback on actions (e.g., “Course full,” “Invalid credentials”).
2. **Accessibility**
   - shadcn/ui components are built with ARIA labels and keyboard navigation in mind.
   - Color contrast meets WCAG AA standards.
3. **Responsiveness**
   - Mobile-first design with flexible grid and Tailwind’s responsive utilities.
   - Breakpoints for phones, tablets, and desktops.
4. **Consistency**
   - Shared layout components (header, sidebar, footer) ensure the same look and feel.
   - A design system of spacing, typography, and color tokens.

---

## 3. Styling and Theming

### Styling Approach
- **Tailwind CSS**: Utility-first, so we write class names like `px-4 py-2 bg-primary text-white` directly in JSX.
- **CSS Variables**: Defined in `app/globals.css` for primary, secondary, background, surface, text, etc. This makes theming easy.
- **No external preprocessor**: All styling via Tailwind and CSS variables.

### Theming
- **Light and Dark Mode**: Controlled by a `class` on `<html>` (e.g., `dark`).
- **University Branding**: Tailwind config extends default colors with the university’s official palette.

### Visual Style
- **Design Style**: Modern flat design with subtle glassmorphism on cards and modals (light blur and semi-transparent backgrounds).

### Color Palette
| Role      | Light Mode         | Dark Mode          |
|-----------|--------------------|--------------------|
| Primary   | #1E40AF (Blue 800) | #3B82F6 (Blue 500) |
| Secondary | #F59E0B (Amber 500)| #D97706 (Amber 600)|
| Accent    | #10B981 (Emerald)  | #34D399 (Emerald)  |
| Background| #F3F4F6 (Gray 100) | #1F2937 (Gray 800) |
| Surface   | #FFFFFF            | #374151 (Gray 700) |
| Text      | #111827 (Gray 900) | #F9FAFB (Gray 50)  |

### Typography
- **Font Family**: Inter (system fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`)
- **Headings**: Bold, consistent sizing using Tailwind utilities (`text-2xl`, `text-xl`)
- **Body**: `text-base` with `leading-relaxed` for readability

---

## 4. Component Structure

### Organization
- **`components/`**: Reusable pieces, organized by type:
  - `components/ui/`: shadcn/ui adaptations (DataTable, Form, Card, etc.)
  - `components/layout/`: Header, Sidebar, Footer
  - `components/shared/`: Buttons, icons, loaders

### Reuse and Maintainability
- Components are **self-contained**: each has its own styles and tests.
- **Props-driven**: we pass data and callbacks via props, making them flexible.
- **Folder-by-feature**: future features can live under `components/featureName/`.

---

## 5. State Management

### Authentication State
- **Better Auth** exposes a React hook (`useSession()`) to read the current user and role.
- A **Context Provider** wraps the app to share session info globally.

### Client Data Fetching
- **Next.js Server Components** fetch data on the server where possible.
- **SWR** (or React Query) for client-side caching and revalidation of data like schedules or announcements.

### Local Component State
- **useState/useReducer** for simple UI state (form inputs, toggles).
- **Context API** for cross-cutting concerns (theme toggle, notifications).

---

## 6. Routing and Navigation

- **File-based routing** in Next.js `app/` folder.
- **Route Groups** for role-based sections:
  - `app/(mahasiswa)/...`
  - `app/(dosen)/...`
  - `app/(admin)/...`
- **Protected Routes**:
  - Middleware checks session and role before granting access.
  - Unauthorized users are redirected to `/sign-in`.
- **Navigation Components**:
  - Sidebar links adapt based on user role.
  - Breadcrumbs and page titles update with the current route.

---

## 7. Performance Optimization

1. **Code Splitting & Lazy Loading**
   - Next.js automatically splits pages.
   - Use `next/dynamic` to lazy-load heavy components (e.g., charts).
2. **Image Optimization**
   - `next/image` for responsive, optimized images.
3. **CSS Purge**
   - Tailwind removes unused CSS in production builds.
4. **Caching**
   - SWR caches API calls.
   - HTTP caching headers for static assets.
5. **Server Components**
   - Offload data fetching to the server when possible, reducing client bundle size.

---

## 8. Testing and Quality Assurance

### Unit Testing
- **Jest** + **React Testing Library**
- Focus on pure functions, utility modules, and small components (e.g., GPA calculator, form validation).

### Integration Testing
- React Testing Library to test interactions between UI and fake API calls (mock Drizzle ORM).

### End-to-End (E2E)
- **Cypress** or **Playwright** for critical flows:
  - Sign-up and sign-in
  - KRS submission
  - Grade entry by lecturer

### Linting & Formatting
- **ESLint** with TypeScript rules.
- **Prettier** for consistent code formatting.

---

## 9. Conclusion and Overall Frontend Summary

Akademik-Connect’s frontend uses a modern, modular approach to build a scalable academic information system:  

- **Next.js + TypeScript** for structure and safety  
- **Tailwind CSS + shadcn/ui** for a consistent, responsive, and accessible UI  
- **Better Auth + RBAC** for secure, role-based access  
- **Drizzle ORM + PostgreSQL** on the server for reliable data handling  

Performance optimizations, clear design principles, and a strong testing setup ensure the application remains fast, maintainable, and bug-free. This foundation lets you focus on delivering the specific academic features your university needs—schedules, grades, registrations, and beyond—without worrying about reinventing the wheel.