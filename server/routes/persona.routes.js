const express = require('express');
const router = express.Router();
const {
  obtenerPersonas,
  obtenerPersona,
  crearPersonaController,
  actualizarPersonaController,
  eliminarPersonaController,
} = require('../controllers/persona.controller');

router.get('/', obtenerPersonas);
router.post('/', crearPersonaController);
router.get('/:ci', obtenerPersona);
router.put('/:ci', actualizarPersonaController);
router.delete('/:ci', eliminarPersonaController);

module.exports = router;
