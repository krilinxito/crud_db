const express = require('express');
const router = express.Router();

const {
  obtenerPropietariosController,
  obtenerPropietarioController,
  crearPropietarioController,
  actualizarPropietarioController,
  eliminarPropietarioController,
  obtenerPuestosPorPropietarioController,
  obtenerEmpleadosPorPropietarioController,
} = require('../controllers/propietario.controller');

router.get('/', obtenerPropietariosController);
router.post('/', crearPropietarioController);
router.get('/:ci_propietario/puestos', obtenerPuestosPorPropietarioController);
router.get('/:ci_propietario/empleados', obtenerEmpleadosPorPropietarioController);
router.get('/:ci_propietario', obtenerPropietarioController);
router.put('/:ci_propietario', actualizarPropietarioController);
router.delete('/:ci_propietario', eliminarPropietarioController);

module.exports = router;
