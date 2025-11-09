# Backend Structure Document

This document outlines the backend architecture, database setup, API design, hosting, infrastructure, security, and maintenance strategies for the "Akademik-Connect" academic information system. It is written in everyday language so anyone can understand how the backend is organized and how its parts work together.

## 1. Backend Architecture

**Overview**  
The backend is built on a modern JavaScript/TypeScript stack using Next.js App Router. It follows a clear, modular structure:  
- `app/` for routing and pages  
- `components/` for reusable UI parts  
- `lib/` for shared logic (e.g., authentication)  
- `db/` for database connection and schema definitions

**Design Patterns and Frameworks**  
- **Next.js App Router**: File-based routing that supports nested layouts and route groups for different user roles (students, lecturers, admins).  
- **Better Auth**: Handles sign-up, sign-in, session management, and will be extended for role-based access control (RBAC).  
- **Drizzle ORM**: A type-safe ORM that maps TypeScript types to database tables, reducing runtime errors.  
- **Docker & Docker Compose**: Containerize the app and database for consistent development and deployment.

**Scalability, Maintainability, Performance**  
- **Modular Structure**: Clear separation of concerns makes it easy to add new features without affecting unrelated parts.  
- **Type Safety**: TypeScript plus Drizzle ORM catch many errors at compile time.  
- **Containerization**: Scaling services or spinning up new instances is straightforward with Docker.  
- **Caching & CDN (see Infrastructure)**: Improves response times under heavy load.

## 2. Database Management

**Database Type**  
- **Relational (SQL)**: We use PostgreSQL, which is well-suited for modeling academic data with complex relationships.

**How Data Is Structured and Accessed**  
- **Drizzle ORM**: Defines tables in TypeScript and generates SQL queries.  
- **Connection Management**: A single database connection is exposed from `db/index.ts`, reused across server actions.  
- **Migrations**: Handled via Drizzle’s migration tools, ensuring changes to the schema are versioned and reversible.

**Data Management Practices**  
- **Backups**: Regular automated backups via the hosting provider (e.g., AWS RDS snapshots).  
- **Indexes**: Added on foreign keys and commonly queried columns (e.g., student_id, course_id) to speed up lookups.  
- **Transactions**: Wrap multi-step operations (like validating and creating enrollments) in transactions to maintain data integrity.

## 3. Database Schema

Below is a human-readable overview of key tables and an SQL schema for PostgreSQL.

### Human-Readable Schema

- **users**: Holds common account info (email, password, role).  
- **students**, **lecturers**, **admins**: Extend users with role-specific details.  
- **courses**: Course code, name, credits, linked to a semester.  
- **semesters**: Year, term, start/end dates.  
- **schedules**: When and where a course takes place, who teaches it.  
- **enrollments**: Records of students signing up for courses (KRS).  
- **grades**: Numeric or letter grades tied to an enrollment.  
- **announcements**: Messages posted by admins or lecturers.  
- **alumni**: Graduation and post-campus info for former students.

### SQL Schema (PostgreSQL)

```sql
-- 1. Users
drop table if exists grades, enrollments, schedules, courses, semesters, alumni, announcements, students, lecturers, admins, users cascade;
create table users (
  id               serial    primary key,
  email            varchar(255) not null unique,
  password_hash    varchar(255) not null,
  role             varchar(50)  not null,
  created_at       timestamp    default now(),
  updated_at       timestamp    default now()
);

-- 2. Role-specific tables
create table students (
  id               int references users(id) on delete cascade,
  student_number   varchar(50) not null unique,
  full_name        varchar(255) not null,
  date_of_birth    date,
  major            varchar(100),
  primary key (id)
);

create table lecturers (
  id               int references users(id) on delete cascade,
  lecturer_number  varchar(50) not null unique,
  full_name        varchar(255) not null,
  department       varchar(100),
  primary key (id)
);

create table admins (
  id               int references users(id) on delete cascade,
  admin_number     varchar(50) not null unique,
  full_name        varchar(255) not null,
  primary key (id)
);

-- 3. Academic Tables
create table semesters (
  id               serial    primary key,
  year             int       not null,
  term             varchar(20) not null,
  start_date       date      not null,
  end_date         date      not null
);

create table courses (
  id               serial    primary key,
  code             varchar(20) not null unique,
  name             varchar(255) not null,
  description      text,
  credits          int        not null,
  semester_id      int        references semesters(id)
);

create table schedules (
  id               serial    primary key,
  course_id        int        references courses(id),
  lecturer_id      int        references lecturers(id),
  room             varchar(100),
  day_of_week      varchar(10),
  start_time       time,
  end_time         time
);

create table enrollments (
  id               serial    primary key,
  student_id       int        references students(id),
  course_id        int        references courses(id),
  enrolled_at      timestamp  default now(),
  unique(student_id, course_id)
);

create table grades (
  id               serial    primary key,
  enrollment_id    int        references enrollments(id) unique,
  grade_value      varchar(5) -- e.g., A, B+, 3.75
);

-- 4. Other Tables
create table announcements (
  id               serial    primary key,
  title            varchar(255) not null,
  content          text      not null,
  posted_by        int       references users(id),
  posted_at        timestamp default now()
);

create table alumni (
  id               serial    primary key,
  student_id       int       references students(id) unique,
  graduation_date  date,
  current_status   text
);
```  

