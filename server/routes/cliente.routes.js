const express = require('express');
const router = express.Router();

const {
  obtenerClientesController,
  obtenerClienteController,
  crearClienteController,
  actualizarClienteController,
  eliminarClienteController,
  obtenerPedidosPorClienteController,
} = require('../controllers/cliente.controller');

router.get('/', obtenerClientesController);
router.post('/', crearClienteController);
router.get('/:ci_cliente/pedidos', obtenerPedidosPorClienteController);
router.get('/:ci_cliente', obtenerClienteController);
router.put('/:ci_cliente', actualizarClienteController);
router.delete('/:ci_cliente', eliminarClienteController);

module.exports = router;
