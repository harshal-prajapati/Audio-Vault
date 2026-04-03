# Student Job & Internship Management Platform

    This repository contains the frontend for the Student Job & Internship Management Platform built with React (Vite + TypeScript), Tailwind CSS, react-i18next and related tooling.

    This README explains how to run the project locally, build for production, and how to connect a backend API (overview + recommended env variables). It also includes common troubleshooting tips and demo credentials used by the UI.

    --- 
    ## Prerequisites

    - Node.js >= 18 (LTS recommended)
    - npm (comes with Node) or yarn / pnpm
    - Git (to clone the repo)
    - (Optional) If you plan to run the backend: MongoDB instance (local or cloud), and Node.js for the server

    ---
    ## Quick start (frontend)

    1. Clone the repository:
       ```bash
       git clone <repository-url>
       cd student-job-internship-management-platform
       ```

    2. Install dependencies:
       ```bash
       npm install
       # or
       # yarn
       # pnpm install
       ```

    3. Start the dev server:
       ```bash
       npm run dev
       ```
       This runs Vite dev server (default port 5173). Open http://localhost:5173 in your browser.

    4. Build for production:
       ```bash
       npm run build
       ```
       The optimized build will be placed in `dist/`.

    5. Preview the production build locally:
       ```bash
       npm run preview
       ```
       (This serves the build similar to a static server.)

    6. Lint:
       ```bash
       npm run lint
       ```

    ---
    ## Where to change API base URL (frontend -> backend)

    - Vite uses environment variables that start with `VITE_`.
    - By default the frontend runs without a backend (uses mock data). To connect to a backend create a `.env` file at the project root and add:

      ```
      VITE_API_BASE_URL=http://localhost:4000/api
      ```

    - In components/services you can access it as:
      ```ts
      const API_BASE = import.meta.env.VITE_API_BASE_URL;
      ```

    - If you add axios instances or services, point them to this variable.

    ---
    ## Demo accounts (used by UI mock flows)

    The UI includes demo account quick-fill buttons for local testing:
    - Student: student@demo.com / demo123
    - Recruiter: recruiter@demo.com / demo123

    These are front-end demo credentials and will only log you in locally when the UI uses its mock authentication.

    ---
    ## Backend (recommended minimal setup)

    This project is the frontend only (no backend files included here). A production-ready backend must implement:
    - Node.js + Express (REST API)
    - MongoDB (Mongoose) with schemas for Users, Jobs, Applications, Tasks, Messages, Notifications, etc.
    - Authentication (JWT access & refresh tokens), bcryptjs for password hashing
    - Role-Based Access Control for the three roles: student, recruiter, admin
    - Input validation and centralized error handling
    - CORS and security middlewares (helmet, rate limiting in prod)

    Typical .env fields for the backend:
    ```
    PORT=4000
    MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/mydb
    JWT_ACCESS_SECRET=your_access_secret
    JWT_REFRESH_SECRET=your_refresh_secret
    JWT_ACCESS_EXPIRES=15m
    JWT_REFRESH_EXPIRES=7d
    CLIENT_URL=http://localhost:5173
    ```
    - Replace values with secure secrets for production.
    - The frontend's VITE_API_BASE_URL should point to the backend's base API URL.

    Example backend quick-start (high level):
    1. Create backend folder (separate repo or folder).
    2. Implement Express server with /auth, /users, /jobs, /applications, /tasks endpoints.
    3. Connect to MongoDB using MONGO_URI.
    4. Seed admin, demo users & sample job postings (optional script).
    5. Start server and test CORS, authentication flows.

    ---
    ## Environment and Localization

    - The frontend ships with react-i18next and JSON translation files:
      - English: `src/i18n/locales/en.json`
      - Amharic: `src/i18n/locales/am.json`
      - Afaan Oromo: `src/i18n/locales/or.json`
    - Language switcher is included in the header; user language preference can be persisted on the backend or in localStorage if desired.

    ---
    ## Tailwind & PostCSS

    - Tailwind is configured in `tailwind.config.cjs`. If utility classes do not appear, ensure the `content` paths include your files (already set).
    - If you change Tailwind config, restart the dev server.

    ---
    ## Common troubleshooting

    - "Module not found" or unresolved import:
      - Ensure you installed all dependencies (`npm install`).
      - If you add new files, check import paths and extensions `.tsx`/`.ts`.
    - ESM / CJS issues while building:
      - Vite expects ESM packages; follow plugin docs for complex integrations.
    - Tailwind utilities not applied:
      - Confirm `@tailwind` directives in `styles.css` and that `tailwind.config.cjs` content paths include your source files.
    - CORS errors when connecting to backend:
      - Set `CLIENT_URL` (frontend origin) in backend CORS config and ensure backend allows that origin.
    - i18n not switching:
      - Ensure i18n initialization is imported at app root (`src/i18n/index.ts` is already imported in App).

    ---
    ## Notes for production

    - Use secure environment variables and secrets (do not commit them).
    - Serve static build (`dist/`) behind a CDN or a static file server (Nginx, Netlify, Vercel).
    - Backend should enforce RBAC, validate all inputs, and use HTTPS.
    - Add monitoring / error reporting (Sentry or similar) for production.

    ---
    ## Useful commands summary

    - Install: `npm install`
    - Dev: `npm run dev`
    - Build: `npm run build`
    - Preview build: `npm run preview`
    - Lint: `npm run lint`

    ---
    If you want, I can:
    - add a minimal example backend scaffold (Express + Mongoose) with the required ENV and seed data, or
    - add a Vite environment example file `.env.example`,
    - or add scripts to proxy API requests for local development.
    Tell me which of these you'd like next.