## 4. API Design and Endpoints

We use a RESTful design under `app/api/`. Key endpoints include:

- **Authentication** (`/api/auth/...`)  
  - Sign up, sign in, sign out, session check  
  - Extended for RBAC in `lib/auth.ts`

- **Users & Roles** (`/api/users`)  
  - Get or update profile  
  - List users (admin only)

- **Students** (`/api/students`)  
  - CRUD student records  
  - Fetch student-specific data (e.g., KRS, transcripts)

- **Lecturers** (`/api/lecturers`)  
  - CRUD lecturer records  
  - Fetch teaching schedules

- **Courses & Semesters** (`/api/courses`, `/api/semesters`)  
  - List or create courses and semesters

- **Schedules** (`/api/schedules`)  
  - Read/write schedules for courses

- **Enrollments (KRS)** (`/api/enrollments`)  
  - Students enroll or drop courses  
  - Server-side validation for prerequisites and credit limits

- **Grades** (`/api/grades`)  
  - Lecturers assign or update grades

- **Announcements** (`/api/announcements`)  
  - Post, list, or delete campus announcements

- **Chatbot** (`/api/chatbot`)  
  - Proxy requests to an external AI service for student queries

Each endpoint uses Next.js server actions or route handlers, and returns JSON responses with clear status codes and messages.

## 5. Hosting Solutions

**Cloud Provider**  
- **Frontend/Backend**: Vercel (ideal for Next.js), or AWS Elastic Container Service (ECS) with Fargate for containers.  
- **Database**: AWS RDS for PostgreSQL or Google Cloud SQL.

**Benefits**  
- **Reliability**: Managed services offer automatic failover and backups.  
- **Scalability**: Auto-scaling containers or serverless functions handle traffic spikes.  
- **Cost-effectiveness**: Pay-as-you-go pricing, combined with rightsizing of resources.

## 6. Infrastructure Components

- **Load Balancer**: AWS Application Load Balancer (or Vercel’s built-in) distributes traffic across instances.  
- **Caching**: Redis (hosted via AWS ElastiCache) for session storage, rate limiting, and query caching.  
- **CDN**: Vercel CDN or Cloudflare for static assets (JS, CSS, images), reducing latency worldwide.  
- **Container Registry**: Docker Hub or AWS ECR for storing Docker images.  

These elements work together to ensure fast, reliable responses. For example, static assets served from a CDN, authenticated requests load-balance to healthy containers, and repeated database queries are cached in Redis.

## 7. Security Measures

- **Authentication & Authorization**  
  - Better Auth for secure login flows.  
  - Role-Based Access Control (RBAC) in middleware (`lib/auth.ts`) to guard pages and API routes.

- **Data Encryption**  
  - TLS/HTTPS for all traffic.  
  - At-rest encryption for the database via the cloud provider.

- **Input Validation & Sanitization**  
  - Server-side checks on all form data (e.g., KRS submissions, grade inputs).  
  - Use libraries like Zod or Joi for schema validation.

- **Environment Variables**  
  - Secrets (DB credentials, API keys) stored in a secure vault or environment settings on Vercel/AWS.

- **Web Security Best Practices**  
  - CSRF protection on forms, secure cookies, Content Security Policy (CSP), and regular dependency audits.

## 8. Monitoring and Maintenance

**Monitoring Tools**  
- **Logging**: Winston or Pino for structured server logs.  
- **Application Performance**: Sentry or LogRocket for error tracking and performance metrics.  
- **Infrastructure Monitoring**: AWS CloudWatch or Datadog for CPU, memory, and network usage.

**Maintenance Strategies**  
- **Automated Backups**: Daily database snapshots with point-in-time recovery.  
- **Health Checks**: Container health endpoints for automatic restarts.  
- **Database Migrations**: Versioned migrations via Drizzle ORM.  
- **CI/CD Pipeline**: GitHub Actions for running tests, linting, and deploying to staging or production.

## 9. Conclusion and Overall Backend Summary

The "Akademik-Connect" backend provides a solid, scalable foundation for a university academic information system. Key strengths include:
- A modular, type-safe Next.js + TypeScript architecture.  
- A robust PostgreSQL schema managed with Drizzle ORM.  
- Clear separation of roles and portals via route groups and RBAC.  
- Docker-based environment for consistent development and deployment.  
- Enterprise-ready hosting, caching, and security practices.

Together, these components ensure that the system is reliable, performant, and easy to extend as new academic features are added. By following the patterns and structures laid out here, developers and administrators can confidently build and maintain a comprehensive campus information portal.