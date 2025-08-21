const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgre', // Cambia por tu usuario
  host: 'localhost',
  database: 'pedidos_app', // Cambia por tu base de datos
  password: 'Toya2208', // Cambia por tu contraseña
  port: 5432,
});

module.exports = pool;
