## Hilltop Lodge Parking

Hilltop Lodge Parking is a production-ready Node.js/Express application for managing airport parking bookings.  
It powers a full booking flow for Hilltop Lodge, including quote generation, Stripe-powered payments, customer dashboards, and an admin-style API for managing car parks, pricing and discounts.

---

## Tech Stack

- **Runtime**: Node.js (ES modules)
- **Web framework**: Express 5
- **Views**: EJS + `express-ejs-layouts`
- **Database**: PostgreSQL with Sequelize ORM
- **Auth & sessions**: `express-session` with `connect-pg-simple`, `bcrypt`
- **Payments**: Stripe Checkout
- **Styling**: Tailwind CSS, custom CSS (minified via PostCSS/CSSNano)
- **Build tooling**: Tailwind CLI, Terser, PostCSS

---

## Project Structure

High-level layout:

- **`server.js`** – entrypoint; loads environment, connects to Postgres via Sequelize, starts the HTTP server.
- **`app.js`** – Express app configuration (middleware, views, static assets, routes).
- **`config/config.cjs`** – Sequelize CLI configuration; loads env vars and configures `DATABASE_URL`.
- **`src/models/`** – Sequelize models (bookings, car parks, users, prices, rate bands, discount codes, etc.).
- **`src/migrations/` / `src/seeders/`** – database migrations and seed data (e.g. first user).
- **`src/routes/web/`** – public website & customer dashboard routes (booking flow, login, account).
- **`src/routes/api/`** – JSON API endpoints for bookings, prices, car parks, suppliers, etc.
- **`src/controllers/`** – controllers backing the API.
- **`src/services/`** – business logic layer (quotes, email, Stripe, booking lifecycle, user updates).
- **`src/middleware/`** – validation, auth guards, error handling, cache control.
- **`src/views/`** – EJS templates for pages (homepage, quote results, booking steps, dashboard).
- **`src/public/`** – static assets (CSS, JS, fonts, images).

---

## Prerequisites

- **Node.js**: v18+ (recommended)  
- **PostgreSQL**: running instance with network access  
- **Stripe account**: for checkout sessions (test mode is fine in development)

---

## Environment Configuration

The app supports separate env files for development and production:

- **`.env`** – used when `NODE_ENV` is **not** `"production"`.
- **`.env.production`** – used when `NODE_ENV === "production"`.

`server.js` will automatically load the appropriate file.  
`config/config.cjs` also loads env vars for the Sequelize CLI.

Required (or commonly used) environment variables:

- **Core**
  - `NODE_ENV` – `"development"` or `"production"`.
  - `PORT` – port the Express app will listen on (default: `3000`).
  - `BASE_URL` – externally accessible base URL (e.g. `https://hilltoplodgeparking.com`), used for Stripe redirect URLs.

- **Database**
  - `DATABASE_URL` – Postgres connection string, e.g.  
    `postgres://user:password@localhost:5432/hilltop_lodge`

- **Stripe**
  - `STRIPE_SECRET_KEY` – secret API key.
  - `STRIPE_PUBLISHABLE_KEY` – publishable key for client-side usage.

- **Email**
  - Typical NodeMailer settings, e.g.:
    - `SMTP_HOST`
    - `SMTP_PORT`
    - `SMTP_USER`
    - `SMTP_PASSWORD`
    - `SMTP_FROM` – default “from” address

- **Sessions**
  - `SESSION_SECRET` – secret used by `express-session`.

- **Misc**
  - `TAWK_POPUP_DELAY` – delay (ms) before showing the Tawk support popup widget.

You can keep a local `.env.example` file (not committed by default) mirroring the keys above for convenience.

---

## Installation

Clone the repository and install dependencies:

```bash
git clone <your-github-url>.git
cd hilltop_lodge
npm install
```

Set up your `.env` (and optionally `.env.production`) with the variables described above.

---

## Database Migrations & Seed Data

This project uses Sequelize and the Sequelize CLI, wired via `config/config.cjs`.

