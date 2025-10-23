const express = require('express');
const router = express.Router();

const {
  obtenerPisosController,
  obtenerPisoController,
  crearPisoController,
  actualizarPisoController,
  eliminarPisoController,
  obtenerSectoresPorPisoController,
} = require('../controllers/piso.controller');

router.get('/', obtenerPisosController);
router.post('/', crearPisoController);
router.get('/:nro_piso/sectores', obtenerSectoresPorPisoController);
router.get('/:nro_piso', obtenerPisoController);
router.put('/:nro_piso', actualizarPisoController);
router.delete('/:nro_piso', eliminarPisoController);

module.exports = router;
