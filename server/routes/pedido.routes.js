const express = require('express');
const router = express.Router();

const {
  obtenerPedidosController,
  obtenerPedidoController,
  crearPedidoController,
  actualizarPedidoController,
  eliminarPedidoController,
  obtenerProductosPorPedidoController,
} = require('../controllers/pedido.controller');

router.get('/', obtenerPedidosController);
router.post('/', crearPedidoController);
router.get('/:cod_pedido/productos', obtenerProductosPorPedidoController);
router.get('/:cod_pedido', obtenerPedidoController);
router.put('/:cod_pedido', actualizarPedidoController);
router.delete('/:cod_pedido', eliminarPedidoController);

module.exports = router;
