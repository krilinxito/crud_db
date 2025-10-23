const express = require('express');
const router = express.Router();

const {
  obtenerEmpleaController,
  obtenerEmpleaPorIdController,
  crearEmpleaController,
  actualizarEmpleaController,
  eliminarEmpleaController,
} = require('../controllers/emplea.controller');

router.get('/', obtenerEmpleaController);
router.post('/', crearEmpleaController);
router.get('/:ci_propietario/:ci_empleado', obtenerEmpleaPorIdController);
router.put('/:ci_propietario/:ci_empleado', actualizarEmpleaController);
router.delete('/:ci_propietario/:ci_empleado', eliminarEmpleaController);

module.exports = router;
