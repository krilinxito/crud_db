const express = require('express');
const router = express.Router();

const {
  obtenerExpendeController,
  obtenerExpendePorIdController,
  crearExpendeController,
  actualizarExpendeController,
  eliminarExpendeController,
} = require('../controllers/expende.controller');

router.get('/', obtenerExpendeController);
router.post('/', crearExpendeController);
router.get('/:nropuesto/:cod_producto', obtenerExpendePorIdController);
router.put('/:nropuesto/:cod_producto', actualizarExpendeController);
router.delete('/:nropuesto/:cod_producto', eliminarExpendeController);

module.exports = router;
