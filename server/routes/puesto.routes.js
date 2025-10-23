const express = require('express');
const router = express.Router();

const {
  obtenerPuestosController,
  obtenerPuestoController,
  crearPuestoController,
  actualizarPuestoController,
  eliminarPuestoController,
  obtenerPedidosPorPuestoController,
  obtenerProductosPorPuestoController,
  obtenerEmpleadosPorPuestoController,
} = require('../controllers/puesto.controller');

router.get('/', obtenerPuestosController);
router.post('/', crearPuestoController);
router.get('/:nropuesto/pedidos', obtenerPedidosPorPuestoController);
router.get('/:nropuesto/productos', obtenerProductosPorPuestoController);
router.get('/:nropuesto/empleados', obtenerEmpleadosPorPuestoController);
router.get('/:nropuesto', obtenerPuestoController);
router.put('/:nropuesto', actualizarPuestoController);
router.delete('/:nropuesto', eliminarPuestoController);

module.exports = router;
