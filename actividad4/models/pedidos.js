const pool = require('../db');

// Modelo de Pedido
const Pedido = {
  async getByUser(userId) {
    const res = await pool.query('SELECT * FROM pedidos WHERE usuario_id = $1 ORDER BY fecha DESC', [userId]);
    return res.rows;
  },
  async create({ usuario_id, productos, estado, fecha }) {
    const res = await pool.query(
      'INSERT INTO pedidos (usuario_id, productos, estado, fecha) VALUES ($1, $2, $3, $4) RETURNING *',
      [usuario_id, JSON.stringify(productos), estado, fecha]
    );
    return res.rows[0];
  },
};

module.exports = Pedido;
