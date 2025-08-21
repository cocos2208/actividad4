const express = require('express');
const router = express.Router();
const Pedido = require('../models/pedidos');

// GET /api/pedidos/:usuario_id
router.get('/:usuario_id', async (req, res) => {
  const pedidos = await Pedido.getByUser(req.params.usuario_id);
  res.json(pedidos);
});

// POST /api/pedidos
router.post('/', async (req, res) => {
  const nuevo = await Pedido.create(req.body);
  res.json(nuevo);
});

module.exports = router;
