const express = require('express');
const router = express.Router();
const Producto = require('../models/productos');

// GET /api/productos
router.get('/', async (req, res) => {
  const productos = await Producto.getAll();
  res.json(productos);
});

// POST /api/productos
router.post('/', async (req, res) => {
  const nuevo = await Producto.create(req.body);
  res.json(nuevo);
});

module.exports = router;
