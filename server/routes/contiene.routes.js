const express = require('express');
const router = express.Router();

const {
  obtenerContieneController,
  obtenerContienePorIdController,
  crearContieneController,
  actualizarContieneController,
  eliminarContieneController,
} = require('../controllers/contiene.controller');

router.get('/', obtenerContieneController);
router.post('/', crearContieneController);
router.get('/:cod_producto/:cod_pedido', obtenerContienePorIdController);
router.put('/:cod_producto/:cod_pedido', actualizarContieneController);
router.delete('/:cod_producto/:cod_pedido', eliminarContieneController);

module.exports = router;
