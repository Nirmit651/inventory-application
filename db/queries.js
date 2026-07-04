const pool = require("./pool");

async function getAllProducts() {
  const { rows } = await pool.query(`
    SELECT items.*, categories.name AS category_name
    FROM items
    JOIN categories ON items.category_id = categories.id;
    `);
  return rows;
}

async function getAllCategories() {
    const {rows} = await pool.query(`
        SELECT * FROM categories`)

    return rows;
}

async function getItemById(id) {
    const {rows} = await pool.query(`SELECT * FROM items
        WHERE items.id = ($1)`, [id])

    return rows[0]
}

async function getCategoryById(id) {
    const {rows} = await pool.query(`SELECT * FROM categories
        WHERE categories.id = ($1)`, [id])

    return rows[0]
}

async function createProduct({ name, brand, price, stock, unit, description, category_id }) {
    await pool.query(
    `
      INSERT INTO items (name, brand, price, stock, unit, description, category_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `,
    [name, brand, price, stock, unit, description, category_id],
  );
}

async function createCategory({ name, description }) {
    await pool.query(
        `INSERT INTO categories (name, description) VALUES ($1, $2)`,
        [name, description ?? null]
    )
}

async function updateItem(id, { name, brand, price, stock, unit, description, category_id }) {
  await pool.query(
    `
      UPDATE items
      SET
        name = COALESCE($2, name),
        brand = COALESCE($3, brand),
        price = COALESCE($4, price),
        stock = COALESCE($5, stock),
        unit = COALESCE($6, unit),
        description = COALESCE($7, description),
        category_id = COALESCE($8, category_id)
      WHERE id = $1
    `,
    [id, name ?? null, brand ?? null, price ?? null, stock ?? null, unit ?? null, description ?? null, category_id ?? null],
  );
}

async function deleteItem(id) {
    await pool.query(`
        DELETE FROM items WHERE items.id = $1`, [id])
}

async function getByCategory(category) {
    const {rows} = await pool.query(`SELECT * FROM categories WHERE categories.name = $1`, [category])
    return rows;
}


module.exports = {
    getAllProducts,
    getAllCategories,
    getItemById,
    getCategoryById,
    createProduct,
    createCategory,
    updateItem,
    deleteItem,
    getByCategory
};
