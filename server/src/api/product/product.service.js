import pool from '../../../db/db.config.js'

export async function getAllProducts() {
    const [rows] = await pool.query(
        `SELECT p.id, p.name, p.description, p.price, p.image,
                c.name AS category
         FROM products p
         JOIN categories c ON c.id = p.category_id
         ORDER BY p.id`
    )

    return rows
}

export async function getAllCategories() {
    const [rows] = await pool.query(
        'SELECT id, name, icon FROM categories ORDER BY id'
    )

    return rows
}

export async function getProductById(id) {
    const [rows] = await pool.query(
        `SELECT p.id, p.name, p.description, p.price, p.image,
                c.name AS category
         FROM products p
         JOIN categories c ON c.id = p.category_id
         WHERE p.id = ?`,
        [id]
    )

    return rows[0]
}