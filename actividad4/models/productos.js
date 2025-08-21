const pool = require('../db');

// Modelo de Producto
const Producto = {
  async getAll() {
    const res = await pool.query('SELECT * FROM productos');
    return res.rows;
  },
  async create({ nombre, descripcion, precio, stock }) {
    const res = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, descripcion, precio, stock]
    );
    return res.rows[0];
  },
};

module.exports = Producto;