- **Run migrations** (uses `NODE_ENV=production` in the existing script, so ensure `DATABASE_URL` points to the right DB):

```bash
npm run migrate
```

- **Rollback last migration**:

```bash
npm run migrate:undo
```

- **Run all seeders**:

```bash
npm run seed
```

- **Undo all seeders**:

```bash
npm run seed:undo
```

If you want a separate development database, point `DATABASE_URL` at that instance before running these scripts.

---

## Running the App

### Development

In development you’ll typically want hot-reload for the server and a Tailwind watcher for CSS:

```bash
# Start Express with nodemon
npm run start:server

# In another terminal: watch Tailwind CSS
npm run build:css
```

Or run both together using the `dev` script:

```bash
npm run dev
```

By default the app will be available at `http://127.0.0.1:3000` (see `HOST` in `server.js`).

### Production

Build assets, run migrations, and start (or restart) the PM2 process:

```bash
npm run build
npm run migrate
NODE_ENV=production PORT=3000 pm2 start ecosystem.config.cjs
```

There is also a convenience script intended for deployment on the live server:

```bash
npm run deploy
```

This does: `git pull`, `npm install`, `npm run build`, `npm run migrate`, then `pm2 restart hilltop`.

---

## Key Features

- **Quote flow**
  - Homepage quote form with validation (`getQuoteInputValidator`).
  - Quote calculation via services in `src/services/` and persisted quote details.
  - Quote results page with dynamic pricing and discount code handling.

- **Full booking flow**
  - Multi-step booking: quote → booking details → personal details → travel details → payment.
  - Data persisted via Sequelize models (`booking`, `carpark`, `price`, `rateband`, `discountcode`, etc.).
  - Validation at each step using Joi-backed middleware.

- **Payments**
  - Stripe Checkout integration with server-side session creation.
  - Success/cancel routes, booking finalisation and metadata persistence.

- **Customer dashboard**
  - Login/logout with bcrypt-hashed passwords.
  - Dashboard overview of future/past bookings, with “needs attention” flags for missing flight info.
  - Booking edit flow and account details management.

- **Admin-style APIs**
  - JSON APIs for car parks, rates, prices, discount codes, suppliers and users (routes under `src/routes/api/`).

- **Email notifications**
  - Contact form submissions sent to a site email.
  - Booking and account related emails via `emailService`.

---

## Scripts Reference

From `package.json`:

- **`npm start`** – run the server once (no hot reload).
- **`npm run start:server`** – run the server with nodemon.
- **`npm run dev`** – run server & Tailwind watcher concurrently.
- **`npm run build:css`** – build Tailwind CSS (watch mode).
- **`npm run build:css:prod`** – build & minify Tailwind CSS, then minify custom CSS.
- **`npm run build:js`** – minify JS assets with Terser.
- **`npm run build`** – full production asset build (CSS + JS).
- **`npm run migrate` / `migrate:undo` / `seed` / `seed:undo`** – database migrations & seeders.
- **`npm run deploy`** – helper script for production deployment with PM2.

---

## Development Notes

- **Coding style**: ESLint and Prettier are configured; you can wire them into your editor or add custom `lint`/`format` scripts.
- **Static assets**: source CSS lives under `src/views/css/`, compiled output goes to `src/public/css/`. Main JS files live in `src/public/js/` and are minified into `*.min.js`.
- **Environment-specific behaviour**: several routes and middleware adjust behaviour (e.g. cookies, stylesheets) based on `NODE_ENV`.

---

## Security & Production Considerations

- Make sure `SESSION_SECRET`, `DATABASE_URL`, and Stripe keys are **never committed** to version control.
- In production, `config/config.cjs` is configured to **require SSL** for Postgres connections.
- Ensure HTTPS is enforced at the proxy/load-balancer layer so that cookies marked `secure` work correctly.

---

## License

This project is licensed under the **ISC License** (see `package.json`). You can adjust the license if you prefer a different open-source model.


