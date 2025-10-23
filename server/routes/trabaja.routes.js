const express = require('express');
const router = express.Router();

const {
  obtenerTrabajaController,
  obtenerTrabajaPorIdController,
  crearTrabajaController,
  actualizarTrabajaController,
  eliminarTrabajaController,
} = require('../controllers/trabaja.controller');

router.get('/', obtenerTrabajaController);
router.post('/', crearTrabajaController);
router.get('/:nropuesto/:ci_empleado', obtenerTrabajaPorIdController);
router.put('/:nropuesto/:ci_empleado', actualizarTrabajaController);
router.delete('/:nropuesto/:ci_empleado', eliminarTrabajaController);

module.exports = router;
