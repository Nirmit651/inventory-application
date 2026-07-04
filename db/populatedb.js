// 1. Import PostgreSQL tools
const { Client } = require("pg");

// 2. Get the database URL from the terminal command
const connectionString = process.argv[2];

const client = new Client({
  connectionString: connectionString,
});

// 3. Write SQL commands as a big string
const SQL = `
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  description TEXT
);

CREATE TABLE items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(255),
  price NUMERIC(10, 2) NOT NULL,
  stock INTEGER NOT NULL,
  unit VARCHAR(100),
  description TEXT,
  category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE
);

INSERT INTO categories (name, description)
VALUES
  ('Beverages', 'Drinks like water, juice, soda, and coffee.'),
  ('Dairy', 'Milk, cheese, yogurt, butter, and other dairy products.'),
  ('Meat & Seafood', 'Fresh and packaged meat and seafood.'),
  ('Produce', 'Fresh fruits and vegetables.');

INSERT INTO items (name, brand, price, stock, unit, description, category_id)
VALUES
  ('Orange Juice', 'Tropicana', 4.99, 20, '52 oz', 'Fresh orange juice.', 1),
  ('Whole Milk', 'Horizon Organic', 5.49, 15, '1 gallon', 'Organic whole milk.', 2),
  ('Chicken Breast', 'Perdue', 8.99, 12, '1 lb', 'Boneless skinless chicken breast.', 3),
  ('Bananas', 'Dole', 0.79, 50, '1 lb', 'Fresh bananas.', 4);
`;

// 4. Connect, run SQL, disconnect
async function main() {
  console.log("Seeding database...");

  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log("Done.");
}

main();