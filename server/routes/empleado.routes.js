const express = require('express');
const router = express.Router();

const {
  obtenerEmpleadosController,
  obtenerEmpleadoController,
  crearEmpleadoController,
  actualizarEmpleadoController,
  eliminarEmpleadoController,
  obtenerPuestosPorEmpleadoController,
  obtenerPropietariosPorEmpleadoController,
} = require('../controllers/empleado.controller');

router.get('/', obtenerEmpleadosController);
router.post('/', crearEmpleadoController);
router.get('/:ci_empleado/puestos', obtenerPuestosPorEmpleadoController);
router.get('/:ci_empleado/propietarios', obtenerPropietariosPorEmpleadoController);
router.get('/:ci_empleado', obtenerEmpleadoController);
router.put('/:ci_empleado', actualizarEmpleadoController);
router.delete('/:ci_empleado', eliminarEmpleadoController);

module.exports = router;
