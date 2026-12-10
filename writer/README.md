# Writer — Next.js conversion

This project is a Next.js App Router conversion of the supplied Laravel 11 + Inertia + React writing application.

## Included features

- Public landing page with featured published writings
- Public Explore page with pagination
- Public reading page by slug
- Registration, login and logout
- Signed, HTTP-only cookie session
- Authenticated dashboard and writing statistics
- Create, edit, publish, unpublish and delete writings
- Tiptap rich-text editor with formatting, lists, alignment and links
- Profile name/email editing
- Sanitized HTML rendering for published writing content\n- Ownership checks on writing mutations
- PostgreSQL persistence through Prisma

## Requirements

- Node.js 20+
- PostgreSQL 14+

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set a real PostgreSQL connection string and a long random `AUTH_SECRET`.

3. Generate Prisma Client and create the schema:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000.

## Important conversion notes

- This is a full-stack Next.js rewrite; Laravel and Inertia are no longer runtime dependencies.
- The database schema is represented in `prisma/schema.prisma`. The original Laravel database is not automatically migrated by this conversion. Back up the original database, then migrate/import its users and writings into the Prisma schema before switching production traffic.
- Password hashes from Laravel's bcrypt-based `Hash::make` can generally be verified by bcryptjs. Test a sample account before production migration.
- The original Laravel project had a public home page, explore page, public reading, authentication, dashboard, writing CRUD, publishing, and profile update. These have been recreated.
- Password-confirmation checks, email uniqueness, writing validation and per-user ownership checks are implemented. Add rate limiting, email verification, password reset, CSRF/security review, and automated tests before production deployment.
- The supplied source did not include a complete tests suite, production database dump, or all deployment secrets.
- For production, use a managed PostgreSQL database, set `AUTH_SECRET` securely, set `NEXT_PUBLIC_APP_URL`, enable HTTPS, and configure backups.
