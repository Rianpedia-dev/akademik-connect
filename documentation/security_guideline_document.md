# Security Guidelines for Akademik-Connect

This document provides a comprehensive set of security best practices tailored for the Akademik-Connect starter template. It applies the core security principles of secure design, least privilege, defense in depth, and secure defaults to help you build a robust, resilient university academic information system.

## 1. Security by Design
- Embed security considerations at every phase: design, implementation, testing, and deployment.  
- Automate security checks where possible (linting, SAST, SCA).  
- Maintain a threat model that covers user roles (students, lecturers, admins, alumni), data flows, and external integrations (e.g., AI chatbot, email service).

## 2. Authentication & Role-Based Access Control (RBAC)
- **Strong Authentication**: Continue using Better Auth, but extend it with:
  - Password complexity rules (min. length 12, mixed case, numbers, symbols).  
  - Argon2 or bcrypt hashing with per-user salts.  
  - Account lockout or progressive delays after multiple failed logins.
- **JWT / Session Security**:
  - Use signed JWTs (e.g., HS256 or RS256) with short-lived access tokens and rotating refresh tokens.  
  - Validate `alg` header, `iss`, `exp`, and `aud` on every request.  
  - Store refresh tokens in secure, HttpOnly, SameSite cookies.
- **Role Enforcement**:
  - Define roles (`student`, `lecturer`, `admin`, `alumni`) centrally in `lib/auth.ts` or middleware.  
  - Protect every page and API route via server-side guards: verify role before granting access.  
  - Deny by default and grant permissions explicitly per route or server action.
- **Multi-Factor Authentication (MFA)**:
  - Offer MFA for admin and lecturer accounts using TOTP (e.g., Google Authenticator) or SMS/Email OTP.

## 3. Input Handling & Output Encoding
- **Server-Side Validation**:
  - Enforce validation schemas (e.g., Zod) for all JSON and form inputs.  
  - Validate at both API route and server action boundaries.
- **Prevent Injection**:
  - Use Drizzle ORM’s parameterized queries exclusively—never interpolate user input into SQL strings.  
  - Sanitize any dynamic SQL if raw queries are needed (use pg-format or equivalent).
- **XSS Mitigation**:
  - Escape or encode all user-supplied text before rendering.  
  - Use React’s built-in automatic escaping; avoid `dangerouslySetInnerHTML`.  
  - Define and enforce a strict Content Security Policy (CSP) in `next.config.js`.
- **URL Redirects**:
  - Allow-list redirection targets when implementing login redirects.  
  - Reject or sanitize any untrusted `next` or `redirect` parameter.
- **File Uploads** (if added):
  - Restrict file types and sizes.  
  - Store outside the webroot or in a dedicated object store with strict permissions.  
  - Scan uploads for malware.

## 4. Data Protection & Privacy
- **Encryption in Transit & At Rest**:
  - Enforce HTTPS (TLS 1.2+ with strong cipher suites) globally.  
  - Enable database encryption (e.g., AWS RDS encryption) and full-disk encryption on servers.
- **Sensitive Data Handling**:
  - Never log plain passwords, tokens, or PII (names, birth dates, student IDs).  
  - Use a secrets manager (AWS Secrets Manager, HashiCorp Vault) for DB credentials, API keys.
- **Data Minimization**:
  - Return only needed fields in API responses.  
  - Mask or redact sensitive fields when logging or exporting data.
- **GDPR/CCPA Compliance**:
  - Maintain consent records for PII.  
  - Provide data export and deletion endpoints for users.

## 5. API & Service Security
- **HTTPS Everywhere**: Redirect HTTP to HTTPS and set HSTS (`Strict-Transport-Security` header).  
- **Rate Limiting & Throttling**:
  - Implement rate limits per IP and per user on auth endpoints and critical APIs.  
  - Use a library like `express-rate-limit` or Next.js middleware integrated with Redis.
- **CORS Configuration**:
  - Restrict `Access-Control-Allow-Origin` to approved front-end domains.  
  - Avoid wildcard (`*`) in production.
- **API Versioning**:
  - Version your routes (e.g., `/api/v1/krs`) to enable safe evolution.
- **Least Privilege on Service Accounts**:
  - Database user only has permissions on its schema and tables.  
  - External service credentials scoped to required actions (mail send, file store, etc.).

## 6. Web Application Security Hygiene
- **Security Headers**:
  - Content-Security-Policy: disallow inline scripts and styles, restrict external resources.  
  - X-Frame-Options: `DENY` or `SAMEORIGIN`.  
  - X-Content-Type-Options: `nosniff`.  
  - Referrer-Policy: `no-referrer-when-downgrade` or stricter.
- **CSRF Protection**:
  - Use anti-CSRF tokens (e.g., `next-csrf`) on all POST/PUT/DELETE forms.  
  - Ensure SameSite=Strict or Lax for authentication cookies.
- **Secure Cookies**:
  - `HttpOnly`, `Secure`, `SameSite=Strict` (or Lax for cross-site workflows).  
  - Limit path scope to `/api` where possible.
- **Subresource Integrity (SRI)**:
  - Add integrity checks for any third-party scripts or styles loaded from CDNs.

## 7. Infrastructure & Configuration Management
- **Hardened Server Configurations**:
  - Disable unused ports and services.  
  - Automate OS patching and container image updates.
- **Environment Segregation**:
  - Use separate accounts/environments for dev, staging, and production.  
  - Enforce stricter logging and monitoring only in non-prod.
- **Disable Debug Features**:
  - Turn off Next.js’s `debug` and `buildIndicator` in production.  
  - Remove stack traces from error pages (use custom 500/404 pages).
- **Backup & Recovery**:
  - Automate daily encrypted database backups and periodic restore drills.

## 8. Dependency Management
- **Secure Dependencies**:
  - Vet third-party packages (shadcn/ui, Drizzle ORM, Better Auth) for active maintenance and CVE history.  
  - Use `npm audit` or SCA tools (Dependabot, Snyk) to identify vulnerabilities.
- **Lockfiles**:
  - Commit `package-lock.json` or `yarn.lock` to ensure reproducible builds.
- **Minimize Footprint**:
  - Only install required packages; remove unused dependencies regularly.

## 9. Continuous Testing & Monitoring
- **Automated Testing**:
  - **Unit Tests** for business logic (GPA calculations, enrollment rules).  
  - **Integration Tests** for API endpoints and DB interactions.  
  - **E2E Tests** (Cypress or Playwright) for critical user flows (sign-up, KRS, grade submission).
- **CI/CD Security Gates**:
  - Fail builds on linting errors, high-severity vulnerabilities, or failed tests.  
  - Automate container image scanning before deployment.
- **Logging & Alerting**:
  - Capture authentication events, API errors, and resource usage anomalies.  
  - Integrate with a SIEM or alerting service (Datadog, Splunk) for real-time alerts.

## 10. Conclusion
By following these guidelines—grounded in secure defaults, defense in depth, and least privilege—you will harden the Akademik-Connect template into a secure, maintainable, and compliant academic information system. Security is an ongoing process: regularly review, test, and update controls as your application and threat landscape evolve.