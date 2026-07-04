# Grocery Inventory Application

A Node.js inventory app built for The Odin Project. It uses Express, EJS, and PostgreSQL to manage grocery products and categories through a server-rendered web interface.

The current UI uses a Frutiger Aero inspired grocery catalog style with glossy blue navigation, glassy panels, bright aqua gradients, and fresh green accents.

## Features

- View all products in a grocery catalog
- View all categories
- Create products with validation
- Assign products to categories
- Update existing product details
- Delete products
- Seed a local PostgreSQL database with sample grocery data
- Restart the dev server automatically with Nodemon

## Tech Stack

- Node.js
- Express
- EJS
- PostgreSQL
- pg
- express-validator
- Nodemon

## Project Structure

```text
app.js                 Express app entry point
controllers/           Route handler logic
db/                    Database pool, queries, and seed script
public/                Static CSS
routes/                Express routers
views/                 EJS templates
```

## Setup

Install dependencies:

```bash
npm install
```

Create a local PostgreSQL database. By default, the app looks for:

```text
inventory_application
```

You can also configure the database with environment variables:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/inventory_application
```

Or with individual PostgreSQL variables:

```bash
PGHOST=localhost
PGUSER=your_user
PGPASSWORD=your_password
PGDATABASE=inventory_application
PGPORT=5432
```

Seed the database:

```bash
node db/populatedb.js "postgresql://user:password@localhost:5432/inventory_application"
```

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3002
```

## Main Routes

- `/` - Home page
- `/products` - Product catalog
- `/products/createProduct` - Create product form
- `/products/:id/update` - Update product form
- `/categories` - Category catalog

## Notes

- Product form field names are tied to controller logic, so keep names like `name`, `brand`, `price`, `stock`, `unit`, `description`, and `category_id` unchanged.
- The database schema is defined in `db/populatedb.js`.
- Static styles are served from `public/styles.css`.
